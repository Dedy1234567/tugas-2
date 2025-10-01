import React, { useState } from "react";
import { Heart, MessageCircle, Info, ShoppingCart, X } from "lucide-react";

const App = () => {
  const [products] = useState([
    {
      id: 1,
      name: "Classic White T-Shirt",
      price: "Rp 150.000",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
      description:
        "Premium cotton t-shirt dengan desain minimalis yang cocok untuk daily wear",
      category: "T-Shirt",
    },
    {
      id: 2,
      name: "Denim Jeans",
      price: "Rp 350.000",
      image:
        "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop",
      description: "Celana jeans premium dengan bahan denim berkualitas tinggi",
      category: "Jeans",
    },
    {
      id: 3,
      name: "Black Hoodie",
      price: "Rp 280.000",
      image:
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop",
      description: "Hoodie hangat dan nyaman dengan material fleece premium",
      category: "Jacket",
    },
    {
      id: 4,
      name: "Green Midi Skirt",
      price: "Rp 220.000",
      image:
        "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&h=400&fit=crop",
      description: "Rok midi elegan dengan warna hijau emerald yang trendy",
      category: "Skirt",
    },
    {
      id: 5,
      name: "Cream Knit Sweater",
      price: "Rp 320.000",
      image:
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop",
      description: "Sweater rajut dengan tekstur lembut dan hangat",
      category: "Sweater",
    },
    {
      id: 6,
      name: "Yellow Summer Dress",
      price: "Rp 380.000",
      image:
        "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=400&fit=crop",
      description: "Dress musim panas dengan warna kuning cerah yang ceria",
      category: "Dress",
    },
  ]);

  const [favorites, setFavorites] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCommentModal, setShowCommentModal] = useState(null);
  const [comments, setComments] = useState({});
  const [newComment, setNewComment] = useState("");

  const toggleFavorite = (productId) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddComment = (productId) => {
    if (newComment.trim()) {
      setComments((prev) => ({
        ...prev,
        [productId]: [
          ...(prev[productId] || []),
          {
            text: newComment,
            date: new Date().toLocaleString("id-ID"),
          },
        ],
      }));
      setNewComment("");
      setShowCommentModal(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-700 to-gray-900 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">STORE CHIC</h1>
          <div className="flex items-center gap-4">
            <ShoppingCart className="w-6 h-6 cursor-pointer hover:text-blue-300 transition" />
            <span className="bg-white text-gray-800 px-3 py-1 rounded-full text-sm font-semibold">
              0
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Clothes Shop
        </h2>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {product.name}
                </h3>
                <p className="text-xl font-bold text-blue-600 mb-3">
                  {product.price}
                </p>

                {/* Icons */}
                <div className="flex justify-around items-center border-t pt-3 mb-3">
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="flex flex-col items-center gap-1 hover:text-blue-600 transition"
                    title="Detail Product"
                  >
                    <Info className="w-5 h-5" />
                    <span className="text-xs">Detail</span>
                  </button>

                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className={`flex flex-col items-center gap-1 transition ${
                      favorites.includes(product.id)
                        ? "text-red-500"
                        : "hover:text-red-500"
                    }`}
                    title="Favorite"
                  >
                    <Heart
                      className="w-5 h-5"
                      fill={
                        favorites.includes(product.id) ? "currentColor" : "none"
                      }
                    />
                    <span className="text-xs">Favorit</span>
                  </button>

                  <button
                    onClick={() => setShowCommentModal(product.id)}
                    className="flex flex-col items-center gap-1 hover:text-green-600 transition"
                    title="Comment"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-xs">
                      Komentar ({(comments[product.id] || []).length})
                    </span>
                  </button>
                </div>

                {/* Buy Button */}
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold flex items-center justify-center gap-2">
                  <ShoppingCart className="w-4 h-4" />
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-auto">
            <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
              <h3 className="text-2xl font-bold text-gray-800">
                Detail Produk
              </h3>
              <button
                onClick={() => setSelectedProduct(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-80 object-cover rounded-lg mb-4"
              />
              <h4 className="text-2xl font-bold text-gray-800 mb-2">
                {selectedProduct.name}
              </h4>
              <p className="text-sm text-gray-500 mb-2">
                Kategori: {selectedProduct.category}
              </p>
              <p className="text-3xl font-bold text-blue-600 mb-4">
                {selectedProduct.price}
              </p>
              <p className="text-gray-600 mb-6">
                {selectedProduct.description}
              </p>

              <div className="flex gap-3">
                <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold">
                  Beli Sekarang
                </button>
                <button
                  onClick={() => toggleFavorite(selectedProduct.id)}
                  className={`px-6 py-3 rounded-lg border-2 transition ${
                    favorites.includes(selectedProduct.id)
                      ? "border-red-500 text-red-500 bg-red-50"
                      : "border-gray-300 text-gray-600 hover:border-red-500 hover:text-red-500"
                  }`}
                >
                  <Heart
                    className="w-6 h-6"
                    fill={
                      favorites.includes(selectedProduct.id)
                        ? "currentColor"
                        : "none"
                    }
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Comment Modal */}
      {showCommentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="border-b p-4 flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-800">Komentar</h3>
              <button
                onClick={() => {
                  setShowCommentModal(null);
                  setNewComment("");
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-4 max-h-64 overflow-auto">
              {comments[showCommentModal]?.length > 0 ? (
                <div className="space-y-3 mb-4">
                  {comments[showCommentModal].map((comment, idx) => (
                    <div key={idx} className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-gray-800">{comment.text}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {comment.date}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center mb-4">
                  Belum ada komentar
                </p>
              )}
            </div>

            <div className="border-t p-4">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Tulis komentar Anda..."
                className="w-full border rounded-lg p-3 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="3"
              />
              <button
                onClick={() => handleAddComment(showCommentModal)}
                className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-semibold"
              >
                Kirim Komentar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
