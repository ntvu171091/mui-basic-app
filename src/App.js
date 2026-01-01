import "./App.css";
import SearchAppBar from "./components/SearchAppBar";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import { createTheme, ThemeProvider } from "@mui/material";

const theme = createTheme({
  colorSchemes: {
    dark: true,
  },
});

function App() {
  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <SearchAppBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </ThemeProvider>
    </div>
  );
}

export default App;
