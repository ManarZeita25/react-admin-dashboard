// src/store/themeStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ThemeStore } from "../types/theme";

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      mode: "light",

      setMode: (mode) => set({ mode }),

      toggleMode: () =>
        set({
          mode: get().mode === "light" ? "dark" : "light",
        }),
    }),
    {
      name: "theme-storage",
    },
  ),
);
