import type { WorkoutSession } from '@domain/workout';
import { STORAGE_KEYS } from '@data/storage/keys';
import { storage } from '@data/storage/storage';

export const workoutSessionRepository = {
  async get(): Promise<WorkoutSession | null> {
    return storage.getJson<WorkoutSession>(STORAGE_KEYS.WORKOUT_SESSION);
  },

  async save(session: WorkoutSession): Promise<void> {
    await storage.setJson<WorkoutSession>(
      STORAGE_KEYS.WORKOUT_SESSION,
      session,
    );
  },

  async clear(): Promise<void> {
    await storage.remove(STORAGE_KEYS.WORKOUT_SESSION);
  },
};