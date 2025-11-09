import { Trophy, Award, Medal, Star } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
const heroImage = "https://raw.githubusercontent.com/UsepRevandi1/images/refs/heads/main/images/hero-school.jpg";

const Prestasi = () => {
  const achievements = [
    {
      year: "2024",
      items: [
        {
          icon: Trophy,
          title: "Juara 1 LKS Nasional",
          category: "Teknik Komputer dan Jaringan",
          level: "Nasional",
          student: "Ahmad Fauzi - XII TKJ",
          color: "bg-yellow-500/10 text-yellow-600",
        },
        {
          icon: Medal,
          title: "Juara 2 Hackathon Pelajar",
          category: "Rekayasa Perangkat Lunak",
          level: "Nasional",
          student: "Tim RPL (5 siswa)",
          color: "bg-gray-400/10 text-gray-600",
        },
        {
          icon: Award,
          title: "Juara 1 LKBB Tingkat Kabupaten",
          category: "Paskibra",
          level: "Kabupaten",
          student: "Tim Paskibra SMK Al-Falah",
          color: "bg-yellow-500/10 text-yellow-600",
        },
        {
          icon: Star,
          title: "Best Innovation Award",
          category: "Coding Competition",
          level: "Provinsi",
          student: "Budi Santoso - XI RPL",
          color: "bg-blue-500/10 text-blue-600",
        },
      ],
    },
    {
      year: "2023",
      items: [
        {
          icon: Trophy,
          title: "Juara 1 Lomba Film Pendek",
          category: "Fotografi & Videografi",
          level: "Provinsi",
          student: "Siti Nurhaliza - XII MM",
          color: "bg-yellow-500/10 text-yellow-600",
        },
        {
          icon: Medal,
          title: "Juara 2 English Debate",
          category: "English Club",
          level: "Nasional",
          student: "Dewi Lestari - XII",
          color: "bg-gray-400/10 text-gray-600",
        },
        {
          icon: Award,
          title: "Best Performance LKBB",
          category: "Paskibra",
          level: "Provinsi",
          student: "Tim Paskibra SMK Al-Falah",
          color: "bg-yellow-500/10 text-yellow-600",
        },
        {
          icon: Trophy,
          title: "Juara 1 Liga Futsal Pelajar",
          category: "Olahraga",
          level: "Kabupaten",
          student: "Tim Futsal SMK Al-Falah",
          color: "bg-yellow-500/10 text-yellow-600",
        },
        {
          icon: Star,
          title: "Best Vocalist Competition",
          category: "Musik",
          level: "Kabupaten",
          student: "Rizki Andika - XI",
          color: "bg-blue-500/10 text-blue-600",
        },
      ],
    },
    {
      year: "2022",
      items: [
        {
          icon: Trophy,
          title: "Juara 1 Lomba Mural",
          category: "Seni Rupa",
          level: "Provinsi",
          student: "Tim Seni Rupa",
          color: "bg-yellow-500/10 text-yellow-600",
        },
        {
          icon: Medal,
          title: "Juara 2 Lomba Kompetensi Siswa",
          category: "Teknik Instalasi Listrik",
          level: "Nasional",
          student: "Andi Wijaya - XII TITL",
          color: "bg-gray-400/10 text-gray-600",
        },
        {
          icon: Award,
          title: "Juara 1 PMR Competition",
          category: "Palang Merah Remaja",
          level: "Kabupaten",
          student: "Tim PMR SMK Al-Falah",
          color: "bg-yellow-500/10 text-yellow-600",
        },
        {
          icon: Trophy,
          title: "Juara 3 Turnamen Antar SMK",
          category: "Futsal",
          level: "Provinsi",
          student: "Tim Futsal SMK Al-Falah",
          color: "bg-orange-500/10 text-orange-600",
        },
      ],
    },
  ];

  const stats = [
    { icon: Trophy, number: "50+", label: "Total Prestasi", color: "text-yellow-600" },
    { icon: Award, number: "25+", label: "Juara 1", color: "text-blue-600" },
    { icon: Medal, number: "15+", label: "Tingkat Nasional", color: "text-purple-600" },
    { icon: Star, number: "100%", label: "Dedikasi", color: "text-green-600" },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Header */}
      <section className="relative py-32 overflow-hidden mt-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroImage})`,
            filter: "brightness(0.4)",
          }}
        />
        <div className="absolute inset-0 gradient-hero opacity-60" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
            Prestasi Sekolah
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Kebanggaan kami atas pencapaian siswa-siswi berprestasi
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card
                  key={index}
                  className="shadow-soft hover:shadow-hover transition-smooth text-center animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <Icon className={`w-10 h-10 mx-auto mb-4 ${stat.color}`} />
                    <div className="font-serif text-4xl font-bold text-foreground mb-2">
                      {stat.number}
                    </div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            {achievements.map((yearGroup, yearIndex) => (
              <div key={yearGroup.year} className="mb-16 last:mb-0">
                <div className="flex items-center mb-8">
                  <div className="font-serif text-5xl font-bold text-primary mr-6">
                    {yearGroup.year}
                  </div>
                  <div className="flex-1 h-1 bg-border rounded"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {yearGroup.items.map((achievement, index) => {
                    const Icon = achievement.icon;
                    return (
                      <Card
                        key={index}
                        className="shadow-soft hover:shadow-hover transition-smooth animate-scale-in"
                        style={{ animationDelay: `${(yearIndex * 0.2) + (index * 0.1)}s` }}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className={`flex-shrink-0 w-14 h-14 rounded-xl ${achievement.color} flex items-center justify-center`}>
                              <Icon className="w-7 h-7" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                                {achievement.title}
                              </h3>
                              <div className="space-y-1 text-sm">
                                <p className="text-muted-foreground">
                                  <span className="font-semibold">Kategori:</span> {achievement.category}
                                </p>
                                <p className="text-muted-foreground">
                                  <span className="font-semibold">Tingkat:</span> {achievement.level}
                                </p>
                                <p className="text-muted-foreground">
                                  <span className="font-semibold">Siswa:</span> {achievement.student}
                                </p>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Motivation Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <Card className="shadow-hover max-w-4xl mx-auto">
            <CardContent className="p-12 text-center">
              <Trophy className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
                Raih Prestasimu!
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Setiap siswa memiliki potensi untuk berprestasi. Bergabunglah dengan SMK Al-Falah dan wujudkan impianmu bersama kami.
              </p>
              <div className="text-center">
                <a
                  href="/pendaftaran"
                  className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-smooth"
                >
                  Daftar Sekarang
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Prestasi;
