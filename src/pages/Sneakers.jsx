import React from "react";
import ProductCard from "../components/home/ProductCard";
import { products } from "../data/products";

const Sneakers = () => {
  const sneakers = products.filter((p) => p.category === "sneakers");

  return (
    <main className="layout-container py-10">
      {/* Page Header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
          <span>Bosh sahifa</span>
          <span>/</span>
          <span className="text-cyan-500 font-medium">Krossovkalar</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">Krossovkalar</h1>
        <p className="text-gray-500 mt-2">{sneakers.length} ta mahsulot topildi</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-10">
        {sneakers.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
};

export default Sneakers;
