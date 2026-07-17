import { create } from "zustand";
import { getProducts, getCategories } from "../api/productsApi";

const useProductStore = create((set, get) => ({
  products: [],
  categories: ["All"],
  activeCategory: "All",
  searchQuery: "",
  loading: false,
  error: null,

  // API dan mahsulotlarni yuklash
  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const data = await getProducts();
      set({ products: data, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  // API dan kategoriyalarni yuklash
  fetchCategories: async () => {
    try {
      const cats = await getCategories();
      set({ categories: cats });
    } catch (err) {
      console.error("Kategoriyalarni yuklashda xatolik:", err);
    }
  },

  setCategory: (category) => {
    set({ activeCategory: category });
  },

  setSearchQuery: (query) => {
    set({ searchQuery: query });
  },

  // Filterlangan mahsulotlar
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

  toggleFavorite: async (product) => {
    try {
      const updatedProduct = { ...product, isFavorite: !product.isFavorite };
      // Optimistic update
      set((state) => ({
        products: state.products.map(p => p.id === product.id ? updatedProduct : p)
      }));
      const { updateProduct } = await import("../api/productsApi");
      await updateProduct(product.id, updatedProduct);
    } catch (err) {
      console.error("Xatolik:", err);
      // Revert on error
      set((state) => ({
        products: state.products.map(p => p.id === product.id ? product : p)
      }));
    }
  }
}));

export default useProductStore;
