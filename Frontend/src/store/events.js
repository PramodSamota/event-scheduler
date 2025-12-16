import { create } from "zustand";
import { api } from "../lib/axios";

export const useEvents = create((set) => ({
  events: [],
  loading: false,

  fetchEvents: async () => {
    set({ loading: true });
    try {
      const res = await api.get("/events");
      set({ events: res.data, loading: false });
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },

  getEvent: async (id) => {
    const res = await api.get(`/events/${id}`);
    return res.data;
  },

  createEvent: async (payload) => {
    const res = await api.post("/events/create", payload);
    set((s) => ({ events: [res.data, ...s.events] }));
    return res.data;
  },

  updateEvent: async (id, payload) => {
    const res = await api.put(`/events/update/${id}`, payload);
    set((s) => ({
      events: s.events.map((e) => (e.id === res.data.id ? res.data : e)),
    }));
    return res.data;
  },

  deleteEvent: async (id) => {
    const res = await api.post(`/events/delete/${id}`);
    console.log(res);
    set((s) => ({ events: s.events.filter((e) => e.id !== id) }));
  },

  join: async (id) => {
    await api.post(`/rsvps/${id}/join`);
  },

  leave: async (id) => {
    await api.post(`/rsvps/${id}/leave`);
  },
}));
