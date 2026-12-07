import React from "react";
import "./App.css";
import Routes from "./Routes";
import theme from "src/Theme/Theme";
import { ThemeProvider } from "@material-ui/core/styles";
import ReactGA from "react-ga4";

// Analytics only runs when you set your own measurement ID in .env.local.
const GA_ID = process.env.REACT_APP_GA_ID;
if (GA_ID) ReactGA.initialize(GA_ID);

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Routes />
    </ThemeProvider>
  );
}

export default App;
