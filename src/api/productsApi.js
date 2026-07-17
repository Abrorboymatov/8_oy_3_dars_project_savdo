const BASE_URL = "https://6a57834b914a025dcff31e1c.mockapi.io/api/v1";

// ─── GET ──────────────────────────────────────────────
// Barcha mahsulotlarni olish
export const getProducts = async () => {
  const res = await fetch(`${BASE_URL}/Mahsulotlar`);
  if (!res.ok) throw new Error("Mahsulotlarni yuklashda xatolik");
  return res.json();
};

// Kategoriya bo'yicha mahsulotlarni olish
export const getProductsByCategory = async (category) => {
  const res = await fetch(`${BASE_URL}/Mahsulotlar`);
  if (!res.ok) throw new Error("Mahsulotlarni yuklashda xatolik");
  const data = await res.json();
  if (!category || category === "All") return data;
  return data.filter((p) => p.category === category.toLowerCase());
};

// ID bo'yicha bitta mahsulot olish
export const getProductById = async (id) => {
  const res = await fetch(`${BASE_URL}/Mahsulotlar/${id}`);
  if (!res.ok) throw new Error("Mahsulot topilmadi");
  return res.json();
};

// Kategoriyalar ro'yxatini API dan dinamik olish
export const getCategories = async () => {
  const res = await fetch(`${BASE_URL}/Mahsulotlar`);
  if (!res.ok) throw new Error("Kategoriyalarni yuklashda xatolik");
  const data = await res.json();
  const cats = [...new Set(data.map((p) => p.category))];
  const formatted = cats.map((c) => c.charAt(0).toUpperCase() + c.slice(1));
  return ["All", ...formatted];
};

// Qidiruv
export const searchProducts = async (query) => {
  const res = await fetch(`${BASE_URL}/Mahsulotlar`);
  if (!res.ok) throw new Error("Qidiruvda xatolik");
  const data = await res.json();
  if (!query || !query.trim()) return data;
  return data.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );
};

// ─── POST ─────────────────────────────────────────────
// Yangi mahsulot qo'shish
export const createProduct = async (productData) => {
  const res = await fetch(`${BASE_URL}/Mahsulotlar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(productData),
  });
  if (!res.ok) throw new Error("Mahsulot qo'shishda xatolik");
  return res.json();
};

// ─── PUT ──────────────────────────────────────────────
// Mahsulotni tahrirlash
export const updateProduct = async (id, productData) => {
  const res = await fetch(`${BASE_URL}/Mahsulotlar/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(productData),
  });
  if (!res.ok) throw new Error("Mahsulotni yangilashda xatolik");
  return res.json();
};

// ─── DELETE ───────────────────────────────────────────
// Mahsulotni o'chirish
export const deleteProduct = async (id) => {
  const res = await fetch(`${BASE_URL}/Mahsulotlar/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Mahsulotni o'chirishda xatolik");
  return res.json();
};
