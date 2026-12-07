import type { WorkoutProgram } from '@domain/program';
import { STORAGE_KEYS } from '@data/storage/keys';
import { storage } from '@data/storage/storage';

export const programsRepository = {
  async getAll(): Promise<WorkoutProgram[]> {
    const data = await storage.getJson<WorkoutProgram[]>(STORAGE_KEYS.PROGRAMS);
    return Array.isArray(data) ? data : [];
  },

  async saveAll(programs: WorkoutProgram[]): Promise<void> {
    await storage.setJson<WorkoutProgram[]>(STORAGE_KEYS.PROGRAMS, programs);
  },
};