import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
const heroImage = "https://raw.githubusercontent.com/UsepRevandi1/images/refs/heads/main/images/hero-school.jpg";
const studentsLab = "https://raw.githubusercontent.com/UsepRevandi1/images/refs/heads/main/images/students-lab.jpg";
const library = "https://raw.githubusercontent.com/UsepRevandi1/images/refs/heads/main/images/library.jpg";
const extraImage = "https://raw.githubusercontent.com/UsepRevandi1/images/refs/heads/main/images/extracurricular.jpg";

const Galeri = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState("Semua");

  const categories = ["Semua", "Kegiatan", "Fasilitas", "Lomba", "Ekstrakurikuler"];

  const gallery = [
    { id: 1, image: heroImage, title: "Gedung Sekolah", category: "Fasilitas" },
    { id: 2, image: studentsLab, title: "Laboratorium Komputer", category: "Fasilitas" },
    { id: 3, image: library, title: "Perpustakaan", category: "Fasilitas" },
    { id: 4, image: extraImage, title: "Kegiatan Olahraga", category: "Ekstrakurikuler" },
    { id: 5, image: heroImage, title: "Upacara Bendera", category: "Kegiatan" },
    { id: 6, image: studentsLab, title: "Pembelajaran Praktek", category: "Kegiatan" },
    { id: 7, image: library, title: "Lomba LKS", category: "Lomba" },
    { id: 8, image: extraImage, title: "Band Performance", category: "Ekstrakurikuler" },
    { id: 9, image: heroImage, title: "Study Tour", category: "Kegiatan" },
    { id: 10, image: studentsLab, title: "Workshop", category: "Kegiatan" },
    { id: 11, image: library, title: "Juara Debat", category: "Lomba" },
    { id: 12, image: extraImage, title: "Paskibra", category: "Ekstrakurikuler" },
  ];

  const filteredGallery = filter === "Semua" 
    ? gallery 
    : gallery.filter(item => item.category === filter);

  const handlePrevious = () => {
    if (selectedImage !== null && selectedImage > 0) {
      setSelectedImage(selectedImage - 1);
    }
  };

  const handleNext = () => {
    if (selectedImage !== null && selectedImage < filteredGallery.length - 1) {
      setSelectedImage(selectedImage + 1);
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Header - Fixed dengan background diperbesar */}
      <section className="relative pt-16 pb-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroImage})`,
            filter: "brightness(0.7)",
            transform: "scale(1.1)", // Memperbesar background
            transformOrigin: "center",
          }}
        />
        <div className="absolute inset-0 gradient-hero opacity-20" />
        <div className="container mx-auto px-4 text-center relative z-10 pt-16">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
            Galeri Foto
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Dokumentasi kegiatan dan momen berharga SMK Al-Falah
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? "default" : "outline"}
                onClick={() => setFilter(category)}
                className="transition-smooth"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredGallery.map((item, index) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(index)}
                className="aspect-square overflow-hidden rounded-lg shadow-soft hover:shadow-hover transition-smooth cursor-pointer group animate-scale-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                />
              </div>
            ))}
          </div>

          {filteredGallery.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                Tidak ada foto dalam kategori ini
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 animate-fade-in">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-smooth"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={handlePrevious}
            disabled={selectedImage === 0}
            className="absolute left-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-smooth"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={handleNext}
            disabled={selectedImage === filteredGallery.length - 1}
            className="absolute right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-smooth"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          <div className="max-w-6xl max-h-[90vh] w-full">
            <img
              src={filteredGallery[selectedImage].image}
              alt={filteredGallery[selectedImage].title}
              className="w-full h-full object-contain"
            />
            <div className="text-center mt-4">
              <h3 className="text-white font-serif text-2xl font-semibold">
                {filteredGallery[selectedImage].title}
              </h3>
              <p className="text-white/70 mt-2">
                {selectedImage + 1} / {filteredGallery.length}
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Galeri;