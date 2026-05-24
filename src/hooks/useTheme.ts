import { useThemeStore } from "../store/themeStore";

export const useTheme = () => {
  const mode = useThemeStore((state) => state.mode);
  const toggleMode = useThemeStore((state) => state.toggleMode);
  const setMode = useThemeStore((state) => state.setMode);

  return {
    mode,
    toggleMode,
    setMode,
    isDark: mode === "dark",
  };
};
