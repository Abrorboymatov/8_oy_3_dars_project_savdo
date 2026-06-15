import { create } from "zustand";

const useUIStore = create((set) => ({
  isSearchOpen: false,
  language: "EN",
  currency: "USD",

  toggleSearch: () =>
    set((state) => ({ isSearchOpen: !state.isSearchOpen })),
  setLanguage: (lang) => set({ language: lang }),
  setCurrency: (curr) => set({ currency: curr }),
}));

export default useUIStore;
