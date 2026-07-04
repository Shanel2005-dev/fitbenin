import { create } from 'zustand';

interface FitStore {
  activeProgram: string | null;
  completedSessions: string[];
  startProgram: (programId: string) => void;
  completeSession: (sessionId: string) => void;
}

export const useFitStore = create<FitStore>((set, get) => ({
  activeProgram: 'p1',
  completedSessions: ['s1'],
  startProgram: (programId) => set({ activeProgram: programId, completedSessions: [] }),
  completeSession: (sessionId) => set({ completedSessions: [...get().completedSessions, sessionId] }),
}));
