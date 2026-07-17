import React, { useEffect, useState } from "react";
import ProductCard from "../components/home/ProductCard";
import { getProductsByCategory } from "../api/productsApi";

const Bags = () => {
  const [bags, setBags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProductsByCategory("bag")
      .then((data) => {
        setBags(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <main className="layout-container py-10">
      {/* Page Header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
          <span>Bosh sahifa</span>
          <span>/</span>
          <span className="text-cyan-500 font-medium">Sumkalar</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">Sumkalar</h1>
        <p className="text-gray-500 mt-2">{bags.length} ta mahsulot topildi</p>
      </div>

      {loading && (
        <div className="flex justify-center items-center py-20">
          <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {error && !loading && (
        <div className="text-center py-16 text-red-400">
          <p className="text-sm">⚠️ {error}</p>
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-10">
          {bags.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
};

export default Bags;
