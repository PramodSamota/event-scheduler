import { create } from "zustand";

export const useUI = create((set) => ({
  dark: false,
  toggleDark: () => set((s) => ({ dark: !s.dark })),
  setDark: (v) => set({ dark: v }),
}));
