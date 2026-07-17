import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { createTheme, ThemeProvider } from "@mui/material/styles";

import TopBar from "./components/layout/TopBar";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import CartDrawer from "./components/ui/CartDrawer";

import Home from "./pages/Home";
import Bags from "./pages/Bags";
import Sneakers from "./pages/Sneakers";
import Belt from "./pages/Belt";
import Contact from "./pages/Contact";
import Favorites from "./pages/Favorites";
import Cart from "./pages/Cart";
import Admin from "./pages/Admin";
import ProductDetail from "./pages/ProductDetail";

const theme = createTheme({
  palette: {
    primary: { main: "#06b6d4" },
    secondary: { main: "#3b82f6" },
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
  },
});

/* Admin sahifada Navbar/Footer ko'rsatilmaydi */
const AppLayout = () => {
  const location = useLocation();
  const isAdmin = location.pathname === "/admin";

  return (
    <>
      {!isAdmin && (
        <>
          <TopBar />
          <Navbar />
        </>
      )}

      <div className={isAdmin ? "" : "flex-1"}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bags" element={<Bags />} />
          <Route path="/sneakers" element={<Sneakers />} />
          <Route path="/belt" element={<Belt />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
      </div>

      {!isAdmin && (
        <>
          <Footer />
        </>
      )}
    </>
  );
};

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-gray-50 overflow-x-hidden">
          <AppLayout />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
