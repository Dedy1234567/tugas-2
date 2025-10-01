import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play, Pause, Heart, X } from "lucide-react";

const FruitSlideshow = ({ fruits, onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Load favorites from localStorage on component mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem("fruitFavorites");
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem("fruitFavorites", JSON.stringify(favorites));
  }, [favorites]);

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(interval);
  }, [currentSlide, isPlaying]);

  // Handle fullscreen mode
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % fruits.length);
      setIsTransitioning(false);
    }, 500);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + fruits.length) % fruits.length);
      setIsTransitioning(false);
    }, 500);
  };

  const goToSlide = (index) => {
    if (isTransitioning || index === currentSlide) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide(index);
      setIsTransitioning(false);
    }, 500);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleFavorite = (fruitId) => {
    setFavorites((prev) => {
      if (prev.includes(fruitId)) {
        return prev.filter((id) => id !== fruitId);
      } else {
        return [...prev, fruitId];
      }
    });
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  const isFavorite = (fruitId) => favorites.includes(fruitId);

  const currentFruit = fruits[currentSlide];

  return (
    <div className="fixed inset-0 z-50 bg-black">
      {/* Full Screen Image */}
      <div className="absolute inset-0">
        <img
          src={currentFruit.image}
          alt={currentFruit.nama}
          className={`w-full h-full object-cover transition-all duration-500 ${
            isTransitioning ? "opacity-0 scale-110" : "opacity-100 scale-100"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
      </div>

      {/* Fruit Info */}
      <div
        className={`absolute bottom-24 left-8 right-8 z-10 transition-all duration-700 ${
          isTransitioning
            ? "opacity-0 transform translate-y-8"
            : "opacity-100 transform translate-y-0"
        }`}
      >
        <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-6 max-w-md border border-white/20 shadow-2xl">
          <div className="flex justify-between items-start mb-3">
            <h1 className="text-4xl font-bold text-white mb-2">
              {currentFruit.nama}
            </h1>
            <button
              onClick={() => toggleFavorite(currentFruit.id)}
              className={`p-2 rounded-full transition-all duration-300 transform hover:scale-110 ${
                isFavorite(currentFruit.id)
                  ? "bg-red-500/20 text-red-400"
                  : "bg-white/20 text-white/70 hover:bg-white/30"
              }`}
            >
              <Heart
                size={28}
                fill={isFavorite(currentFruit.id) ? "currentColor" : "none"}
              />
            </button>
          </div>
          <p className="text-xl text-gray-200 mb-3">
            Warna: {currentFruit.warna}
          </p>
          <p className="text-3xl font-bold text-green-400">
            Rp {currentFruit.harga}
          </p>
          {currentFruit.deskripsi && (
            <p className="text-gray-300 mt-3 text-sm leading-relaxed">
              {currentFruit.deskripsi}
            </p>
          )}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        disabled={isTransitioning}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 p-4 rounded-full bg-black/40 hover:bg-black/60 text-white transition-all duration-300 hover:scale-110 disabled:opacity-50 backdrop-blur-sm"
      >
        <ChevronLeft size={32} />
      </button>

      <button
        onClick={nextSlide}
        disabled={isTransitioning}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 p-4 rounded-full bg-black/40 hover:bg-black/60 text-white transition-all duration-300 hover:scale-110 disabled:opacity-50 backdrop-blur-sm"
      >
        <ChevronRight size={32} />
      </button>

      {/* Control Panel */}
      <div className="absolute top-6 right-6 z-20 flex gap-3">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="p-3 rounded-full bg-black/40 hover:bg-black/60 text-white transition-all duration-300 hover:scale-110 backdrop-blur-sm"
        >
          <X size={24} />
        </button>

        {/* Fullscreen Button */}
        <button
          onClick={toggleFullscreen}
          className="p-3 rounded-full bg-black/40 hover:bg-black/60 text-white transition-all duration-300 hover:scale-110 backdrop-blur-sm"
        >
          {isFullscreen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
            </svg>
          )}
        </button>

        {/* Favorites Counter */}
        <div className="bg-black/40 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2">
          <Heart size={20} className="text-red-400" fill="currentColor" />
          <span className="text-white font-medium">{favorites.length}</span>
        </div>

        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className="p-3 rounded-full bg-black/40 hover:bg-black/60 text-white transition-all duration-300 hover:scale-110 backdrop-blur-sm"
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} />}
        </button>

        {/* Slide Counter */}
        <div className="bg-black/40 backdrop-blur-sm rounded-full px-4 py-2">
          <span className="text-white font-medium text-lg">
            {currentSlide + 1} / {fruits.length}
          </span>
        </div>
      </div>

      {/* Dot Indicators */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex gap-3">
          {fruits.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 transform hover:scale-125 ${
                index === currentSlide
                  ? "bg-white shadow-lg scale-125"
                  : "bg-white/50 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="h-1.5 bg-white/20">
          <div
            className="h-full bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 transition-all duration-500 ease-out"
            style={{
              width: `${((currentSlide + 1) / fruits.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Loading Animation */}
      {isTransitioning && (
        <div className="absolute inset-0 z-30 flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
        </div>
      )}

      {/* Favorite Badge */}
      {isFavorite(currentFruit.id) && (
        <div className="absolute top-6 left-6 z-20">
          <div className="bg-red-500/90 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 animate-pulse">
            <Heart size={20} className="text-white" fill="currentColor" />
            <span className="text-white font-medium text-sm">Favorit</span>
          </div>
        </div>
      )}
    </div>
  );
};

// Contoh data fruits dengan ID dan deskripsi
const exampleFruits = [
  {
    id: 1,
    nama: "Strawberry",
    warna: "Merah",
    harga: "25.000",
    image:
      "https://images.unsplash.com/photo-1464454709131-ffd692591ee5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    deskripsi: "Strawberry segar dengan rasa manis dan sedikit asam.",
  },
  {
    id: 2,
    nama: "Blueberry",
    warna: "Biru",
    harga: "35.000",
    image:
      "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80",
    deskripsi: "Blueberry organik kaya antioksidan dan vitamin C.",
  },
  {
    id: 3,
    nama: "Pisang",
    warna: "Kuning",
    harga: "15.000",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80",
    deskripsi: "Pisang matang alami dengan tekstur lembut dan rasa manis.",
  },
  {
    id: 4,
    nama: "Jeruk",
    warna: "Oranye",
    harga: "20.000",
    image:
      "https://images.unsplash.com/photo-1547514701-42782101795e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80",
    deskripsi: "Jeruk manis dengan kandungan vitamin C yang tinggi.",
  },
  {
    id: 5,
    nama: "Anggur",
    warna: "Ungu",
    harga: "40.000",
    image:
      "https://images.unsplash.com/photo-1515777315835-281b94c958e5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80",
    deskripsi: "Anggur segar dengan rasa manis dan tekstur yang renyah.",
  },
];

// Komponen utama untuk demo
const App = () => {
  const [showSlideshow, setShowSlideshow] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold text-gray-800 mb-2">Fruit Gallery</h1>
      <p className="text-gray-600 mb-8">
        Klik tombol di bawah untuk melihat slideshow buah-buahan
      </p>

      <button
        onClick={() => setShowSlideshow(true)}
        className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
      >
        Buka Slideshow Full Screen
      </button>

      {showSlideshow && (
        <FruitSlideshow
          fruits={exampleFruits}
          onClose={() => setShowSlideshow(false)}
        />
      )}
    </div>
  );
};

export default App;
