import React, { useEffect } from "react";
import ProductCard from "../components/home/ProductCard";
import useProductStore from "../store/useProductStore";

const Favorites = () => {
  const products = useProductStore((state) => state.products);
  const fetchProducts = useProductStore((state) => state.fetchProducts);
  const loading = useProductStore((state) => state.loading);

  useEffect(() => {
    // Agar maxsulotlar hali yuklanmagan bo'lsa
    if (products.length === 0) {
      fetchProducts();
    }
  }, [products.length, fetchProducts]);

  const favorites = products.filter((p) => p.isFavorite);

  return (
    <main className="layout-container py-10">
      {/* Page Header */}
      <div className="mb-10 border-b border-gray-200 pb-4">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">Istaklarim</h1>
        <p className="text-gray-500 mt-2">{favorites.length} ta mahsulot saralangan</p>
      </div>

      {loading && (
        <div className="flex justify-center items-center py-20">
          <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {!loading && favorites.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <svg className="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <p className="text-lg font-medium text-gray-600">Saralangan mahsulotlar yo'q</p>
          <p className="text-sm mt-2">Sizga yoqqan mahsulotlardagi yurakchani bosing</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-10">
          {favorites.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
};

export default Favorites;
