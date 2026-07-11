import React, { useState, useMemo } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Outlet,
} from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { AnimatePresence } from "framer-motion";
import { createAppTheme } from "./theme/theme";
import Footer from "./Component/Footer/Footer";
import ScrollToTop from "./Component/ScrollToTop/ScrollToTop";
import Home from "./pages/Home";
import Resume from "./pages/Resume";
import ProjectDetails from "./pages/ProjectDetails";
import NotFound from "./pages/NotFound";

// Layout component
const Layout = ({ mode, toggleColorMode }) => {
  const location = useLocation();
  const isResumePage = location.pathname === "/resume";

  return (
    <>
      <AnimatePresence mode="wait">
        <Outlet context={{ mode, toggleColorMode }} />
      </AnimatePresence>
      {!isResumePage && <Footer />}
      {!isResumePage && <ScrollToTop />}
    </>
  );
};

const App = () => {
  const [mode, setMode] = useState("light");

  const theme = useMemo(() => createAppTheme(mode), [mode]);

  const toggleColorMode = () => {
    setMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route
            element={<Layout mode={mode} toggleColorMode={toggleColorMode} />}
          >
            <Route
              path="/"
              element={<Home mode={mode} toggleColorMode={toggleColorMode} />}
            />
            <Route path="/resume" element={<Resume />} />
            <Route path="/project/:slug" element={<ProjectDetails />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
