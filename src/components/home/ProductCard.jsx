import React from "react";
import { useNavigate } from "react-router-dom";
import { Rating } from "@mui/material";
import { ShoppingCart, FavoriteBorder, Favorite, Bookmark } from "@mui/icons-material";
import useCartStore from "../../store/useCartStore";
import useProductStore from "../../store/useProductStore";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const addToCart = useCartStore((state) => state.addToCart);
  const toggleFavorite = useProductStore((state) => state.toggleFavorite);

  // MockAPI dagi badge mantiq: isNew bo'lsa "NEW", aks holda yo'q
  const badge = product.badge || (product.isNew ? "NEW" : null);

  return (
    <div 
      onClick={() => navigate(`/product/${product.id}`)}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer hover:-translate-y-2 relative border border-gray-100"
    >
      {/* Badge */}
      {badge && (
        <div
          className={`absolute top-3 left-3 z-10 text-white text-xs font-bold px-2 py-1 rounded-md ${
            badge === "HOT"
              ? "bg-red-500"
              : badge === "NEW"
              ? "bg-green-500"
              : badge === "SALE"
              ? "bg-purple-500"
              : "bg-orange-500"
          }`}
        >
          {badge}
        </div>
      )}

      {/* Wishlist & Bookmark buttons - show on hover */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product);
          }}
          className={`w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-red-50 transition-colors ${product.isFavorite ? "text-red-500" : "text-gray-400"}`}
        >
          {product.isFavorite
            ? <Favorite sx={{ fontSize: 16 }} />
            : <FavoriteBorder sx={{ fontSize: 16 }} />
          }
        </button>
        <button className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-blue-50 hover:text-blue-500 transition-colors text-gray-400">
          <Bookmark sx={{ fontSize: 16 }} />
        </button>
      </div>

      {/* Image */}
      <div className="relative bg-gray-50 h-52 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-semibold text-gray-800 text-sm mb-2 truncate">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <Rating
            value={Number(product.rating)}
            readOnly
            size="small"
            precision={0.5}
            sx={{
              "& .MuiRating-iconFilled": { color: "#f59e0b" },
              "& .MuiRating-iconEmpty": { color: "#d1d5db" },
            }}
          />
          <span className="text-xs text-gray-400">
            ({product.reviewCount ?? product.rating})
          </span>
        </div>

        {/* Price Row */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-extrabold text-gray-900">
              ${product.price}
            </span>
            <span className="text-xs text-gray-400 line-through ml-2">
              ${product.originalPrice}
            </span>
            <span className="text-xs font-semibold text-red-500 ml-1">
              {product.discount}% Off
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="w-9 h-9 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white shadow-md hover:shadow-cyan-200 hover:scale-110 transition-all duration-200 active:scale-95"
          >
            <ShoppingCart sx={{ fontSize: 17 }} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
