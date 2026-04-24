import { useCallback, useState } from "react";
import type { ToastMessage } from "../types";

let toastIdCounter = 0;

export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback(
    (
      type: ToastMessage["type"],
      title: string,
      description?: string,
      duration = 4500,
    ) => {
      const id = `toast-${++toastIdCounter}`;
      const toast: ToastMessage = { id, type, title, description };
      setToasts((prev) => [...prev, toast]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    },
    [],
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = {
    success: (title: string, description?: string) =>
      addToast("success", title, description),
    error: (title: string, description?: string) =>
      addToast("error", title, description),
    warning: (title: string, description?: string) =>
      addToast("warning", title, description),
    info: (title: string, description?: string) =>
      addToast("info", title, description),
  };

  return { toasts, toast, removeToast };
}
