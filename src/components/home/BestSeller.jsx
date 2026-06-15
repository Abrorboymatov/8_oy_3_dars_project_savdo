import React from "react";
import CategoryTabs from "./CategoryTabs";
import ProductCard from "./ProductCard";
import useProductStore from "../../store/useProductStore";

const BestSeller = () => {
  const getFilteredProducts = useProductStore((state) => state.getFilteredProducts);
  const filteredProducts = getFilteredProducts();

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

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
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
      )}
    </section>
  );
};

export default BestSeller;
