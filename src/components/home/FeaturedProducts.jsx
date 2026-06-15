import React from "react";
import { featuredProducts } from "../../data/products";
import FeaturedCard from "./FeaturedCard";

const FeaturedProducts = () => {
  return (
    <section className="layout-container -mt-8 relative z-10 mb-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
        {featuredProducts.map((product) => (
          <FeaturedCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
