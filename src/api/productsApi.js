import { products as initialProducts } from "../data/products";

// LocalStorage orqali ma'lumotlarni boshqarish
const getLocalProducts = () => {
  const data = localStorage.getItem("mahsulotlar");
  if (!data) {
    localStorage.setItem("mahsulotlar", JSON.stringify(initialProducts));
    return initialProducts;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    localStorage.setItem("mahsulotlar", JSON.stringify(initialProducts));
    return initialProducts;
  }
};

const saveLocalProducts = (products) => {
  localStorage.setItem("mahsulotlar", JSON.stringify(products));
};

// Sun'iy kechikish (API kabi ishlashini simulyatsiya qilish uchun)
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

// ─── GET ──────────────────────────────────────────────
// Barcha mahsulotlarni olish
export const getProducts = async () => {
  await delay();
  return getLocalProducts();
};

// Kategoriya bo'yicha mahsulotlarni olish
export const getProductsByCategory = async (category) => {
  await delay();
  const data = getLocalProducts();
  if (!category || category === "All") return data;
  return data.filter((p) => p.category?.toLowerCase() === category.toLowerCase());
};

// ID bo'yicha bitta mahsulot olish
export const getProductById = async (id) => {
  await delay();
  const data = getLocalProducts();
  const product = data.find((p) => String(p.id) === String(id));
  if (!product) throw new Error("Mahsulot topilmadi");
  return product;
};

// Kategoriyalar ro'yxatini dinamik olish
export const getCategories = async () => {
  await delay();
  const data = getLocalProducts();
  const cats = [...new Set(data.map((p) => p.category).filter(Boolean))];
  const formatted = cats.map((c) => c.charAt(0).toUpperCase() + c.slice(1));
  return ["All", ...formatted];
};

// Qidiruv
export const searchProducts = async (query) => {
  await delay();
  const data = getLocalProducts();
  if (!query || !query.trim()) return data;
  return data.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );
};

// ─── POST ─────────────────────────────────────────────
// Yangi mahsulot qo'shish
export const createProduct = async (productData) => {
  await delay();
  const data = getLocalProducts();
  
  // Yangi ID yaratish
  const maxId = data.reduce((max, p) => (Number(p.id) > max ? Number(p.id) : max), 0);
  const newProduct = {
    ...productData,
    id: String(maxId + 1),
    price: Number(productData.price),
    originalPrice: Number(productData.originalPrice || productData.price),
    discount: Number(productData.discount || 0),
    rating: Number(productData.rating || 4),
  };
  
  data.push(newProduct);
  saveLocalProducts(data);
  return newProduct;
};

// ─── PUT ──────────────────────────────────────────────
// Mahsulotni tahrirlash
export const updateProduct = async (id, productData) => {
  await delay();
  const data = getLocalProducts();
  const index = data.findIndex((p) => String(p.id) === String(id));
  if (index === -1) throw new Error("Mahsulotni yangilashda xatolik: topilmadi");
  
  const updatedProduct = {
    ...data[index],
    ...productData,
    price: Number(productData.price),
    originalPrice: Number(productData.originalPrice || productData.price),
    discount: Number(productData.discount || 0),
    rating: Number(productData.rating || 4),
  };
  
  data[index] = updatedProduct;
  saveLocalProducts(data);
  return updatedProduct;
};

// ─── DELETE ───────────────────────────────────────────
// Mahsulotni o'chirish
export const deleteProduct = async (id) => {
  await delay();
  const data = getLocalProducts();
  const filtered = data.filter((p) => String(p.id) !== String(id));
  saveLocalProducts(filtered);
  return { success: true, id };
};
