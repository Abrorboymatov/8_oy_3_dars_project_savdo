import { create } from "zustand";
import { products, categories } from "../data/products";

const useProductStore = create((set, get) => ({
  products: products,
  activeCategory: "All",
  searchQuery: "",

  setCategory: (category) => {
    set({ activeCategory: category });
  },

  setSearchQuery: (query) => {
    set({ searchQuery: query });
  },

  getFilteredProducts: () => {
    const { products, activeCategory, searchQuery } = get();
    let filtered = products;

    if (activeCategory !== "All") {
      filtered = filtered.filter(
        (p) => p.category === activeCategory.toLowerCase()
      );
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  },

  categories: categories,
}));

export default useProductStore;
