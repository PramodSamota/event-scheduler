import { create } from "zustand";
import { api } from "../lib/axios";

export const useAuth = create((set) => ({
  user: null,
  loading: true,

  fetchUser: async () => {
    try {
      const res = await api.get("/me");
      set({ user: res.data, loading: false });
    } catch {
      set({ user: null, loading: false });
    }
  },

  login: async (email, password) => {
    const res = await api.post("/login", { email, password });
    console.log(res.data.success);
    await useAuth.getState().fetchUser();
    return res.data;
  },

  signup: async (name, email, password) => {
    await api.post("/register", { name, email, password });
    // await useAuth.getState().fetchUser();
  },

  logout: async () => {
    await api.post("/logout");
    set({ user: null });
  },
}));
