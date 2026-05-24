// AppThemeProvider.tsx
import * as React from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { useThemeStore } from "./store/themeStore";

type Props = {
  children: React.ReactNode;
};

export default function AppThemeProvider({ children }: Props) {
  const mode = useThemeStore((state) => state.mode);

  const theme = React.useMemo(
    () =>
      createTheme({
        palette: { mode },

        components: {
          MuiCssBaseline: {
            styleOverrides: {
              body: {
                transition: "background-color 0.3s ease, color 0.3s ease",
              },
            },
          },
        },
      }),
    [mode],
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
