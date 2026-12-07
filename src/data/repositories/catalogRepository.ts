import type { Exercise, ExerciseCategory } from '@domain/exercise';
import { EXERCISE_CATEGORIES } from '@data/catalog/categories';
import { EXERCISES } from '@data/catalog/exercises';

export const catalogRepository = {
  getCategories(): ExerciseCategory[] {
    return EXERCISE_CATEGORIES;
  },

  getCategoryById(categoryId: string): ExerciseCategory | undefined {
    return EXERCISE_CATEGORIES.find(c => c.id === categoryId);
  },

  getExercisesByCategory(categoryId: string): Exercise[] {
    return EXERCISES.filter(e => e.categoryId === categoryId);
  },

  getExerciseById(exerciseId: string): Exercise | undefined {
    return EXERCISES.find(e => e.id === exerciseId);
  },

  getAllExercises(): Exercise[] {
    return EXERCISES;
  },
};