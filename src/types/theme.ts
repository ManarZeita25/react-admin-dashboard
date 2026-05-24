export type ThemeMode = "light" | "dark";

export type ThemeStore = {
  mode: ThemeMode;
  toggleMode: () => void;
  setMode: (mode: ThemeMode) => void;
};
