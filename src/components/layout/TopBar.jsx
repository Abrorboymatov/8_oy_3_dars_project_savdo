import React from "react";
import { NavLink } from "react-router-dom";
import useCartStore from "../../store/useCartStore";
import useUIStore from "../../store/useUIStore";
import { useTranslation } from "../../hooks/useTranslation";
import { Language, KeyboardArrowDown } from "@mui/icons-material";

const TopBar = () => {
  const { getTotalItems, getTotalPrice } = useCartStore();
  const { language, currency, setLanguage } = useUIStore();
  const { t } = useTranslation();

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  return (
    <div className="bg-white border-b border-gray-100">
      <div className="layout-container">
        <div className="flex items-center justify-between h-10 text-sm text-gray-600">
          {/* Left: Language & Currency */}
          <div className="flex items-center gap-4">
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-blue-600 transition-colors font-medium">
                <Language sx={{ fontSize: 16 }} />
                <span>{language}</span>
                <KeyboardArrowDown sx={{ fontSize: 14 }} />
              </button>
              <div className="absolute top-full left-0 mt-1 hidden group-hover:block bg-white border border-gray-100 rounded-lg shadow-lg py-1 z-50 min-w-[70px]">
                {["UZ", "RU", "EN"].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`w-full text-center px-3 py-1.5 hover:bg-gray-50 text-xs font-semibold block transition-colors ${language === lang ? "text-cyan-500 bg-cyan-50/50" : "text-gray-700"
                      }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
            <div className="w-px h-4 bg-gray-300" />
            <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
              <span className="font-medium">{currency}</span>
              <KeyboardArrowDown sx={{ fontSize: 14 }} />
            </button>
          </div>

          {/* Right: Profile, Items, Price, Search */}
          <div className="flex items-center gap-6">
            <NavLink to="/admin" className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <span>{t("myProfile")}</span>
            </NavLink>

            <NavLink to="/favorites" className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span>{t("favorites")}</span>
            </NavLink>

            <NavLink
              to="/cart"
              className="flex items-center gap-1.5 hover:text-blue-600 transition-colors cursor-pointer"
            >
              <div className="relative">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </div>
              <span>{totalItems} {t("items")}</span>
            </NavLink>

            <span className="font-semibold text-gray-800">
              ${totalPrice.toFixed(2)}
            </span>

            <button className="hover:text-blue-600 transition-colors">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
