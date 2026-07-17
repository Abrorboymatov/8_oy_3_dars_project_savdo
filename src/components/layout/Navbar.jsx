import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, Close } from "@mui/icons-material";
import { useTranslation } from "../../hooks/useTranslation";

const navLinks = [
  { key: "home", path: "/" },
  { key: "bags", path: "/bags" },
  { key: "sneakers", path: "/sneakers" },
  { key: "belt", path: "/belt" },
  { key: "contact", path: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="layout-container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2L3 7v11h14V7l-7-5z" />
              </svg>
            </div>
            <span className="text-gray-800 font-bold text-lg tracking-tight">E-Comm</span>
          </NavLink>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `text-sm font-semibold tracking-wider transition-colors duration-200 pb-1 border-b-2 ${
                    isActive
                      ? "text-cyan-500 border-cyan-500"
                      : "text-gray-700 border-transparent hover:text-cyan-500"
                  }`
                }
              >
                {t(link.key)}
              </NavLink>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-700 hover:text-blue-500"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 pb-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block py-3 text-sm font-semibold tracking-wider border-b border-gray-50 ${
                  isActive ? "text-cyan-500" : "text-gray-700"
                }`
              }
            >
              {t(link.key)}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
