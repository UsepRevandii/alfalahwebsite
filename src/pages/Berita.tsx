import { useState } from "react";
import { Calendar, ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
const heroImage = "https://raw.githubusercontent.com/UsepRevandii/images/main/images/background01.jpg";
const studentsLab = "https://raw.githubusercontent.com/UsepRevandi1/images/refs/heads/main/images/students-lab.jpg";
const library = "https://raw.githubusercontent.com/UsepRevandi1/images/refs/heads/main/images/library.jpg";

const Berita = () => {
  const pendaftaranNews = [
    {
      id: 1,
      title: "Test PPDB Gelombang 1 2025/2026",
      date: "18 Febuari 2025",
      category: "Pendaftaran",
      image: studentsLab,
      excerpt: "Test PPDB dibuka mulai 23 Februari 2025. Masih ada waktu untuk mendaftar dan raih masa depan cerah!",
      content: `Test PPDB dibuka mulai 23 Februari 2025. Masih ada waktu untuk mendaftar dan raih masa depan cerah!. 

Persyaratan Pendaftaran:
- Ijazah SMP/MTs atau surat keterangan lulus
- Kartu Keluarga
- Akta Kelahiran
- Pas foto 3x4 (4 lembar)
- Fotocopy rapor semester 1-5

Jalur Pendaftaran:
1. Jalur Prestasi (kuota 20%)
2. Jalur Reguler (kuota 80%)

Fasilitas yang didapatkan:
- Seragam lengkap
- Buku paket pelajaran
- Fasilitas laboratorium modern
- Program magang di industri

Untuk informasi lebih lanjut, hubungi panitia PPDB di nomor (0265) 123-4567 atau kunjungi website kami.`,
    },
    {
      id: 2,
      title: "Sosialisasi PPDB Online 2025",
      date: "12 Januari 2025",
      category: "Pendaftaran",
      image: library,
      excerpt: "Sosialisasi sistem pendaftaran online untuk calon siswa baru tahun ajaran 2025/2026.",
      content: "Detail sosialisasi PPDB Online...",
    },
    {
      id: 3,
      title: "Info Beasiswa Siswa Baru",
      date: "8 Januari 2025",
      category: "Pendaftaran",
      image: heroImage,
      excerpt: "Informasi beasiswa untuk siswa berprestasi dan kurang mampu.",
      content: "Detail beasiswa...",
    },
  ];

  const prestasiNews = [
    {
      id: 4,
      title: "Prestasi Juara 1 Lomba Kompetensi Siswa Nasional",
      date: "10 Januari 2025",
      category: "Prestasi",
      image: library,
      excerpt: "Siswa SMK Al-Falah meraih juara 1 dalam bidang Teknik Komputer dan Jaringan tingkat nasional.",
      content: `Ahmad Fauzi, siswa kelas XII TKJ SMK Al-Falah Tanjungjaya berhasil meraih juara 1 pada Lomba Kompetensi Siswa (LKS) tingkat nasional yang diselenggarakan di Jakarta pada 8-10 Januari 2025.

Dalam kompetisi yang diikuti oleh 150 peserta dari seluruh Indonesia ini, Ahmad berhasil mengungguli kompetitor dengan nilai sempurna di bidang Cisco Networking dan Troubleshooting.

"Ini adalah hasil dari latihan intensif dan dukungan penuh dari sekolah. Saya bangga bisa mengharumkan nama SMK Al-Falah," ujar Ahmad saat diwawancarai.

Kepala Sekolah, Bapak Drs. H. Abdullah, M.Pd., mengapresiasi prestasi ini dan berharap dapat memotivasi siswa lainnya untuk berprestasi.

Ahmad akan mewakili Indonesia pada World Skills Competition di Lyon, Prancis pada bulan September 2025.`,
    },
    {
      id: 5,
      title: "Juara Olimpiade Matematika",
      date: "5 Januari 2025",
      category: "Prestasi",
      image: studentsLab,
      excerpt: "Siswa meraih medali emas olimpiade matematika tingkat provinsi.",
      content: "Detail prestasi olimpiade...",
    },
    {
      id: 6,
      title: "Best Innovation Award 2024",
      date: "2 Januari 2025",
      category: "Prestasi",
      image: heroImage,
      excerpt: "Tim robotik SMK Al-Falah raih penghargaan inovasi terbaik.",
      content: "Detail inovasi...",
    },
  ];

  const kegiatanNews = [
    {
      id: 7,
      title: "Kunjungan Industri ke PT. Teknologi Maju",
      date: "5 Januari 2025",
      category: "Kegiatan",
      image: heroImage,
      excerpt: "Siswa jurusan RPL mengunjungi perusahaan teknologi untuk praktek kerja lapangan.",
      content: `Sebanyak 40 siswa jurusan Rekayasa Perangkat Lunak (RPL) SMK Al-Falah melakukan kunjungan industri ke PT. Teknologi Maju, salah satu perusahaan software house terkemuka di Bandung.

Kegiatan yang berlangsung selama 2 hari ini memberikan pengalaman berharga bagi siswa untuk melihat langsung bagaimana proses pengembangan software di dunia industri.

Materi yang dipelajari:
- Agile Development Methodology
- Version Control dengan Git
- Code Review Process
- Software Testing
- Project Management Tools

"Pengalaman ini sangat berharga. Kami jadi tahu apa yang dibutuhkan industri dan bisa mempersiapkan diri dengan lebih baik," ujar Siti Aminah, salah satu peserta.

PT. Teknologi Maju juga menawarkan program magang dan rekrutmen bagi lulusan SMK Al-Falah yang memenuhi kualifikasi.`,
    },
    {
      id: 8,
      title: "Workshop Digital Marketing untuk Guru",
      date: "28 Desember 2024",
      category: "Kegiatan",
      image: studentsLab,
      excerpt: "Pelatihan digital marketing bagi guru untuk meningkatkan kompetensi mengajar di era digital.",
      content: "Detail workshop...",
    },
    {
      id: 9,
      title: "Bakti Sosial di Desa Terpencil",
      date: "15 Desember 2024",
      category: "Kegiatan",
      image: library,
      excerpt: "Siswa dan guru SMK Al-Falah mengadakan bakti sosial membantu warga desa terpencil.",
      content: "Detail bakti sosial...",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Header - Fixed */}
      <section className="relative pt-16 pb-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroImage})`,
            filter: "brightness(0.7)",
          }}
        />
        <div className="absolute inset-0 gradient-hero opacity-20" />
        <div className="container mx-auto px-4 text-center relative z-10 pt-16">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
            Berita Sekolah
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Informasi terkini seputar kegiatan dan prestasi SMK Al-Falah
          </p>
        </div>
      </section>

      {/* News Tabs with Carousels */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="pendaftaran" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
              <TabsTrigger value="pendaftaran">Pendaftaran</TabsTrigger>
              <TabsTrigger value="prestasi">Prestasi</TabsTrigger>
              <TabsTrigger value="kegiatan">Kegiatan</TabsTrigger>
            </TabsList>

            <TabsContent value="pendaftaran">
              <Carousel className="w-full">
                <CarouselContent>
                  {pendaftaranNews.map((news) => (
                    <CarouselItem key={news.id} className="md:basis-1/2 lg:basis-1/3">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Card className="overflow-hidden shadow-soft hover:shadow-hover transition-smooth cursor-pointer group h-full">
                            <div className="relative overflow-hidden">
                              <img
                                src={news.image}
                                alt={news.title}
                                className="w-full h-56 object-cover group-hover:scale-110 transition-smooth"
                              />
                              <div className="absolute top-4 left-4">
                                <span className="px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full">
                                  {news.category}
                                </span>
                              </div>
                            </div>
                            <CardContent className="p-6">
                              <div className="flex items-center text-sm text-muted-foreground mb-3">
                                <Calendar className="w-4 h-4 mr-2" />
                                {news.date}
                              </div>
                              <h3 className="font-serif text-xl font-semibold mb-3 group-hover:text-primary transition-smooth">
                                {news.title}
                              </h3>
                              <p className="text-muted-foreground mb-4 line-clamp-2">
                                {news.excerpt}
                              </p>
                              <div className="flex items-center text-primary font-medium">
                                Baca Selengkapnya
                                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-smooth" />
                              </div>
                            </CardContent>
                          </Card>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <div className="mb-4">
                              <span className="px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full">
                                {news.category}
                              </span>
                            </div>
                            <DialogTitle className="font-serif text-3xl mb-4">
                              {news.title}
                            </DialogTitle>
                            <div className="flex items-center text-sm text-muted-foreground mb-4">
                              <Calendar className="w-4 h-4 mr-2" />
                              {news.date}
                            </div>
                          </DialogHeader>
                          <img
                            src={news.image}
                            alt={news.title}
                            className="w-full h-80 object-cover rounded-lg mb-6"
                          />
                          <div className="prose prose-lg max-w-none">
                            <p className="whitespace-pre-line text-muted-foreground leading-relaxed">
                              {news.content}
                            </p>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-0" />
                <CarouselNext className="right-0" />
              </Carousel>
            </TabsContent>

            <TabsContent value="prestasi">
              <Carousel className="w-full">
                <CarouselContent>
                  {prestasiNews.map((news) => (
                    <CarouselItem key={news.id} className="md:basis-1/2 lg:basis-1/3">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Card className="overflow-hidden shadow-soft hover:shadow-hover transition-smooth cursor-pointer group h-full">
                            <div className="relative overflow-hidden">
                              <img
                                src={news.image}
                                alt={news.title}
                                className="w-full h-56 object-cover group-hover:scale-110 transition-smooth"
                              />
                              <div className="absolute top-4 left-4">
                                <span className="px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full">
                                  {news.category}
                                </span>
                              </div>
                            </div>
                            <CardContent className="p-6">
                              <div className="flex items-center text-sm text-muted-foreground mb-3">
                                <Calendar className="w-4 h-4 mr-2" />
                                {news.date}
                              </div>
                              <h3 className="font-serif text-xl font-semibold mb-3 group-hover:text-primary transition-smooth">
                                {news.title}
                              </h3>
                              <p className="text-muted-foreground mb-4 line-clamp-2">
                                {news.excerpt}
                              </p>
                              <div className="flex items-center text-primary font-medium">
                                Baca Selengkapnya
                                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-smooth" />
                              </div>
                            </CardContent>
                          </Card>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <div className="mb-4">
                              <span className="px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full">
                                {news.category}
                              </span>
                            </div>
                            <DialogTitle className="font-serif text-3xl mb-4">
                              {news.title}
                            </DialogTitle>
                            <div className="flex items-center text-sm text-muted-foreground mb-4">
                              <Calendar className="w-4 h-4 mr-2" />
                              {news.date}
                            </div>
                          </DialogHeader>
                          <img
                            src={news.image}
                            alt={news.title}
                            className="w-full h-80 object-cover rounded-lg mb-6"
                          />
                          <div className="prose prose-lg max-w-none">
                            <p className="whitespace-pre-line text-muted-foreground leading-relaxed">
                              {news.content}
                            </p>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-0" />
                <CarouselNext className="right-0" />
              </Carousel>
            </TabsContent>

            <TabsContent value="kegiatan">
              <Carousel className="w-full">
                <CarouselContent>
                  {kegiatanNews.map((news) => (
                    <CarouselItem key={news.id} className="md:basis-1/2 lg:basis-1/3">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Card className="overflow-hidden shadow-soft hover:shadow-hover transition-smooth cursor-pointer group h-full">
                            <div className="relative overflow-hidden">
                              <img
                                src={news.image}
                                alt={news.title}
                                className="w-full h-56 object-cover group-hover:scale-110 transition-smooth"
                              />
                              <div className="absolute top-4 left-4">
                                <span className="px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full">
                                  {news.category}
                                </span>
                              </div>
                            </div>
                            <CardContent className="p-6">
                              <div className="flex items-center text-sm text-muted-foreground mb-3">
                                <Calendar className="w-4 h-4 mr-2" />
                                {news.date}
                              </div>
                              <h3 className="font-serif text-xl font-semibold mb-3 group-hover:text-primary transition-smooth">
                                {news.title}
                              </h3>
                              <p className="text-muted-foreground mb-4 line-clamp-2">
                                {news.excerpt}
                              </p>
                              <div className="flex items-center text-primary font-medium">
                                Baca Selengkapnya
                                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-smooth" />
                              </div>
                            </CardContent>
                          </Card>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <div className="mb-4">
                              <span className="px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full">
                                {news.category}
                              </span>
                            </div>
                            <DialogTitle className="font-serif text-3xl mb-4">
                              {news.title}
                            </DialogTitle>
                            <div className="flex items-center text-sm text-muted-foreground mb-4">
                              <Calendar className="w-4 h-4 mr-2" />
                              {news.date}
                            </div>
                          </DialogHeader>
                          <img
                            src={news.image}
                            alt={news.title}
                            className="w-full h-80 object-cover rounded-lg mb-6"
                          />
                          <div className="prose prose-lg max-w-none">
                            <p className="whitespace-pre-line text-muted-foreground leading-relaxed">
                              {news.content}
                            </p>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-0" />
                <CarouselNext className="right-0" />
              </Carousel>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Berita;