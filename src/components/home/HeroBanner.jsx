import React from "react";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "../../hooks/useTranslation";

const HeroBanner = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <section className="relative w-full h-[420px] md:h-[500px] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1400&h=600&fit=crop')",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="layout-container">
          <div className="max-w-lg">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-red-500/90 text-white text-xs font-bold px-3 py-1.5 rounded-full mb-4 animate-pulse">
              {t("limitedOffer")}
            </div>

            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-2">
              {t("superFlashSale")}
            </h1>
            <h2 className="text-yellow-400 text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6">
              {t("discountOff")}
            </h2>

            <p className="text-gray-200 text-base md:text-lg mb-8 max-w-sm">
              {t("heroDesc")}
            </p>

            <div className="flex flex-wrap gap-3">
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate("/sneakers")}
                sx={{
                  background: "linear-gradient(135deg, #06b6d4, #3b82f6)",
                  borderRadius: 2,
                  fontWeight: 700,
                  textTransform: "none",
                  fontSize: 15,
                  px: 4,
                  py: 1.5,
                  "&:hover": {
                    background: "linear-gradient(135deg, #0891b2, #2563eb)",
                    transform: "translateY(-2px)",
                    boxShadow: "0 8px 20px rgba(59,130,246,0.4)",
                  },
                  transition: "all 0.2s",
                }}
              >
                {t("shopNow")}
              </Button>

              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate("/bags")}
                sx={{
                  color: "white",
                  borderColor: "white",
                  borderRadius: 2,
                  fontWeight: 600,
                  textTransform: "none",
                  fontSize: 15,
                  px: 4,
                  py: 1.5,
                  "&:hover": {
                    borderColor: "#06b6d4",
                    color: "#06b6d4",
                    background: "rgba(255,255,255,0.1)",
                  },
                  transition: "all 0.2s",
                }}
              >
                {t("seeMore")}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 60" fill="white" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,30 C300,60 900,0 1200,30 L1200,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
};

export default HeroBanner;
