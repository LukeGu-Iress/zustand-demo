import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

interface PersistedStore {
  persistedData: Post | null;
  setPersistedData: (data: Post | null) => void;
}

export const usePersistedStore = create<PersistedStore>()(
  persist(
    (set) => ({
      persistedData: null,
      setPersistedData: (data) => set({ persistedData: data }),
    }),
    {
      name: "demo-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
