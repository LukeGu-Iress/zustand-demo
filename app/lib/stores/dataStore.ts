import { create } from "zustand";

interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

interface DataStore {
  fetchedData: Post | null;
  setFetchedData: (data: Post | null) => void;
}

export const useDataStore = create<DataStore>((set) => ({
  fetchedData: null,
  setFetchedData: (data) => set({ fetchedData: data }),
}));
