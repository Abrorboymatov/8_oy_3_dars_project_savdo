import React, { useEffect } from "react";
import CategoryTabs from "./CategoryTabs";
import ProductCard from "./ProductCard";
import useProductStore from "../../store/useProductStore";

const BestSeller = () => {
  const fetchProducts = useProductStore((state) => state.fetchProducts);
  const fetchCategories = useProductStore((state) => state.fetchCategories);
  const products = useProductStore((state) => state.products);
  const activeCategory = useProductStore((state) => state.activeCategory);
  const searchQuery = useProductStore((state) => state.searchQuery);
  const loading = useProductStore((state) => state.loading);
  const error = useProductStore((state) => state.error);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // Filterlash
  let filteredProducts = products;
  if (activeCategory !== "All") {
    filteredProducts = filteredProducts.filter(
      (p) => p.category === activeCategory.toLowerCase()
    );
  }
  if (searchQuery.trim()) {
    filteredProducts = filteredProducts.filter((p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  return (
    <section className="layout-container mt-16 mb-10">
      {/* Section Title */}
      <div className="text-center mb-6">
        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
          BEST SELLER
        </h2>
        <div className="flex items-center justify-center gap-2 mt-2">
          <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-cyan-400 rounded" />
          <div className="w-2 h-2 bg-cyan-500 rounded-full" />
          <div className="h-0.5 w-12 bg-gradient-to-l from-transparent to-cyan-400 rounded" />
        </div>
      </div>

      {/* Category Tabs */}
      <CategoryTabs />

      {/* Loading holati */}
      {loading && (
        <div className="flex justify-center items-center py-20">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-gray-400">Mahsulotlar yuklanmoqda...</p>
          </div>
        </div>
      )}

      {/* Xatolik holati */}
      {error && !loading && (
        <div className="text-center py-16 text-red-400">
          <p className="text-sm">⚠️ {error}</p>
          <button
            onClick={() => fetchProducts()}
            className="mt-4 px-4 py-2 bg-cyan-500 text-white text-sm rounded-lg hover:bg-cyan-600 transition-colors"
          >
            Qayta urinish
          </button>
        </div>
      )}

      {/* Products Grid */}
      {!loading && !error && (
        filteredProducts.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <svg className="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <p className="text-sm">Bu kategoriyada mahsulot yo'q</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-10">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )
      )}
    </section>
  );
};

export default BestSeller;
