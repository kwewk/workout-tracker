export type ExerciseConfig = {
  sets: number;
  reps: number;
  restDurationSec: number;
};

export type ProgramExercise = {
  id: string;
  exerciseId: string;
  config: ExerciseConfig;
};

export type WorkoutProgram = {
  id: string;
  name: string;
  exercises: ProgramExercise[];
};

export const DEFAULT_EXERCISE_CONFIG: ExerciseConfig = {
  sets: 3,
  reps: 10,
  restDurationSec: 60,
};