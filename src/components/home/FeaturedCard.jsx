import React from "react";
import useCartStore from "../../store/useCartStore";
import { Button } from "@mui/material";
import { ShoppingCart } from "@mui/icons-material";

const FeaturedCard = ({ product }) => {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer hover:-translate-y-2 border border-gray-100">
      {/* Product name header */}
      <div className="px-5 py-4 border-b border-gray-100">
        <p className="text-sm font-semibold text-gray-700 truncate">{product.name}</p>
      </div>

      {/* Image */}
      <div className="relative overflow-hidden bg-gray-50 h-52">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          {product.discount}% Off
        </div>
      </div>

      {/* Price & Action */}
      <div className="px-5 py-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-400 line-through">${product.originalPrice}</p>
          <p className="text-lg font-extrabold text-cyan-600">${product.price}</p>
        </div>
        <Button
          variant="contained"
          size="small"
          onClick={() => addToCart(product)}
          startIcon={<ShoppingCart sx={{ fontSize: 16 }} />}
          sx={{
            background: "linear-gradient(135deg, #06b6d4, #3b82f6)",
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 600,
            fontSize: 12,
            "&:hover": {
              background: "linear-gradient(135deg, #0891b2, #2563eb)",
            },
          }}
        >
          Qo'shish
        </Button>
      </div>
    </div>
  );
};

export default FeaturedCard;
