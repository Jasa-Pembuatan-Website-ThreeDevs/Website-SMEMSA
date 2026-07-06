import {
  Code,
  Network,
  TrendingUp,
  Building,
  Calculator,
  Hotel,
  Palette,
  Cpu,
  Briefcase,
  GraduationCap,
  Building2,
  BookOpen,
} from "lucide-react";

// Define Interface for Majors/Jurusan
export interface MajorDetails {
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

// Define Interface for PPDB Form Data
export interface PpdbFormData {
  nama: string;
  asalSekolah: string;
  email: string;
  whatsapp: string;
  pilihanJurusan: string;
}

// Data Majors
export const MAJORS: MajorDetails[] = [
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
export const FACILITIES = [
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
export const PARTNERS = [
  { name: "PT. HUMMATECH", highlight: true, logoText: "HUMMATECH" },
  { name: "PT. Telkom Indonesia", highlight: false, logoText: "Telkom" },
  { name: "MikroTik Academy", highlight: false, logoText: "MikroTik" },
  { name: "Hotel Horison", highlight: false, logoText: "Horison" },
  { name: "Bank Mandiri", highlight: false, logoText: "Mandiri" },
  { name: "Aston Hotels", highlight: false, logoText: "Aston" },
  { name: "Cisco Systems", highlight: false, logoText: "Cisco" },
];

// News Data
export const NEWS = [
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
