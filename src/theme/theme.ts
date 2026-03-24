"use client";
import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#DB4444", 
      light: "#EB5757",
      dark: "#A03333",
    },
    secondary: {
      main: "#363738", 
    },
    background: {
      default: "#F5F5F5",
      paper: "#FFFFFF", 
    },
    text: {
      primary: "#000000",
      secondary: "#7D8184", 
    },
  },
  typography: {
    fontFamily: "Inter, sans-serif", 
    button: {
      textTransform: "none", 
    },
  },
});