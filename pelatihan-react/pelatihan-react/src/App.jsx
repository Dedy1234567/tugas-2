import Header from "./Component/Header";
import Footer from "./Component/Footer";
import FruitSlideshow from "./Component/Kemeja";

function App() {
  const dataBuah = [
    {
      id: 1,
      nama: "Apel Merah",
      warna: "Merah Segar",
      harga: "25,000",
      image:
        "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=1200&q=80",
    },
    {
      id: 2,
      nama: "Jeruk Valencia",
      warna: "Orange Cerah",
      harga: "20,000",
      image:
        "https://images.unsplash.com/photo-1557800636-894a64c1696f?w=1200&q=80",
    },
    {
      id: 3,
      nama: "Pisang Cavendish",
      warna: "Kuning Emas",
      harga: "15,000",
      image:
        "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=1200&q=80",
    },
    {
      id: 4,
      nama: "Anggur Hijau",
      warna: "Hijau Segar",
      harga: "45,000",
      image:
        "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=1200&q=80",
    },
    {
      id: 5,
      nama: "Strawberry",
      warna: "Merah Pink",
      harga: "35,000",
      image:
        "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=1200&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100%">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <FruitSlideshow fruits={dataBuah} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
