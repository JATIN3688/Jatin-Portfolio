import { createTheme } from "@mui/material/styles";

export const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          primary: { main: "#2563eb", light: "#60a5fa", dark: "#1d4ed8" },
          secondary: { main: "#0d9488", light: "#5eead4", dark: "#0f766e" },
          background: {
            default: "#f8fafc",
            paper: "#ffffff",
          },
          text: {
            primary: "#111827",
            secondary: "#374151",
          },
          common: {
            black: "#000",
            white: "#fff",
          },
        }
      : {
          primary: { main: "#60a5fa", light: "#93c5fd", dark: "#2563eb" },
          secondary: { main: "#5eead4", light: "#99f6e4", dark: "#0d9488" },
          background: {
            default: "#0f172a",
            paper: "#1e293b",
          },
          text: {
            primary: "#f8fafc",
            secondary: "#cbd5e1",
          },
          common: {
            black: "#000",
            white: "#fff",
          },
        }),
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 800,
      fontSize: "3.5rem",
      lineHeight: 1.2,
      "@media (max-width:900px)": { fontSize: "2.5rem" },
      "@media (max-width:600px)": { fontSize: "2rem" },
    },
    h2: {
      fontWeight: 700,
      fontSize: "2.5rem",
      lineHeight: 1.3,
      "@media (max-width:900px)": { fontSize: "2rem" },
      "@media (max-width:600px)": { fontSize: "1.5rem" },
    },
    h3: {
      fontWeight: 600,
      fontSize: "2rem",
      "@media (max-width:600px)": { fontSize: "1.3rem" },
    },
    h4: {
      fontWeight: 600,
      fontSize: "1.5rem",
      "@media (max-width:600px)": { fontSize: "1.2rem" },
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.7,
      "@media (max-width:600px)": { fontSize: "0.9rem" },
    },
    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.6,
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          padding: "12px 24px",
          borderRadius: 12,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
        },
      },
    },
  },
});

export const createAppTheme = (mode) => createTheme(getDesignTokens(mode));
