import { ROUTES } from './routes';

export type RootStackParamList = {
  [ROUTES.HOME]: undefined;
  [ROUTES.CATEGORY]: { categoryId: string; categoryName: string };
  [ROUTES.EXERCISE_DETAILS]: { exerciseId: string };
  [ROUTES.PROGRAM]: { programId: string };
  [ROUTES.PROGRAM_EDIT]: { programId?: string };
  [ROUTES.WORKOUT_EXERCISE]: undefined;
  [ROUTES.WORKOUT_FINISHED]: {
    programName: string;
    completedCount: number;
    skippedCount: number;
  };
};