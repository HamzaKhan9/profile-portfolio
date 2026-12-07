import { createTheme } from "@material-ui/core/styles";

// Most styling lives in App.css as CSS variables. This theme only keeps the
// few Material UI pieces still in use (Dialog, icons) on the same palette.
export const colors = {
  paper: "#faf8f3",
  ink: "#161514",
  ink2: "#3b3833",
  accent: "#f5c531",
};

const theme = createTheme({
  palette: {
    primary: { main: colors.ink },
    secondary: { main: colors.accent },
    background: { default: colors.paper, paper: "#fffdf8" },
    text: { primary: colors.ink, secondary: colors.ink2 },
  },
  shape: { borderRadius: 0 },
  typography: {
    fontFamily: "'Inter', system-ui, sans-serif",
  },
});

export default theme;
