import React, { useState } from "react";
import useCartStore from "../store/useCartStore";
import { Link } from "react-router-dom";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, getTotalItems, getTotalPrice } = useCartStore();
  const totalItems = getTotalItems();
  
  // Mahsulotlarni tanlash (checkbox)
  const [selectedIds, setSelectedIds] = useState(items.map((item) => item.id));

  const toggleSelectAll = () => {
    if (selectedIds.length === items.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(items.map((item) => item.id));
    }
  };

  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((itemId) => itemId !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const selectedItems = items.filter((item) => selectedIds.includes(item.id));
  const selectedTotalOriginalPrice = selectedItems.reduce(
    (acc, item) => acc + (item.originalPrice || item.price) * item.quantity,
    0
  );
  const selectedTotalPrice = selectedItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const totalSavings = selectedTotalOriginalPrice - selectedTotalPrice;

  // Format currency
  const formatPrice = (price) => {
    // Uzum uslubida formatlash (masalan: 199 000) - biz dollardan foydalanyapmiz, lekin vizual moslashtiramiz
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  if (items.length === 0) {
    return (
      <main className="layout-container py-16 flex flex-col items-center justify-center">
        <svg className="w-24 h-24 text-gray-200 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Savatingiz bo'sh</h2>
        <p className="text-gray-500 mb-8">Lekin siz uni har doim to'ldirishingiz mumkin</p>
        <Link to="/" className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
          Bosh sahifaga qaytish
        </Link>
      </main>
    );
  }

  return (
    <main className="layout-container py-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Savatingiz, <span className="text-gray-400 font-normal">{totalItems} mahsulot</span>
      </h1>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Chap qism - Mahsulotlar ro'yxati */}
        <div className="flex-1 space-y-4">
          {/* Header & Select All */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedIds.length === items.length && items.length > 0}
                onChange={toggleSelectAll}
                className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500 cursor-pointer accent-blue-600"
              />
              <span className="text-sm font-medium text-gray-700">Hammasini yechish</span>
            </label>
          </div>

          {/* Mahsulotlar */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Delivery Banner (Uzum style) */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-4 text-white flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg flex items-center gap-2">
                  Chilla <span className="text-xs">›</span>
                </h3>
                <p className="text-xs opacity-90 mt-1 flex items-center gap-1">
                  🔥 1 ta mahsulot tez orada qimmatlashadi
                </p>
              </div>
              <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm">
                5 kun qoldi
              </div>
            </div>

            <div className="p-5 border-b border-gray-50">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">E-Comm yetkazib berishi</p>
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-5">Ertaga yetkazib beramiz</h4>

              <div className="space-y-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    {/* Checkbox */}
                    <div className="pt-2">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(item.id)}
                        onChange={() => toggleSelect(item.id)}
                        className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500 cursor-pointer accent-blue-600"
                      />
                    </div>

                    {/* Image */}
                    <div className="w-24 h-24 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100 relative">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      {item.discount > 0 && (
                        <div className="absolute top-0 left-0 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-br-lg">
                          ARZON NARX
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <Link to={`/`} className="text-sm font-medium text-gray-900 hover:text-blue-600 line-clamp-2 leading-snug">
                            {item.name}
                          </Link>
                          <p className="text-xs text-gray-500 mt-1">Sotuvchi: <span className="text-gray-700 font-medium">E-Comm</span></p>
                          <p className="text-xs text-gray-500 mt-0.5">Kategoriya: <span className="text-gray-700 capitalize">{item.category}</span></p>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="flex items-center gap-1.5 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          <span className="text-xs font-medium">Yo'q qilish</span>
                        </button>
                      </div>

                      <div className="flex justify-between items-end mt-4">
                        {/* Quantity */}
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden h-8 w-24">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex-1 flex justify-center items-center text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                          >
                            -
                          </button>
                          <span className="flex-1 flex justify-center items-center text-sm font-medium text-gray-900 bg-white">
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="flex-1 flex justify-center items-center text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                          >
                            +
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="text-lg font-bold text-red-500 leading-none">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                          {item.originalPrice > item.price && (
                            <p className="text-xs text-gray-400 line-through mt-1">
                              {formatPrice(item.originalPrice * item.quantity)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Recommendations (Fake) */}
            <div className="p-4 bg-gray-50 flex items-center justify-between cursor-pointer hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs">🛍️</div>
                  <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs">🎁</div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-800">Kerak bo'lib qolishi mumkin</h4>
                  <p className="text-xs text-gray-500">Siz uchun tovarlar to'plami</p>
                </div>
              </div>
              <span className="text-gray-400">›</span>
            </div>
          </div>
        </div>

        {/* O'ng qism - Jami */}
        <div className="lg:w-80 flex-shrink-0">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-4 cursor-pointer hover:border-gray-300 transition-colors">
            <div className="flex justify-between items-center text-sm font-medium text-gray-800">
              Topshirish punktiga bepul yetkazamiz
              <span className="text-gray-400">›</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
            <h3 className="text-base font-bold text-gray-900 mb-5">Buyurtmangiz</h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Mahsulotlar ({selectedItems.length}):</span>
                <span>{formatPrice(selectedTotalOriginalPrice)}</span>
              </div>
            </div>

            <div className="flex justify-between items-end mb-1">
              <span className="text-base font-medium text-gray-900">Jami:</span>
              <div className="text-right">
                <span className="text-2xl font-extrabold text-gray-900 leading-none">
                  {formatPrice(selectedTotalPrice)}
                </span>
              </div>
            </div>
            {totalSavings > 0 && (
              <div className="text-right mb-6">
                <span className="text-xs font-medium text-green-500">
                  Tejovingiz: {formatPrice(totalSavings)}
                </span>
              </div>
            )}

            <button 
              disabled={selectedItems.length === 0}
              className="w-full py-3.5 bg-[#7000ff] hover:bg-[#5c00d2] disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Rasmiylashtirishga o'tish
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Cart;
