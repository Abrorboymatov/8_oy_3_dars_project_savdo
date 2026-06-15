import React from "react";
import HeroBanner from "../components/home/HeroBanner";
import FeaturedProducts from "../components/home/FeaturedProducts";
import BestSeller from "../components/home/BestSeller";

const Home = () => {
  return (
    <main className="pb-20">
      <HeroBanner />
      <div className="mt-16">
        <FeaturedProducts />
      </div>
      <div className="mt-24">
        <BestSeller />
      </div>
    </main>
  );
};

export default Home;
