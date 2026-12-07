import { create } from 'zustand';
import { programsRepository } from '@data/repositories/programsRepository';
import type { WorkoutProgram } from '@domain/program';

type ProgramInput = Omit<WorkoutProgram, 'id'>;

type ProgramsState = {
  programs: WorkoutProgram[];
  isLoaded: boolean;
  loadPrograms: () => Promise<void>;
  addProgram: (input: ProgramInput) => Promise<WorkoutProgram>;
  updateProgram: (id: string, input: ProgramInput) => Promise<void>;
  deleteProgram: (id: string) => Promise<void>;
};

const createId = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

export const useProgramsStore = create<ProgramsState>((set, get) => ({
  programs: [],
  isLoaded: false,

  async loadPrograms() {
    const programs = await programsRepository.getAll();
    set({ programs, isLoaded: true });
  },

  async addProgram(input) {
    const nextProgram: WorkoutProgram = { ...input, id: createId() };
    const programs = [...get().programs, nextProgram];
    set({ programs });
    await programsRepository.saveAll(programs);
    return nextProgram;
  },

  async updateProgram(id, input) {
    const programs = get().programs.map(p =>
      p.id === id ? { ...input, id } : p,
    );
    set({ programs });
    await programsRepository.saveAll(programs);
  },

  async deleteProgram(id) {
    const programs = get().programs.filter(p => p.id !== id);
    set({ programs });
    await programsRepository.saveAll(programs);
  },
}));