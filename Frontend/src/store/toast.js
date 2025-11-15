import { create } from "zustand";
import { nanoid } from "nanoid";

export const useToastStore = create((set) => ({
  toasts: [],
  push: (toast) =>
    set((s) => ({
      toasts: [...s.toasts, { id: nanoid(), createdAt: Date.now(), ...toast }],
    })),
  remove: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));
