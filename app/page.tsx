"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  Users,
  Award,
  Briefcase,
  Code,
  Network,
  TrendingUp,
  Building,
  Calculator,
  Hotel,
  Palette,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Globe,
  Calendar,
  ArrowRight,
  Quote,
  GraduationCap,
  CheckCircle2,
  Building2,
  ExternalLink,
  ChevronDown,
  UserCheck,
  Compass,
  Sparkles,
  Cpu,
  Menu,
  X,
  Facebook,
  Instagram,
  Youtube,
  Send,
  MessageCircle,
  Clock,
} from "lucide-react";

// Define Interface for Majors/Jurusan
interface MajorDetails {
  id: string;
  name: string;
  code: string;
  tagline: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  subjects: string[];
  careers: string[];
  partners: string[];
  image: string;
}

// Data Majors
const MAJORS: MajorDetails[] = [
  {
    id: "rpl",
    name: "Rekayasa Perangkat Lunak",
    code: "RPL",
    tagline: "Membangun Masa Depan lewat Baris Kode",
    description:
      "Konsentrasi keahlian yang fokus pada kompetensi pemrograman, pengembangan aplikasi mobile, website, kecerdasan buatan, dan database engineering menggunakan standar industri modern.",
    icon: Code,
    color: "from-blue-600 to-indigo-800",
    subjects: [
      "Web Development (HTML, CSS, JS, React)",
      "Mobile App Programming",
      "Database System (MySQL, PostgreSQL)",
      "Software Architecture",
      "Object Oriented Programming",
    ],
    careers: [
      "Frontend Developer",
      "Backend Engineer",
      "Fullstack Web Developer",
      "Mobile App Developer",
      "IT Consultant",
    ],
    partners: [
      "PT. HUMMATECH",
      "Dicoding Indonesia",
      "Google Cloud",
      "Microsoft",
    ],
    image: "https://picsum.photos/seed/rpl-major/600/400",
  },
  {
    id: "tkj",
    name: "Teknik Komputer dan Jaringan",
    code: "TKJ",
    tagline: "Arsitek Jaringan dan Keamanan Digital",
    description:
      "Kompetensi keahlian yang membekali siswa dengan kemampuan instalasi jaringan, administrasi server cloud, manajemen perangkat Cisco/MikroTik, dan dasar-dasar cybersecurity.",
    icon: Network,
    color: "from-sky-600 to-blue-800",
    subjects: [
      "Computer Hardware & OS",
      "Routing & Switching (MikroTik/Cisco)",
      "Network Security Systems",
      "Cloud Computing & Server Administration",
      "Fiber Optic Installation",
    ],
    careers: [
      "Network Engineer",
      "System Administrator",
      "Network Security Specialist",
      "IT Support Specialist",
      "Cloud Support Associate",
    ],
    partners: [
      "PT. Telkom Indonesia",
      "MikroTik Academy",
      "Cisco Networking Academy",
      "Biznet",
    ],
    image: "https://picsum.photos/seed/tkj-major/600/400",
  },
  {
    id: "bd",
    name: "Bisnis Digital",
    code: "BD",
    tagline: "Inovator E-Commerce dan Digital Marketing",
    description:
      "Kombinasi keahlian bisnis strategis dan pemasaran digital. Siswa mempelajari e-commerce, copywriting, social media management, SEO, dan analisis data pasar.",
    icon: TrendingUp,
    color: "from-emerald-600 to-teal-800",
    subjects: [
      "Digital Marketing & Social Media Strategy",
      "Search Engine Optimization (SEO)",
      "E-Commerce Management",
      "Business Analytics & Sales Funnel",
      "Graphic Design for Marketing",
    ],
    careers: [
      "Social Media Specialist",
      "Digital Marketer",
      "E-Commerce Admin",
      "SEO Specialist",
      "Digital Entrepreneur",
    ],
    partners: ["Shopee Indonesia", "Tokopedia", "Kemenparekraf", "Niagahoster"],
    image: "https://picsum.photos/seed/bd-major/600/400",
  },
  {
    id: "mp",
    name: "Manajemen Perkantoran",
    code: "MP",
    tagline: "Administrasi Profesional Berbasis Cloud",
    description:
      "Menyiapkan tenaga administrasi handal dengan penguasaan alat kolaborasi digital, pengelolaan arsip awan, public relations, dan etika komunikasi bisnis internasional.",
    icon: Building,
    color: "from-purple-600 to-pink-800",
    subjects: [
      "Digital Office Administration",
      "Document Control & Archiving",
      "Business Correspondence",
      "Public Relations & Communication",
      "Word Processing & Spreadsheet Expert",
    ],
    careers: [
      "Executive Administrative Assistant",
      "Office Administrator",
      "Document Controller",
      "Public Relations Officer",
      "Customer Service Representative",
    ],
    partners: [
      "PT. POS Indonesia",
      "BUMN Group",
      "Aparatur Pemerintah Kabupaten",
      "Kementerian Pendidikan",
    ],
    image: "https://picsum.photos/seed/mp-major/600/400",
  },
  {
    id: "ak",
    name: "Akuntansi",
    code: "AK",
    tagline: "Akurasi Finansial dan Tata Kelola Sehat",
    description:
      "Pembelajaran akuntansi komprehensif, mulai dari pencatatan manual hingga penggunaan software akuntansi modern standar korporasi serta regulasi perpajakan.",
    icon: Calculator,
    color: "from-amber-600 to-orange-800",
    subjects: [
      "Financial Accounting",
      "Corporate Taxation",
      "Auditing Basics",
      "MYOB & Accurate Accounting Software",
      "Spreadsheet Financial Analysis",
    ],
    careers: [
      "Finance Staff",
      "Junior Auditor",
      "Tax Administrator",
      "Account Payable/Receivable Clerk",
      "Bank Teller",
    ],
    partners: [
      "Bank Mandiri",
      "KAP (Kantor Akuntan Publik) Banyuwangi",
      "Bank Jatim",
      "Koperasi Syariah",
    ],
    image: "https://picsum.photos/seed/ak-major/600/400",
  },
  {
    id: "ph",
    name: "Perhotelan",
    code: "PH",
    tagline: "Keramahtamahan Berstandar Internasional",
    description:
      "Melatih kompetensi front office, housekeeping, culinary service, dan manajemen event dengan fasilitas lab hotel mini standar bintang lima.",
    icon: Hotel,
    color: "from-rose-600 to-red-800",
    subjects: [
      "Front Office Procedures",
      "Housekeeping & Laundry Operations",
      "Food & Beverage Service",
      "Hospitality English & Etiquette",
      "Event Management",
    ],
    careers: [
      "Front Desk Agent",
      "Hotel Receptionist",
      "Guest Service Officer",
      "Event Organizer Specialist",
      "Cruise Ship Crew Member",
    ],
    partners: [
      "Hotel Horison Genteng",
      "Luminor Hotels",
      "Aston Banyuwangi Hotel",
      "Ketapang Indah Resort",
    ],
    image: "https://picsum.photos/seed/ph-major/600/400",
  },
  {
    id: "dkv",
    name: "Desain Komunikasi Visual",
    code: "DKV",
    tagline: "Komunikasi Visual Estetis dan Kreatif",
    description:
      "Mengembangkan bakat kreatif siswa dalam memproduksi media visual meliputi fotografi, videografi, motion graphic, ilustrasi digital, dan penataan branding produk.",
    icon: Palette,
    color: "from-violet-600 to-fuchsia-800",
    subjects: [
      "Graphic Design Principles",
      "Professional Photography & Videography",
      "Digital Illustration",
      "UI/UX Design Basics",
      "Video Editing & Motion Graphics",
    ],
    careers: [
      "Graphic Designer",
      "Photographer",
      "Videographer",
      "Creative Director",
      "UI/UX Designer",
    ],
    partners: [
      "PT. HUMMATECH (DKV Team)",
      "Advertising Agency",
      "JTV",
      "Local Creative Studios",
    ],
    image: "https://picsum.photos/seed/dkv-major/600/400",
  },
];

// Facilities Data
const FACILITIES = [
  {
    id: 1,
    title: "Laboratorium Komputer Modern",
    description:
      "Fasilitas komputer spesifikasi tinggi dengan dual monitor untuk menunjang coding, desain DKV, dan administrasi perkantoran digital secara lancar.",
    icon: Cpu,
  },
  {
    id: 2,
    title: "Bursa Kerja Khusus (BKK)",
    description:
      "Divisi khusus penyaluran kerja yang aktif bekerja sama dengan puluhan perusahaan regional dan nasional untuk menyerap lulusan secara cepat.",
    icon: Briefcase,
  },
  {
    id: 3,
    title: "Lingkungan Islami & Religius",
    description:
      "Pembiasaan ibadah harian sholat berjamaah, mentoring keagamaan, serta kajian rutin berwawasan karakter dan akhlak mulia.",
    icon: GraduationCap,
  },
  {
    id: 4,
    title: "Bengkel Praktik Berstandar Industri",
    description:
      "Area praktik kerja otomotif dan teknik dengan fasilitas mekanis modern sesuai kriteria bengkel agen tunggal pemegang merek.",
    icon: Building2,
  },
  {
    id: 5,
    title: "Studio Kreatif DKV & Multimedia",
    description:
      "Ruang produksi audio-visual lengkap dengan green screen, kamera cinema profesional, penataan cahaya, dan peralatan rekaman suara jernih.",
    icon: Palette,
  },
  {
    id: 6,
    title: "Smart Classroom Interaktif",
    description:
      "Ruang kelas ber-AC yang dilengkapi dengan interactive projector, jaringan internet ultra cepat, dan papan tulis pintar guna kenyamanan belajar.",
    icon: BookOpen,
  },
];

// Industrial Partner Logos info
const PARTNERS = [
  { name: "PT. HUMMATECH", highlight: true, logoText: "HUMMATECH" },
  { name: "PT. Telkom Indonesia", highlight: false, logoText: "Telkom" },
  { name: "MikroTik Academy", highlight: false, logoText: "MikroTik" },
  { name: "Hotel Horison", highlight: false, logoText: "Horison" },
  { name: "Bank Mandiri", highlight: false, logoText: "Mandiri" },
  { name: "Aston Hotels", highlight: false, logoText: "Aston" },
  { name: "Cisco Systems", highlight: false, logoText: "Cisco" },
];

// News Data
const NEWS = [
  {
    id: 1,
    category: "Akademik",
    date: "3 Juli 2026",
    title:
      "Kunjungan Industri Jurusan RPL & TKJ ke PT Hummatech Malang Guna Penyelarasan Kurikulum",
    excerpt:
      "Siswa-siswi mempelajari langsung alur produksi software, kultur kerja developer, dan kebutuhan teknologi terkini di dunia startup digital.",
    image: "https://picsum.photos/seed/smk-news1/600/400",
  },
  {
    id: 2,
    category: "Prestasi",
    date: "28 Juni 2026",
    title:
      "Siswa SMKS Muhammadiyah 1 Genteng Sabet Juara LKS Bidang Web Technologies",
    excerpt:
      "Keberhasilan gemilang ini membuktikan kualitas program vokasi digital sekolah kami mampu bersaing ketat di tingkat provinsi.",
    image: "https://picsum.photos/seed/smk-news2/600/400",
  },
  {
    id: 3,
    category: "Pendaftaran",
    date: "20 Juni 2026",
    title: "Penerimaan Peserta Didik Baru (PPDB) Gelombang Utama Resmi Dibuka",
    excerpt:
      "Dapatkan beasiswa prestasi dan potongan khusus bagi siswa dengan hafalan Al-Quran atau nilai akademik unggul. Kuota terbatas.",
    image: "https://picsum.photos/seed/smk-news3/600/400",
  },
];

export default function LandingPage() {
  const [activeMajor, setActiveMajor] = useState<string>("rpl");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [ppdbModalOpen, setPpdbModalOpen] = useState<boolean>(false);
  
  const trackRef = useRef<HTMLDivElement>(null);
  const doubled = [...PARTNERS, ...PARTNERS].map((p) => ({
    ...p,
    featured: p.highlight,
  }));

  // Custom Interest Quiz State (Kuis Minat Jurusan)
  const [quizStep, setQuizStep] = useState<number>(0); // 0: start, 1-3: questions, 4: result
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);
  const [quizResult, setQuizResult] = useState<MajorDetails | null>(null);

  // PPDB Form State
  const [ppdbFormData, setPpdbFormData] = useState({
    nama: "",
    asalSekolah: "",
    email: "",
    whatsapp: "",
    pilihanJurusan: "rpl",
  });
  const [ppdbSuccess, setPpdbSuccess] = useState<boolean>(false);

  const selectedMajorObj =
    MAJORS.find((m) => m.id === activeMajor) || MAJORS[0];

  // Handler for interest test questions
  const handleQuizAnswer = (answer: string) => {
    const newAnswers = [...quizAnswers, answer];
    setQuizAnswers(newAnswers);

    if (quizStep < 3) {
      setQuizStep(quizStep + 1);
    } else {
      // Calculate result based on options chosen
      // Q1: IT/Desain (rpl/tkj/dkv), Bisnis/Manajemen (bd/mp/ak), Hospitality (ph)
      // We map combinations to the most matching major
      const choice = newAnswers[0];
      let recommendedMajor = MAJORS[0]; // Default RPL

      if (choice === "it") {
        if (newAnswers[1] === "code")
          recommendedMajor = MAJORS.find((m) => m.id === "rpl")!;
        else if (newAnswers[1] === "network")
          recommendedMajor = MAJORS.find((m) => m.id === "tkj")!;
        else recommendedMajor = MAJORS.find((m) => m.id === "dkv")!;
      } else if (choice === "bisnis") {
        if (newAnswers[1] === "marketing")
          recommendedMajor = MAJORS.find((m) => m.id === "bd")!;
        else if (newAnswers[1] === "admin")
          recommendedMajor = MAJORS.find((m) => m.id === "mp")!;
        else recommendedMajor = MAJORS.find((m) => m.id === "ak")!;
      } else {
        recommendedMajor = MAJORS.find((m) => m.id === "ph")!;
      }

      setQuizResult(recommendedMajor);
      setQuizStep(4);
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizAnswers([]);
    setQuizResult(null);
  };

  const handlePpdbSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API registration call
    setPpdbSuccess(true);
    setTimeout(() => {
      setPpdbFormData({
        nama: "",
        asalSekolah: "",
        email: "",
        whatsapp: "",
        pilihanJurusan: "rpl",
      });
      setPpdbSuccess(false);
      setPpdbModalOpen(false);
    }, 3000);
  };

  return (
    <div
      id="school-landing"
      className="min-h-screen flex flex-col selection:bg-amber-400 selection:text-slate-900 overflow-x-hidden font-sans"
    >
      {/* HEADER / NAVBAR */}
      <header
        id="main-nav"
        className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 transition-all"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            {/* Styled Sun Crest of Muhammadiyah */}
            <Image
              src="/Logo.png"
              alt="Muhammadiyah Logo"
              width={50}
              height={50}
              className="object-contain"
            />
            <div>
              <h1 className="font-heading font-extrabold text-lg text-blue-900 tracking-tight leading-none uppercase">
                SMKS MUHAMMADIYAH 1
              </h1>
              <p className="text-xs text-amber-500 font-semibold tracking-widest uppercase mt-1">
                Genteng - Banyuwangi
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav
            id="desktop-links"
            className="hidden lg:flex items-center gap-8 font-medium text-slate-600"
          >
            <a
              href="#hero-section"
              className="hover:text-blue-900 transition-colors"
            >
              Beranda
            </a>
            <a
              href="#sambutan-kepala"
              className="hover:text-blue-900 transition-colors"
            >
              Tentang Kami
            </a>
            <a
              href="#keunggulan"
              className="hover:text-blue-900 transition-colors"
            >
              Fasilitas
            </a>
            <a
              href="#konsentrasi-keahlian"
              className="hover:text-blue-900 transition-colors"
            >
              Keahlian
            </a>
            <a
              href="#mitra-industri"
              className="hover:text-blue-900 transition-colors"
            >
              Kemitraan
            </a>
            <a href="#berita" className="hover:text-blue-900 transition-colors">
              Berita
            </a>
          </nav>

          {/* Call To Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              id="cta-ppdb-nav"
              onClick={() => setPpdbModalOpen(true)}
              className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold text-sm transition-all hover:shadow-lg hover:shadow-amber-500/20 active:scale-95"
            >
              PPDB Online
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            id="mobile-nav-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-blue-900 hover:bg-slate-50 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4 max-w-7xl mx-auto">
                <a
                  href="#hero-section"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-blue-900 font-medium"
                >
                  Beranda
                </a>
                <a
                  href="#sambutan-kepala"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-blue-900 font-medium"
                >
                  Tentang Kami
                </a>
                <a
                  href="#keunggulan"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-blue-900 font-medium"
                >
                  Fasilitas
                </a>
                <a
                  href="#konsentrasi-keahlian"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-blue-900 font-medium"
                >
                  Keahlian
                </a>
                <a
                  href="#mitra-industri"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-blue-900 font-medium"
                >
                  Kemitraan
                </a>
                <a
                  href="#berita"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-blue-900 font-medium"
                >
                  Berita
                </a>
                <div className="pt-2">
                  <button
                    id="cta-ppdb-mobile"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setPpdbModalOpen(true);
                    }}
                    className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold transition-all text-center"
                  >
                    PPDB / Daftar Sekarang
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section
        id="hero-section"
        className="relative bg-gradient-to-b from-blue-50/50 via-white to-white pt-10 pb-24 overflow-hidden"
      >
        {/* Abstract Background Curves */}
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-blue-900/5 rounded-full blur-3xl -z-10 transform translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-amber-500/5 rounded-full blur-3xl -z-10 transform -translate-x-1/4 translate-y-1/4" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header & Subtitle */}
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-900 font-semibold text-xs tracking-wide uppercase">
              <Sparkles className="w-4 h-4 text-amber-500" />
              SMK Rujukan Nasional Berbasis Digital
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-tight">
              Sekolah Vokasi Islami, Berkemajuan & Berwawasan Digital
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Mendidik generasi cerdas digital dengan dasar akhlak mulia dan
              kompetensi vokasi unggul siap kerja global.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                id="hero-primary-cta"
                onClick={() => setPpdbModalOpen(true)}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-900 text-white font-bold text-base shadow-lg shadow-blue-900/20 hover:bg-blue-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Daftar PPDB Online
              </button>
              <a
                href="#konsentrasi-keahlian"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white text-slate-700 hover:text-blue-950 font-bold text-base border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow transition-all flex items-center justify-center gap-2"
              >
                Eksplor Jurusan <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* MAIN HERO IMAGE & OVERLAPPING GRAPHIC */}
          <div className="relative mt-16 max-w-5xl mx-auto">
            {/* Background Arch/Curve behind student cutout */}
            <div className="absolute inset-x-0 bottom-0 top-12 bg-gradient-to-t from-blue-900 to-blue-800 rounded-3xl -z-10 shadow-2xl shadow-blue-900/30 overflow-hidden">
              {/* Islamic Pattern Overlay */}
              <div className="absolute inset-0 opacity-10 mix-blend-overlay">
                <svg
                  width="100%"
                  height="100%"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern
                      id="grid"
                      width="40"
                      height="40"
                      patternUnits="userSpaceOnUse"
                    >
                      <rect width="40" height="40" fill="none" />
                      <path
                        d="M 40 0 L 0 0 0 40"
                        fill="none"
                        stroke="white"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>
              <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-blue-950/80 to-transparent" />
            </div>

            {/* School Activity / Students High-Fidelity Placeholder Illustration */}
            <div className="relative pt-8 px-6 sm:px-12 flex justify-center items-end min-h-[300px] sm:min-h-[420px]">
              {/* Interactive Virtual Avatar Stage showing modern vocational students */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl w-full text-white/95 pb-16 z-10 relative">
                {/* Student Avatar 1 */}
                <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:bg-white/15 transition-all">
                  <div className="w-16 h-16 rounded-full bg-amber-400 border-2 border-white flex items-center justify-center text-slate-900 text-xl font-black mb-3">
                    🎓
                  </div>
                  <h3 className="font-heading font-bold text-sm">
                    Ahmad Fathan
                  </h3>
                  <p className="text-xs text-amber-300 font-semibold mt-1">
                    Lulusan RPL - PT. Hummatech
                  </p>
                </div>

                {/* Student Avatar 2 */}
                <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:bg-white/15 transition-all">
                  <div className="w-16 h-16 rounded-full bg-sky-400 border-2 border-white flex items-center justify-center text-slate-900 text-xl font-black mb-3">
                    💻
                  </div>
                  <h3 className="font-heading font-bold text-sm">Siti Rahma</h3>
                  <p className="text-xs text-sky-200 font-semibold mt-1">
                    Siswa Aktif DKV - Kreator Video
                  </p>
                </div>

                {/* Student Avatar 3 - Hidden on Mobile */}
                <div className="hidden md:flex flex-col items-center text-center p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:bg-white/15 transition-all col-span-2 md:col-span-1">
                  <div className="w-16 h-16 rounded-full bg-emerald-400 border-2 border-white flex items-center justify-center text-slate-900 text-xl font-black mb-3">
                    ⚙️
                  </div>
                  <h3 className="font-heading font-bold text-sm">
                    Bagas Saputra
                  </h3>
                  <p className="text-xs text-emerald-300 font-semibold mt-1">
                    Siswa Aktif TKJ - Cisco Certified
                  </p>
                </div>
              </div>

              {/* Decorative High contrast tags */}
              <div className="absolute top-16 left-6 sm:left-12 bg-amber-400 text-slate-900 px-4 py-2 rounded-2xl font-bold text-xs sm:text-sm shadow-lg flex items-center gap-2 transform -rotate-2 hover:rotate-0 transition-transform">
                <CheckCircle2 className="w-4 h-4 text-slate-900" /> Vokasi
                Unggulan Kemendikbud
              </div>
              <div className="absolute top-24 right-6 sm:right-12 bg-white/95 text-blue-900 px-4 py-2 rounded-2xl font-bold text-xs sm:text-sm shadow-lg flex items-center gap-2 transform rotate-2 hover:rotate-0 transition-transform">
                <Award className="w-4 h-4 text-amber-500" /> Akreditasi A
                (Unggul)
              </div>
            </div>

            {/* FLOATING COMPONENT - OVERLAPPING STATISTICS BAR */}
            <div
              id="stat-bar"
              className="absolute bottom-0 inset-x-0 transform translate-y-1/2 px-4 sm:px-12"
            >
              <div className="bg-blue-900 border-2 border-blue-800 rounded-2xl shadow-xl shadow-blue-950/20 py-6 sm:py-8 px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-blue-800/60">
                {/* Stat item 1 */}
                <div className="pt-4 md:pt-0">
                  <div className="text-3xl sm:text-4xl font-heading font-extrabold text-amber-400">
                    7
                  </div>
                  <div className="text-xs sm:text-sm text-blue-100 font-medium mt-1">
                    Konsentrasi Keahlian
                  </div>
                </div>

                {/* Stat item 2 */}
                <div className="pt-4 md:pt-0">
                  <div className="text-3xl sm:text-4xl font-heading font-extrabold text-amber-400">
                    50+
                  </div>
                  <div className="text-xs sm:text-sm text-blue-100 font-medium mt-1">
                    Mitra DUDIKA Aktif
                  </div>
                </div>

                {/* Stat item 3 */}
                <div className="pt-4 md:pt-0">
                  <div className="text-3xl sm:text-4xl font-heading font-extrabold text-amber-400">
                    1.500+
                  </div>
                  <div className="text-xs sm:text-sm text-blue-100 font-medium mt-1">
                    Siswa Berprestasi
                  </div>
                </div>

                {/* Stat item 4 */}
                <div className="pt-4 md:pt-0">
                  <div className="text-3xl sm:text-4xl font-heading font-extrabold text-amber-400">
                    94%
                  </div>
                  <div className="text-xs sm:text-sm text-blue-100 font-medium mt-1">
                    Tingkat Serapan Kerja
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SAMBUTAN KEPALA SEKOLAH */}
      <section id="sambutan-kepala" className="pt-32 pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left side: Masked Photo with accents */}
            <div className="lg:col-span-5 flex justify-center relative">
              {/* Dynamic Frame Ornaments */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-blue-900 rounded-tl-3xl -z-10" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-amber-500 rounded-br-3xl -z-10" />

              <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
                <Image
                  src="/Wahid.png"
                  alt="Foto Kepala Sekolah SMKS Muhammadiyah 1 Genteng"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                  unoptimized
                />

                {/* Name Label */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-blue-950 via-blue-900/90 to-transparent p-6 text-white text-center">
                  <h3 className="font-heading font-bold text-lg leading-tight">
                    Wahid Wahyudi, S.E, M.M
                  </h3>
                  <p className="text-xs text-amber-400 font-medium mt-1">
                    Kepala Sekolah SMKS Muhammadiyah 1 Genteng
                  </p>
                </div>
              </div>

              {/* Decorative Circle Accent */}
              <div className="absolute -bottom-6 -left-6 w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center text-slate-800 font-bold shadow-md">
                ⭐
              </div>
            </div>

            {/* Right side: Sambutan details */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
                Mempersiapkan Generasi Unggul Siap Kerja dan Berakhlak Mulia
              </h2>

              <div className="text-slate-600 space-y-4 leading-relaxed">
                <p>Assalamu&apos;alaikum Warahmatullahi Wabarakatuh,</p>
                <p>
                  Selamat datang di portal resmi SMKS Muhammadiyah 1 Genteng.
                  Kami bangga mempersembahkan institusi pendidikan vokasi yang
                  tidak hanya mengedepankan aspek keahlian teknis (hard skills),
                  namun juga membina karakter berlandaskan keimanan serta
                  keislaman yang kuat.
                </p>
                <p>
                  Di era transformasi digital ini, kami menyelaraskan kurikulum
                  dengan dinamika industri modern (DUDIKA) guna melahirkan
                  lulusan yang adaptif, inovatif, dan berdaya saing global.
                  Bersama sinergi guru profesional dan infrastruktur memadai,
                  kami siap mendampingi putra-putri Anda menggapai karier impian
                  mereka.
                </p>
              </div>

              {/* Styled Quote */}
              <div className="p-6 bg-slate-50 border-l-4 border-amber-500 rounded-r-2xl relative">
                <Quote className="absolute right-4 top-4 w-12 h-12 text-slate-200/50 transform -scale-y-100 rotate-180" />
                <p className="font-heading font-semibold text-slate-900 italic leading-relaxed text-sm">
                  Komitmen kami bukan sekadar mendidik hingga lulus, melainkan
                  membimbing karakter mereka hingga siap berkontribusi nyata
                  bagi umat dan bangsa.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: KEUNGGULAN DAN FASILITAS */}
      <section
        id="keunggulan"
        className="py-24 bg-slate-50/70 border-y border-slate-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-start">
            {/* Header left stacked */}
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
                Fasilitas Premium untuk Menunjang Kompetensi Belajar Anda
              </h2>

              <p className="text-slate-600 leading-relaxed">
                Kami menyediakan sarana pembelajaran kelas satu standar
                profesional industri agar proses transfer keahlian berjalan
                optimal dan efisien.
              </p>

              <div className="pt-4">
                <button
                  onClick={() => setPpdbModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-900 text-white font-bold text-sm hover:bg-blue-800 transition-all shadow-md shadow-blue-900/10 hover:shadow-lg hover:shadow-blue-900/20 active:scale-95"
                >
                  Daftar PPDB Sekarang <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Grid 3x2 on the right */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {FACILITIES.map((fac) => {
                  const IconComp = fac.icon;
                  // Bento Grid Background Diversity
                  let cardStyle =
                    "bg-white p-6 rounded-2xl border border-slate-100 hover:border-blue-900/10 shadow-sm hover:shadow-md transition-all group";
                  let iconBgStyle =
                    "w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center mb-4 transition-colors group-hover:bg-blue-900 group-hover:text-amber-400";
                  let titleStyle =
                    "font-heading font-bold text-lg text-slate-900 group-hover:text-blue-900 transition-colors";
                  let descStyle = "text-slate-500 text-sm mt-2 leading-relaxed";

                  if (fac.id === 3) {
                    // Soft blue/navy theme for Islamic & religious
                    cardStyle =
                      "bg-gradient-to-br from-blue-900 to-blue-950 p-6 rounded-2xl border border-blue-950/20 text-white shadow-md hover:shadow-lg transition-all group";
                    iconBgStyle =
                      "w-12 h-12 rounded-xl bg-white/10 text-amber-400 flex items-center justify-center mb-4 transition-colors group-hover:bg-white/20";
                    titleStyle =
                      "font-heading font-bold text-lg text-white group-hover:text-amber-400 transition-colors";
                    descStyle = "text-blue-100 text-sm mt-2 leading-relaxed";
                  } else if (fac.id === 5) {
                    // Creative amber / yellow theme for DKV studio
                    cardStyle =
                      "bg-gradient-to-br from-amber-400 to-amber-500 p-6 rounded-2xl border border-amber-500/20 text-slate-900 shadow-md hover:shadow-lg transition-all group";
                    iconBgStyle =
                      "w-12 h-12 rounded-xl bg-white/20 text-slate-900 flex items-center justify-center mb-4 transition-colors group-hover:bg-white/30";
                    titleStyle =
                      "font-heading font-bold text-lg text-slate-900 transition-colors";
                    descStyle = "text-slate-800 text-sm mt-2 leading-relaxed";
                  }

                  return (
                    <div key={fac.id} className={cardStyle}>
                      <div className={iconBgStyle}>
                        <IconComp className="w-6 h-6" strokeWidth={1.75} />
                      </div>

                      <h3 className={titleStyle}>{fac.title}</h3>

                      <p className={descStyle}>{fac.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION KONSENTRASI KEAHLIAN (INTERACTIVE TABS) */}
      <section id="konsentrasi-keahlian" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              7 Konsentrasi Keahlian Pilihan Masa Depan
            </h2>

            <p className="text-slate-600">
              Temukan minat terbaikmu dan bentuk kompetensi andalan untuk meraih
              kesuksesan di dunia profesional.
            </p>
          </div>

          {/* Interactive Navigation Grid for Majors */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-10">
            {MAJORS.map((m) => {
              const TabIcon = m.icon;
              const isSelected = activeMajor === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setActiveMajor(m.id)}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all text-center group cursor-pointer ${isSelected
                    ? "bg-blue-900 border-blue-900 text-white shadow-lg shadow-blue-900/10"
                    : "bg-slate-50 border-slate-100 text-slate-600 hover:bg-white hover:border-blue-900/30"
                    }`}
                >
                  <TabIcon
                    className={`w-6 h-6 mb-2 ${isSelected ? "text-amber-400" : "text-slate-400 group-hover:text-blue-900"}`}
                  />
                  <span className="text-xs font-bold uppercase tracking-tight block">
                    {m.code}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Major Details Board Layout (Overlapping layout) */}
          <div className="bg-slate-50 rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left side detail texts */}
              <div className="lg:col-span-7 p-8 sm:p-12 space-y-6">
                <div
                  className={`inline-block px-3 py-1 rounded-md bg-blue-100 text-blue-900 font-bold text-xs uppercase`}
                >
                  Jurusan {selectedMajorObj.code}
                </div>

                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight leading-none">
                  {selectedMajorObj.name}
                </h3>

                <p className="text-amber-600 font-semibold text-base italic">
                  &quot;{selectedMajorObj.tagline}&quot;
                </p>

                <p className="text-slate-600 leading-relaxed text-sm">
                  {selectedMajorObj.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  {/* Materi Pembelajaran */}
                  <div className="space-y-3">
                    <h4 className="font-heading font-bold text-slate-900 text-sm flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-amber-500" /> Materi
                      Unggulan:
                    </h4>
                    <ul className="space-y-1.5">
                      {selectedMajorObj.subjects.map((sub, idx) => (
                        <li
                          key={idx}
                          className="text-xs text-slate-600 flex items-start gap-2"
                        >
                          <span className="text-amber-500 mt-0.5">•</span> {sub}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Prospek Karir */}
                  <div className="space-y-3">
                    <h4 className="font-heading font-bold text-slate-900 text-sm flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-blue-900" /> Prospek
                      Karier:
                    </h4>
                    <ul className="space-y-1.5">
                      {selectedMajorObj.careers.map((car, idx) => (
                        <li
                          key={idx}
                          className="text-xs text-slate-600 flex items-start gap-2"
                        >
                          <span className="text-blue-900 mt-0.5">•</span> {car}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Mitra DUDIKA */}
                <div className="pt-6 border-t border-slate-200">
                  <h4 className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-3">
                    Mitra Industri Utama Jurusan:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedMajorObj.partners.map((pt, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 shadow-sm"
                      >
                        {pt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right side background visual card with overlay gradient */}
              <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-auto">
                <Image
                  src={selectedMajorObj.image}
                  alt={`Representasi visual jurusan ${selectedMajorObj.name}`}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-blue-950/90 via-blue-900/60 to-transparent`}
                />

                {/* Highlight Label */}
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white">
                  <div className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">
                    Daftar PPDB
                  </div>
                  <h4 className="font-heading font-bold text-lg">
                    Pilih Jurusan {selectedMajorObj.code}
                  </h4>
                  <p className="text-xs text-slate-200 mt-1">
                    Kuota Terbatas untuk Gelombang Utama!
                  </p>
                  <button
                    onClick={() => {
                      setPpdbFormData((prev) => ({
                        ...prev,
                        pilihanJurusan: selectedMajorObj.id,
                      }));
                      setPpdbModalOpen(true);
                    }}
                    className="mt-4 px-4 py-2 bg-amber-400 hover:bg-amber-500 text-slate-900 rounded-xl font-bold text-xs transition-colors cursor-pointer"
                  >
                    Pilih & Daftar Sekarang
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* INTEREST MATCHMAKER WIDGET */}
          <div className="mt-16 bg-gradient-to-r from-blue-900 to-blue-950 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-lg shadow-blue-950/20">
            {/* Background elements */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="inline-block px-3 py-1 rounded-md bg-amber-400 text-slate-900 font-bold text-xs tracking-wider uppercase">
                  Kuis Cepat Jurusan
                </div>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl tracking-tight leading-none">
                  Masih Bingung Memilih Jurusan?
                </h3>
                <p className="text-slate-200 text-sm leading-relaxed">
                  Ikuti kuis pemetaan minat singkat kami untuk merekomendasikan
                  jurusan yang paling sesuai dengan hobi dan bakatmu!
                </p>
              </div>

              {/* Interactive Quiz Box */}
              <div className="lg:col-span-7 bg-white/5 border border-white/10 backdrop-blur-md p-6 sm:p-8 rounded-2xl">
                {quizStep === 0 && (
                  <div className="text-center py-6 space-y-4">
                    <Compass className="w-12 h-12 text-amber-400 mx-auto" />
                    <h4 className="font-heading font-bold text-lg">
                      Mulai Cari Tahu Jurusanmu
                    </h4>
                    <p className="text-xs text-slate-300">
                      Hanya membutuhkan waktu kurang dari satu menit.
                    </p>
                    <button
                      onClick={() => setQuizStep(1)}
                      className="px-6 py-2.5 bg-amber-400 text-slate-900 font-bold rounded-xl text-sm hover:bg-amber-500 transition-colors cursor-pointer"
                    >
                      Mulai Kuis Cek Minat
                    </button>
                  </div>
                )}

                {quizStep === 1 && (
                  <div className="space-y-4">
                    <div className="text-xs text-amber-400 font-bold">
                      Pertanyaan 1 dari 3
                    </div>
                    <h4 className="font-heading font-bold text-base">
                      Apa minat atau bidang yang paling membuatmu tertarik?
                    </h4>
                    <div className="grid grid-cols-1 gap-2.5">
                      <button
                        onClick={() => handleQuizAnswer("it")}
                        className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                      >
                        Teknologi, Gadget, & Desain Visual
                      </button>
                      <button
                        onClick={() => handleQuizAnswer("bisnis")}
                        className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                      >
                        Bisnis, Manajemen Organisasi, & Uang
                      </button>
                      <button
                        onClick={() => handleQuizAnswer("hospitality")}
                        className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                      >
                        Keramahtamahan, Komunikasi, & Layanan Publik
                      </button>
                    </div>
                  </div>
                )}

                {quizStep === 2 && (
                  <div className="space-y-4">
                    <div className="text-xs text-amber-400 font-bold">
                      Pertanyaan 2 dari 3
                    </div>
                    <h4 className="font-heading font-bold text-base">
                      Saat mengisi waktu luang, kegiatan apa yang paling kamu
                      sukai?
                    </h4>
                    <div className="grid grid-cols-1 gap-2.5">
                      {quizAnswers[0] === "it" && (
                        <>
                          <button
                            onClick={() => handleQuizAnswer("code")}
                            className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                          >
                            Mengulik baris kode & program software
                          </button>
                          <button
                            onClick={() => handleQuizAnswer("network")}
                            className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                          >
                            Mengatur router internet & hardware pc
                          </button>
                          <button
                            onClick={() => handleQuizAnswer("design")}
                            className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                          >
                            Menggambar digital & mengedit klip video
                          </button>
                        </>
                      )}
                      {quizAnswers[0] === "bisnis" && (
                        <>
                          <button
                            onClick={() => handleQuizAnswer("marketing")}
                            className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                          >
                            Membuat konten marketing & jualan online
                          </button>
                          <button
                            onClick={() => handleQuizAnswer("admin")}
                            className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                          >
                            Merapikan data file & menulis dokumen
                          </button>
                          <button
                            onClick={() => handleQuizAnswer("accounting")}
                            className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                          >
                            Menghitung laporan kas & mengaudit uang
                          </button>
                        </>
                      )}
                      {quizAnswers[0] === "hospitality" && (
                        <>
                          <button
                            onClick={() =>
                              handleQuizAnswer("hospitality_service")
                            }
                            className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                          >
                            Menyambut tamu, memasak, & melayani jasa
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {quizStep === 3 && (
                  <div className="space-y-4">
                    <div className="text-xs text-amber-400 font-bold">
                      Pertanyaan 3 dari 3
                    </div>
                    <h4 className="font-heading font-bold text-base">
                      Apa tujuan karier utamamu setelah lulus sekolah nanti?
                    </h4>
                    <div className="grid grid-cols-1 gap-2.5">
                      <button
                        onClick={() => handleQuizAnswer("work")}
                        className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                      >
                        Langsung bekerja di perusahaan multinasional
                      </button>
                      <button
                        onClick={() => handleQuizAnswer("entrepreneur")}
                        className="p-3 text-left bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-sm transition-colors"
                      >
                        Membangun bisnis mandiri atau jadi freelancer
                      </button>
                    </div>
                  </div>
                )}

                {quizStep === 4 && quizResult && (
                  <div className="text-center py-4 space-y-4">
                    <div className="w-14 h-14 rounded-full bg-amber-400 flex items-center justify-center text-slate-900 font-bold text-xl mx-auto">
                      🎉
                    </div>
                    <h4 className="font-heading font-bold text-lg">
                      Rekomendasi Jurusan Terbaik Untukmu:
                    </h4>
                    <div className="p-4 bg-white/10 border border-white/15 rounded-xl max-w-md mx-auto">
                      <div className="text-amber-300 font-black text-xl uppercase tracking-wider">
                        {quizResult.code}
                      </div>
                      <div className="text-white font-bold text-base mt-1">
                        {quizResult.name}
                      </div>
                      <p className="text-xs text-slate-200 mt-2 leading-relaxed">
                        {quizResult.tagline}
                      </p>
                    </div>
                    <div className="flex justify-center gap-3 pt-2">
                      <button
                        onClick={() => {
                          setPpdbFormData((prev) => ({
                            ...prev,
                            pilihanJurusan: quizResult.id,
                          }));
                          setPpdbModalOpen(true);
                        }}
                        className="px-5 py-2 bg-amber-400 text-slate-900 font-bold rounded-xl text-xs hover:bg-amber-500 transition-all cursor-pointer"
                      >
                        Daftar PPDB dengan Jurusan Ini
                      </button>
                      <button
                        onClick={resetQuiz}
                        className="px-5 py-2 bg-white/10 text-white font-semibold rounded-xl text-xs hover:bg-white/20 transition-all cursor-pointer"
                      >
                        Coba Lagi
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION MITRA INDUSTRI / DUDIKA */}
      <section id="mitra-industri" className="py-20 bg-[#0a2463] overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE0YzAgMi0xLjYgMy42LTMuNiAzLjZTMjguOCAxNiAyOC44IDE0czEuNi0zLjYgMy42LTMuNlMzNiAxMiAzNiAxNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />

        <div className="max-w-7xl mx-auto px-6 mb-10 text-center relative z-10">
          <div className="inline-flex items-center gap-2 text-[#f5c518] text-sm font-semibold font-[Poppins] mb-3">
            <div className="w-8 h-0.5 bg-[#f5c518]" />
            MITRA INDUSTRI / DUDIKA
            <div className="w-8 h-0.5 bg-[#f5c518]" />
          </div>
          <h2 className="font-[Poppins] font-black text-3xl text-white">
            Dipercaya Puluhan Perusahaan Ternama
          </h2>
        </div>

        {/* Featured partner */}
        <div className="flex justify-center mb-10 relative z-10">
          <div className="bg-[#f5c518] text-[#0a2463] rounded-2xl px-8 py-4 flex items-center gap-3 shadow-xl shadow-yellow-500/20">
            <Building2 className="w-6 h-6" />
            <div>
              <div className="font-[Poppins] font-black text-lg">PT. HUMMATECH</div>
              <div className="font-[Inter] text-xs font-medium opacity-70">Mitra Utama — Jurusan IT</div>
            </div>
            <div className="ml-4 bg-[#0a2463] text-[#f5c518] text-xs font-bold px-3 py-1 rounded-full font-[Poppins]">
              MITRA UTAMA
            </div>
          </div>
        </div>

        {/* Scrolling carousel */}
        <div className="relative overflow-hidden">
          <div
            ref={trackRef}
            className="flex gap-6 w-max"
            style={{ animation: "scroll-left 30s linear infinite" }}
          >
            {doubled.map((p, i) => (
              <div
                key={i}
                className={`flex-shrink-0 rounded-xl px-6 py-3 flex items-center gap-3 font-[Poppins] font-semibold text-sm ${
                  p.featured
                    ? "bg-[#f5c518]/20 border border-[#f5c518]/40 text-[#f5c518]"
                    : "bg-white/10 border border-white/15 text-white"
                }`}
              >
                <Building2 className="w-4 h-4 opacity-60" />
                {p.name}
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap');
          
          #mitra-industri {
            font-family: 'Poppins', sans-serif;
          }

          @keyframes scroll-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* BERITA & INFORMASI (BLOG GRID) */}
      <section id="berita" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              Berita & Agenda Kegiatan Terbaru
            </h2>

            <p className="text-slate-600">
              Ikuti terus kabar prestasi, liputan aktivitas, serta informasi
              penting seputar SMKS Muhammadiyah 1 Genteng.
            </p>
          </div>

          {/* Grid of 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {NEWS.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[3/2] bg-slate-100 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={`Gambar berita seputar ${item.title}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />

                  {/* Category Stamp */}
                  <span className="absolute top-4 left-4 px-3 py-1.5 bg-amber-400 text-slate-900 font-bold text-[10px] uppercase tracking-wider rounded-lg shadow-md">
                    {item.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Date */}
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold mb-3">
                      <Clock className="w-3.5 h-3.5" /> {item.date}
                    </div>

                    {/* Title */}
                    <h3 className="font-heading font-bold text-lg text-slate-900 group-hover:text-blue-900 transition-colors leading-snug">
                      {item.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-slate-500 text-xs mt-3 leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>

                  {/* Read More link */}
                  <div className="pt-6 mt-6 border-t border-slate-50 flex items-center gap-2 text-blue-900 font-bold text-xs group-hover:text-amber-500 transition-colors">
                    Selengkapnya <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="main-footer"
        className="bg-[#051A2E] text-slate-300 pt-20 pb-10 border-t border-blue-950"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-blue-950">
            {/* Column 1: School Identity */}
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-900 flex items-center justify-center text-white shrink-0">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-7 h-7 fill-amber-400"
                    aria-hidden="true"
                  >
                    <circle cx="50" cy="50" r="16" className="fill-amber-400" />
                    {Array.from({ length: 12 }).map((_, i) => (
                      <path
                        key={i}
                        d="M50 8 L54 26 L46 26 Z"
                        transform={`rotate(${i * 30} 50 50)`}
                        className="fill-amber-400"
                      />
                    ))}
                  </svg>
                </div>
                <div>
                  <h4 className="font-heading font-bold text-base text-white uppercase tracking-tight leading-none">
                    SMKS Muhammadiyah 1
                  </h4>
                  <p className="text-[10px] text-amber-400 font-bold tracking-widest uppercase mt-1">
                    Genteng - Banyuwangi
                  </p>
                </div>
              </div>

              <div className="space-y-3.5 text-xs text-slate-400">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    Jl. KH Hasyim Asy&apos;ari, Dusun Kopen, Genteng Kulon, Kec.
                    Genteng, Kabupaten Banyuwangi, Jawa Timur 68465
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>(0333) 845131</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>info@smkmuh1genteng.sch.id</span>
                </div>
              </div>

              {/* Social links */}
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="#"
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                  aria-label="Youtube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                  aria-label="Website"
                >
                  <Globe className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
                Tautan Cepat
              </h4>
              <nav className="flex flex-col gap-2.5 text-xs text-slate-400">
                <a
                  href="#hero-section"
                  className="hover:text-amber-400 transition-colors"
                >
                  Beranda
                </a>
                <a
                  href="#sambutan-kepala"
                  className="hover:text-amber-400 transition-colors"
                >
                  Sambutan Kepala
                </a>
                <a
                  href="#keunggulan"
                  className="hover:text-amber-400 transition-colors"
                >
                  Fasilitas Sekolah
                </a>
                <a
                  href="#konsentrasi-keahlian"
                  className="hover:text-amber-400 transition-colors"
                >
                  Konsentrasi Keahlian
                </a>
                <a
                  href="#mitra-industri"
                  className="hover:text-amber-400 transition-colors"
                >
                  Mitra Industri
                </a>
                <a
                  href="#berita"
                  className="hover:text-amber-400 transition-colors"
                >
                  Berita & Informasi
                </a>
              </nav>
            </div>

            {/* Column 3: Pilihan Jurusan */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
                Konsentrasi Keahlian
              </h4>
              <nav className="flex flex-col gap-2.5 text-xs text-slate-400">
                <a
                  href="#konsentrasi-keahlian"
                  onClick={() => setActiveMajor("rpl")}
                  className="hover:text-amber-400 transition-colors"
                >
                  Rekayasa Perangkat Lunak
                </a>
                <a
                  href="#konsentrasi-keahlian"
                  onClick={() => setActiveMajor("tkj")}
                  className="hover:text-amber-400 transition-colors"
                >
                  Teknik Komputer & Jaringan
                </a>
                <a
                  href="#konsentrasi-keahlian"
                  onClick={() => setActiveMajor("dkv")}
                  className="hover:text-amber-400 transition-colors"
                >
                  Desain Komunikasi Visual
                </a>
                <a
                  href="#konsentrasi-keahlian"
                  onClick={() => setActiveMajor("bd")}
                  className="hover:text-amber-400 transition-colors"
                >
                  Bisnis Digital
                </a>
                <a
                  href="#konsentrasi-keahlian"
                  onClick={() => setActiveMajor("mp")}
                  className="hover:text-amber-400 transition-colors"
                >
                  Manajemen Perkantoran
                </a>
                <a
                  href="#konsentrasi-keahlian"
                  onClick={() => setActiveMajor("ak")}
                  className="hover:text-amber-400 transition-colors"
                >
                  Akuntansi
                </a>
                <a
                  href="#konsentrasi-keahlian"
                  onClick={() => setActiveMajor("ph")}
                  className="hover:text-amber-400 transition-colors"
                >
                  Perhotelan
                </a>
              </nav>
            </div>

            {/* Column 4: Maps Embed with Rounded Corners */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
                Lokasi Sekolah
              </h4>
              <div className="w-full h-44 rounded-2xl overflow-hidden border border-blue-950/60 shadow-lg relative bg-slate-900">
                {/* Embed Map of SMK Muhammadiyah 1 Genteng */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3946.529815469502!2d114.15421571478235!3d-8.447814293925235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd153ee047817cf%3A0xe54dfbe42b8e3a2c!2sSMK%20Muhammadiyah%201%20Genteng!5e0!3m2!1sid!2sid!4v1688537552945!5m2!1sid!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Peta Lokasi SMKS Muhammadiyah 1 Genteng"
                />
              </div>
            </div>
          </div>

          {/* Copyright Area */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <p>
              © 2026 SMKS Muhammadiyah 1 Genteng Banyuwangi. Hak Cipta
              Dilindungi Undang-Undang.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-slate-300">
                Kebijakan Privasi
              </a>
              <a href="#" className="hover:text-slate-300">
                Ketentuan Layanan
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* PPDB MODAL POPUP (HIGH-FIDELITY REGISTRATION WIREFRAME) */}
      <AnimatePresence>
        {ppdbModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPpdbModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              className="bg-white rounded-3xl w-full max-w-lg shadow-2xl relative overflow-hidden z-10 border border-slate-100"
            >
              {/* Decorative top border */}
              <div className="h-2 bg-gradient-to-r from-blue-900 to-amber-400" />

              {/* Close Button */}
              <button
                onClick={() => setPpdbModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
                aria-label="Tutup modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-8">
                <div className="space-y-2 mb-6">
                  <div className="text-amber-500 font-bold text-xs uppercase tracking-wider">
                    PPDB Online TA. 2026/2027
                  </div>
                  <h3 className="font-heading font-extrabold text-2xl text-slate-950 tracking-tight leading-none">
                    Formulir Registrasi Awal
                  </h3>
                  <p className="text-xs text-slate-500">
                    Isi data diri Anda di bawah ini secara lengkap. Tim PPDB
                    kami akan segera menghubungi Anda.
                  </p>
                </div>

                {ppdbSuccess ? (
                  <div className="text-center py-10 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mx-auto shadow-md">
                      ✓
                    </div>
                    <h4 className="font-heading font-bold text-lg text-slate-900">
                      Pendaftaran Berhasil Terkirim!
                    </h4>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                      Terima kasih atas kepercayaan Anda. Kami telah merekam
                      data pendaftaran Anda. Bukti pendaftaran dikirimkan ke
                      email dan nomor whatsapp terdaftar. Mohon tunggu kabar
                      dari kami.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handlePpdbSubmit}
                    className="space-y-4 text-sm text-slate-700"
                  >
                    {/* Nama Lengkap */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="nama"
                        className="font-semibold text-slate-900 text-xs"
                      >
                        Nama Lengkap Siswa *
                      </label>
                      <input
                        type="text"
                        id="nama"
                        required
                        value={ppdbFormData.nama}
                        onChange={(e) =>
                          setPpdbFormData({
                            ...ppdbFormData,
                            nama: e.target.value,
                          })
                        }
                        placeholder="Masukkan nama lengkap Anda"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-all text-xs"
                      />
                    </div>

                    {/* Asal Sekolah */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="asalSekolah"
                        className="font-semibold text-slate-900 text-xs"
                      >
                        Sekolah Asal (SMP / MTs) *
                      </label>
                      <input
                        type="text"
                        id="asalSekolah"
                        required
                        value={ppdbFormData.asalSekolah}
                        onChange={(e) =>
                          setPpdbFormData({
                            ...ppdbFormData,
                            asalSekolah: e.target.value,
                          })
                        }
                        placeholder="Misal: SMP Negeri 1 Genteng"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-all text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Email */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="email"
                          className="font-semibold text-slate-900 text-xs"
                        >
                          Alamat Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={ppdbFormData.email}
                          onChange={(e) =>
                            setPpdbFormData({
                              ...ppdbFormData,
                              email: e.target.value,
                            })
                          }
                          placeholder="nama@email.com"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-all text-xs"
                        />
                      </div>

                      {/* Whatsapp */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="whatsapp"
                          className="font-semibold text-slate-900 text-xs"
                        >
                          No. Whatsapp (Aktif) *
                        </label>
                        <input
                          type="tel"
                          id="whatsapp"
                          required
                          value={ppdbFormData.whatsapp}
                          onChange={(e) =>
                            setPpdbFormData({
                              ...ppdbFormData,
                              whatsapp: e.target.value,
                            })
                          }
                          placeholder="08xxxxxxxxxx"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-all text-xs"
                        />
                      </div>
                    </div>

                    {/* Pilihan Jurusan */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="pilihanJurusan"
                        className="font-semibold text-slate-900 text-xs"
                      >
                        Konsentrasi Keahlian Pilihan *
                      </label>
                      <select
                        id="pilihanJurusan"
                        required
                        value={ppdbFormData.pilihanJurusan}
                        onChange={(e) =>
                          setPpdbFormData({
                            ...ppdbFormData,
                            pilihanJurusan: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 transition-all text-xs"
                      >
                        {MAJORS.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.code} - {m.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="pt-4 flex justify-between items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setPpdbModalOpen(false)}
                        className="w-1/3 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold transition-all text-xs text-center"
                      >
                        Batalkan
                      </button>
                      <button
                        type="submit"
                        className="w-2/3 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold transition-all text-xs flex items-center justify-center gap-2"
                      >
                        Kirim Pendaftaran <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
