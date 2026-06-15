import React from "react";
import useCartStore from "../../store/useCartStore";
import useUIStore from "../../store/useUIStore";
import { Language, KeyboardArrowDown } from "@mui/icons-material";

const TopBar = () => {
  const { getTotalItems, getTotalPrice, toggleCart } = useCartStore();
  const { language, currency } = useUIStore();

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  return (
    <div className="bg-white border-b border-gray-100">
      <div className="layout-container">
        <div className="flex items-center justify-between h-10 text-sm text-gray-600">
          {/* Left: Language & Currency */}
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
              <Language sx={{ fontSize: 16 }} />
              <span className="font-medium">{language}</span>
              <KeyboardArrowDown sx={{ fontSize: 14 }} />
            </button>
            <div className="w-px h-4 bg-gray-300" />
            <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
              <span className="font-medium">{currency}</span>
              <KeyboardArrowDown sx={{ fontSize: 14 }} />
            </button>
          </div>

          {/* Right: Profile, Items, Price, Search */}
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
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
              <span>My profile</span>
            </button>

            <button
              onClick={toggleCart}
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
              <span>{totalItems} Items</span>
            </button>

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
