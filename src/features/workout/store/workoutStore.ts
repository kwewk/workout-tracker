import { create } from 'zustand';
import { workoutSessionRepository } from '@data/repositories/workoutSessionRepository';
import type { WorkoutProgram } from '@domain/program';
import type {
  ExerciseCompletionState,
  WorkoutSession,
} from '@domain/workout';
import { workoutFeedback } from '@features/workout/services/workoutFeedback';

type WorkoutState = {
  session: WorkoutSession | null;
  isLoaded: boolean;
  loadSession: () => Promise<void>;
  startWorkout: (program: WorkoutProgram) => Promise<void>;
  completeSet: () => Promise<void>;
  finishRest: (notify?: boolean) => Promise<void>;
  skipExercise: () => Promise<void>;
  finishWorkout: () => Promise<void>;
  clearSession: () => Promise<void>;
};

function advanceToNextExercise(session: WorkoutSession): WorkoutSession {
  const nextIndex = session.exercises.findIndex(
    (item, idx) =>
      idx > session.currentExerciseIndex &&
      session.exerciseStates[item.id] === 'pending',
  );

  if (nextIndex === -1) {
    return {
      ...session,
      status: 'completed',
      restEndsAtMs: null,
    };
  }

  return {
    ...session,
    currentExerciseIndex: nextIndex,
    completedSets: 0,
    status: 'in_progress',
    restEndsAtMs: null,
  };
}

export const useWorkoutStore = create<WorkoutState>((set, get) => ({
  session: null,
  isLoaded: false,

  async loadSession() {
    const saved = await workoutSessionRepository.get();
    if (!saved) {
      set({ session: null, isLoaded: true });
      return;
    }

    if (
      saved.status === 'resting' &&
      saved.restEndsAtMs !== null &&
      saved.restEndsAtMs <= Date.now()
    ) {
      const resumed: WorkoutSession = {
        ...saved,
        status: 'in_progress',
        restEndsAtMs: null,
      };
      set({ session: resumed, isLoaded: true });
      await workoutSessionRepository.save(resumed);
      return;
    }

    set({ session: saved, isLoaded: true });
  },

  async startWorkout(program) {
    const exerciseStates: Record<string, ExerciseCompletionState> = {};
    for (const item of program.exercises) {
      exerciseStates[item.id] = 'pending';
    }

    const session: WorkoutSession = {
      programId: program.id,
      programName: program.name,
      exercises: program.exercises,
      currentExerciseIndex: 0,
      completedSets: 0,
      exerciseStates,
      status: 'in_progress',
      restEndsAtMs: null,
    };

    set({ session });
    await workoutSessionRepository.save(session);
  },

  async completeSet() {
    const current = get().session;
    if (!current || current.status !== 'in_progress') {
      return;
    }

    const exercise = current.exercises[current.currentExerciseIndex];
    if (!exercise) {
      return;
    }

    const nextSets = current.completedSets + 1;

    if (nextSets >= exercise.config.sets) {
      const updated: WorkoutSession = {
        ...current,
        completedSets: nextSets,
        exerciseStates: {
          ...current.exerciseStates,
          [exercise.id]: 'completed',
        },
      };
      const nextSession = advanceToNextExercise(updated);
      set({ session: nextSession });
      await workoutSessionRepository.save(nextSession);
      return;
    }

    const restingSession: WorkoutSession = {
      ...current,
      completedSets: nextSets,
      status: 'resting',
      restEndsAtMs: Date.now() + exercise.config.restDurationSec * 1000,
    };

    set({ session: restingSession });
    await workoutSessionRepository.save(restingSession);
  },

  async finishRest(notify = false) {
    const current = get().session;
    if (!current || current.status !== 'resting') {
      return;
    }

    if (notify) {
      workoutFeedback.notifyRestFinished();
    }

    const resumed: WorkoutSession = {
      ...current,
      status: 'in_progress',
      restEndsAtMs: null,
    };

    set({ session: resumed });
    await workoutSessionRepository.save(resumed);
  },

  async skipExercise() {
    const current = get().session;
    if (!current || current.status === 'completed') {
      return;
    }

    const exercise = current.exercises[current.currentExerciseIndex];
    if (!exercise) {
      return;
    }

    const updated: WorkoutSession = {
      ...current,
      exerciseStates: {
        ...current.exerciseStates,
        [exercise.id]: 'skipped',
      },
    };

    const nextSession = advanceToNextExercise(updated);
    set({ session: nextSession });
    await workoutSessionRepository.save(nextSession);
  },

  async finishWorkout() {
    const current = get().session;
    if (!current) {
      return;
    }

    const finished: WorkoutSession = {
      ...current,
      status: 'completed',
      restEndsAtMs: null,
    };

    set({ session: finished });
    await workoutSessionRepository.save(finished);
  },

  async clearSession() {
    set({ session: null });
    await workoutSessionRepository.clear();
  },
}));