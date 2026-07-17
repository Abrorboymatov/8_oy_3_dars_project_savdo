import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Rating, TextField, Button, Avatar } from "@mui/material";
import { ShoppingCart, ArrowBack, Send } from "@mui/icons-material";
import useCartStore from "../store/useCartStore";
import { getProductById } from "../api/productsApi";
import { useTranslation } from "../hooks/useTranslation";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const addToCart = useCartStore((state) => state.addToCart);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Comment section states
  const [comments, setComments] = useState([]);
  const [newCommentName, setNewCommentName] = useState("");
  const [newCommentText, setNewCommentText] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const data = await getProductById(id);
        setProduct(data);
        setError(null);
      } catch (err) {
        console.error(err);
        setError(t("noProducts"));
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();

    // Load comments from localStorage
    const savedComments = localStorage.getItem(`comments_${id}`);
    if (savedComments) {
      setComments(JSON.parse(savedComments));
    } else {
      setComments([]);
    }
  }, [id, t]);

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newCommentName.trim() || !newCommentText.trim()) return;

    const newComment = {
      id: Date.now(),
      author: newCommentName,
      text: newCommentText,
      date: new Date().toLocaleString(),
    };

    const updatedComments = [newComment, ...comments];
    setComments(updatedComments);
    localStorage.setItem(`comments_${id}`, JSON.stringify(updatedComments));

    // Clear inputs
    setNewCommentName("");
    setNewCommentText("");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="layout-container py-12 text-center">
        <p className="text-red-500 text-lg font-bold mb-4">{error || "Mahsulot topilmadi"}</p>
        <Button
          variant="outlined"
          onClick={() => navigate(-1)}
          startIcon={<ArrowBack />}
          sx={{ borderRadius: 2 }}
        >
          Orqaga
        </Button>
      </div>
    );
  }

  return (
    <main className="layout-container py-10">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors mb-6 font-medium"
      >
        <ArrowBack sx={{ fontSize: 18 }} />
        <span>Orqaga qaytish</span>
      </button>

      {/* Product Card Details */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
        {/* Product Image Section */}
        <div className="lg:col-span-5 flex justify-center bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 max-h-[450px]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Product Info Section */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            {/* Badge */}
            {product.isNew && (
              <span className="inline-block bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-md mb-4 uppercase">
                Yangi
              </span>
            )}

            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <Rating
                value={Number(product.rating || 4.5)}
                readOnly
                precision={0.5}
                sx={{
                  "& .MuiRating-iconFilled": { color: "#f59e0b" },
                  "& .MuiRating-iconEmpty": { color: "#d1d5db" },
                }}
              />
              <span className="text-sm font-semibold text-gray-500">
                {product.rating || 4.5} ({product.reviewCount || 0} sharhlar)
              </span>
            </div>

            <hr className="border-gray-100 my-6" />

            {/* Price section */}
            <div className="flex items-baseline gap-4 mb-6">
              <span className="text-3xl md:text-4xl font-extrabold text-gray-900">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-gray-400 line-through">
                  ${product.originalPrice}
                </span>
              )}
              {product.discount > 0 && (
                <span className="text-sm font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded">
                  {product.discount}% Chegirma
                </span>
              )}
            </div>

            <p className="text-gray-500 leading-relaxed mb-8 max-w-xl">
              Ushbu ajoyib mahsulot sizning barcha ehtiyojlaringizni to'liq qoplaydi.
              Sifatli materiallardan foydalanilgan va yuqori chidamlilik darajasiga ega.
            </p>
          </div>

          <div className="flex gap-4">
            <Button
              variant="contained"
              onClick={() => addToCart(product)}
              startIcon={<ShoppingCart />}
              sx={{
                background: "linear-gradient(135deg, #06b6d4, #3b82f6)",
                borderRadius: 3,
                fontWeight: 700,
                textTransform: "none",
                fontSize: 16,
                px: 5,
                py: 1.8,
                boxShadow: "0 4px 15px rgba(6,182,212,0.2)",
                "&:hover": {
                  background: "linear-gradient(135deg, #0891b2, #2563eb)",
                  boxShadow: "0 6px 20px rgba(6,182,212,0.3)",
                },
              }}
            >
              Savatga qo'shish
            </Button>
          </div>
        </div>
      </div>

      {/* Comments / Reviews Section */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-10">
        <h2 className="text-xl font-bold text-gray-900 mb-8">Fikr-mulohazalar va sharhlar ({comments.length})</h2>

        {/* Comment Form */}
        <form onSubmit={handleAddComment} className="space-y-4 max-w-xl mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextField
              label="Ismingiz"
              value={newCommentName}
              onChange={(e) => setNewCommentName(e.target.value)}
              required
              variant="outlined"
              size="small"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&:hover fieldset": { borderColor: "#06b6d4" },
                  "&.Mui-focused fieldset": { borderColor: "#06b6d4" },
                },
                "& .MuiInputLabel-root.Mui-focused": { color: "#06b6d4" },
              }}
            />
          </div>
          <TextField
            label="Fikr yoki sharhingizni yozing..."
            value={newCommentText}
            onChange={(e) => setNewCommentText(e.target.value)}
            required
            multiline
            rows={3}
            fullWidth
            variant="outlined"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                "&:hover fieldset": { borderColor: "#06b6d4" },
                "&.Mui-focused fieldset": { borderColor: "#06b6d4" },
              },
              "& .MuiInputLabel-root.Mui-focused": { color: "#06b6d4" },
            }}
          />
          <Button
            type="submit"
            variant="contained"
            endIcon={<Send />}
            sx={{
              background: "#06b6d4",
              color: "white",
              borderRadius: 2.5,
              fontWeight: 600,
              textTransform: "none",
              px: 3,
              py: 1,
              "&:hover": {
                background: "#0891b2",
              },
            }}
          >
            Yuborish
          </Button>
        </form>

        <hr className="border-gray-100 my-8" />

        {/* Comments List */}
        <div className="space-y-6">
          {comments.length === 0 ? (
            <p className="text-gray-400 text-sm italic">Hozircha hech qanday fikr bildirilmagan. Birinchi bo'lib fikringizni yozib qoldiring!</p>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="flex gap-4 items-start p-4 bg-gray-50 rounded-2xl max-w-2xl">
                <Avatar sx={{ bgcolor: "#06b6d4", fontWeight: "bold" }}>
                  {comment.author.charAt(0).toUpperCase()}
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                    <span className="font-semibold text-gray-800 text-sm">{comment.author}</span>
                    <span className="text-xs text-gray-400 font-medium">{comment.date}</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{comment.text}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;
