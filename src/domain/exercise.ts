export type ExerciseCategory = {
  id: string;
  name: string;
  imageKey: string;
};

export type Exercise = {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  imageKey: string;
};