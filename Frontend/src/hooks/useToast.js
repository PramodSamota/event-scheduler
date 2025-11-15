import { useToastStore } from "../store/toast";

export function useToast() {
  const push = useToastStore((s) => s.push);
  return {
    success: (title, description) =>
      push({ title, description, type: "success" }),
    error: (title, description) => push({ title, description, type: "error" }),
  };
}
