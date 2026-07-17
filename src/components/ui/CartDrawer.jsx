import React from "react";
import { Drawer, IconButton, Button, Divider } from "@mui/material";
import { Close, Delete, Add, Remove } from "@mui/icons-material";
import useCartStore from "../../store/useCartStore";

const CartDrawer = () => {
  const { items, isCartOpen, closeCart, removeFromCart, updateQuantity, getTotalPrice } =
    useCartStore();

  const totalPrice = getTotalPrice();

  return (
    <Drawer
      anchor="right"
      open={isCartOpen}
      onClose={closeCart}
      PaperProps={{
        sx: { width: { xs: "100%", sm: 380 } },
      }}
    >
      <div className="flex flex-col h-full mx-4 mt-2">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b bg-white">
          <h2 className="text-lg font-bold text-gray-800">
            Savat ({items.length})
          </h2>
          <IconButton onClick={closeCart} size="small">
            <Close />
          </IconButton>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-[24px] py-[20px] space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 gap-4">
              <svg className="w-20 h-20 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <p className="text-sm">Savat bo'sh</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-gray-800 truncate">{item.name}</h4>
                  <p className="text-cyan-600 font-bold text-sm mt-1">${item.price}</p>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2 bg-white rounded-lg border border-gray-200 px-2 py-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <Remove sx={{ fontSize: 16 }} />
                      </button>
                      <span className="text-sm font-medium w-5 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="text-gray-500 hover:text-green-500 transition-colors"
                      >
                        <Add sx={{ fontSize: 16 }} />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-400 hover:text-red-600 transition-colors"
                    >
                      <Delete sx={{ fontSize: 18 }} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t px-6 py-5 space-y-4 bg-white">
            <Divider />
            <div className="flex items-center justify-between">
              <span className="text-gray-600 font-medium">Jami:</span>
              <span className="text-xl font-bold text-gray-900">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <Button
              variant="contained"
              fullWidth
              size="large"
              sx={{
                background: "linear-gradient(135deg, #06b6d4, #3b82f6)",
                borderRadius: 2,
                fontWeight: 700,
                textTransform: "none",
                fontSize: 15,
                py: 1.5,
                "&:hover": {
                  background: "linear-gradient(135deg, #0891b2, #2563eb)",
                },
              }}
            >
              Buyurtma berish
            </Button>
          </div>
        )}
      </div>
    </Drawer>
  );
};

export default CartDrawer;
