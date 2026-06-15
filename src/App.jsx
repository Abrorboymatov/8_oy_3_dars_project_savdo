import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";

import TopBar from "./components/layout/TopBar";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import CartDrawer from "./components/ui/CartDrawer";

import Home from "./pages/Home";
import Bags from "./pages/Bags";
import Sneakers from "./pages/Sneakers";
import Belt from "./pages/Belt";
import Contact from "./pages/Contact";

const theme = createTheme({
  palette: {
    primary: {
      main: "#06b6d4",
    },
    secondary: {
      main: "#3b82f6",
    },
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
  },
});

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-gray-50 overflow-x-hidden">
          <TopBar />
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/bags" element={<Bags />} />
              <Route path="/sneakers" element={<Sneakers />} />
              <Route path="/belt" element={<Belt />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>
          <Footer />
          <CartDrawer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
