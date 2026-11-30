import type { ProgramExercise } from './program';

export type ExerciseCompletionState = 'pending' | 'completed' | 'skipped';

export type WorkoutStatus = 'in_progress' | 'resting' | 'completed';

export type WorkoutSession = {
  programId: string;
  programName: string;
  exercises: ProgramExercise[];
  currentExerciseIndex: number;
  completedSets: number;
  exerciseStates: Record<string, ExerciseCompletionState>;
  status: WorkoutStatus;
  restEndsAtMs: number | null;
};