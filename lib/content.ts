import type { PhotoName } from "./images";

export const navigation = [
  { label: "Tentang", href: "#tentang" },
  { label: "Program", href: "#program" },
  { label: "Referensi", href: "#referensi" },
  { label: "Jadwal", href: "#jadwal" },
  { label: "Testimoni", href: "#cerita" },
  { label: "Galeri", href: "#galeri" },
  { label: "Artikel", href: "#artikel" },
  { label: "Merchandise", href: "#produk" },
  { label: "Kontak", href: "#kontak" },
];

export const whatsapp = (message: string) =>
  `https://wa.me/62816571253?text=${encodeURIComponent(message)}`;

export const practices = [
  {
    name: "Konsentrasi",
    icon: "konsentrasi",
    text: "Memusatkan pikiran dengan jernih pada satu objek latihan.",
  },
  {
    name: "Kesadaran",
    icon: "kesadaran",
    text: "Mengetahui yang terjadi saat ini dengan jelas dan tenang.",
  },
  {
    name: "Kebijaksanaan",
    icon: "kebijaksanaan",
    text: "Melihat segala sesuatu berubah seperti apa adanya.",
  },
  {
    name: "Cinta kasih",
    icon: "cintakasih",
    text: "Menghadapi kehidupan dengan lembut, damai, dan seimbang.",
  },
];

export type Program = {
  id: string;
  name: string;
  title: string;
  description: string;
  points: string[];
  levels: { name: string; detail: string }[];
  image: PhotoName;
  imageAlt: string;
};

export const programs: Program[] = [
  {
    id: "reguler",
    name: "Usada Reguler",
    title: "Fondasi meditasi kesehatan, langkah demi langkah.",
    description:
      "Program berjenjang untuk melatih pikiran harmonis dan menerapkannya dalam kehidupan sehari-hari.",
    points: [
      "Tiga tingkat latihan yang berjenjang",
      "Teori kesehatan dan praktik terbimbing",
      "Pilihan kelas tatap muka dan live online",
    ],
    levels: [
      { name: "Usada Reguler 1", detail: "Fondasi dan teknik dasar" },
      { name: "Usada Reguler 2", detail: "Latihan lanjutan" },
      { name: "Usada Reguler 3", detail: "Pendalaman latihan" },
    ],
    image: "program-reguler",
    imageAlt: "Peserta program Usada Reguler berlatih meditasi bersama",
  },
  {
    id: "tapa-brata",
    name: "Usada Tapa Brata",
    title: "Pendalaman meditasi dalam program intensif.",
    description:
      "Latihan terpadu untuk menenangkan pikiran, mengenali reaksi diri, dan memperdalam proses penyembuhan.",
    points: [
      "Tiga tingkat latihan yang berjenjang",
      "Program intensif tujuh hari enam malam",
      "Dibimbing langsung oleh instruktur Bali Usada",
    ],
    levels: [
      { name: "Usada Tapa Brata 1", detail: "Program intensif tingkat pertama" },
      { name: "Usada Tapa Brata 2", detail: "Pendalaman bagi alumni" },
      { name: "Usada Tapa Brata 3", detail: "Latihan tingkat lanjut" },
    ],
    image: "program-tapa-brata",
    imageAlt: "Suasana program intensif Usada Tapa Brata",
  },
  {
    id: "one-day",
    name: "One Day Learning",
    title: "Kenali teknik meditasi dalam satu hari.",
    description:
      "Kelas tatap muka untuk memahami dasar Meditasi Kesehatan Bali Usada melalui teori dan praktik.",
    points: [
      "Lima sesi latihan dalam enam jam",
      "Tiga puluh menit teori dan praktik per sesi",
      "Postur dan langkah meditasi untuk pemula",
    ],
    levels: [
      { name: "Kelas onsite", detail: "Lima sesi dalam satu hari" },
      { name: "Teori dan praktik", detail: "Tiga puluh menit per bagian" },
      { name: "Latihan mandiri", detail: "Lanjutkan praktik di rumah" },
    ],
    image: "program-one-day",
    imageAlt: "Kelas pengenalan One Day Learning Bali Usada",
  },
];

export const events = [
  {
    date: "6 Des",
    year: "2026",
    title: "Usada Reguler 1",
    time: "10.00–12.00 WIB",
    location: "Griya Prasanti, Tambun Selatan, Bekasi",
  },
  {
    date: "6–12 Des",
    year: "2026",
    title: "Usada Tapa Brata 1",
    time: "13.00 WIB",
    location: "Rumah Luwih Beach Resort, Gianyar, Bali",
  },
  {
    date: "12 Des",
    year: "2026",
    title: "Introduction to Health Meditation",
    time: "16.00–18.00 WIB",
    location: "Pro V Clinic, Kebayoran Lama, Jakarta Selatan",
  },
  {
    date: "13–19 Des",
    year: "2026",
    title: "Usada Tapa Brata 1",
    time: "13.00 WIB",
    location: "Beth Kasegaran Theresia, Kabupaten Bogor",
  },
];

export const testimonials: {
  name: string;
  title: string;
  quote: string;
  image: PhotoName;
}[] = [
  {
    name: "Aya",
    title: "Belajar mencintai diri sendiri",
    quote: "Saya bisa mulai menumbuhkan cinta kasih itu di dalam diri sendiri.",
    image: "testimonial-aya",
  },
  {
    name: "Indri",
    title: "Mengikhlaskan bukan berarti melupakan",
    quote: "Saya tetap bisa mencintai dan mengenang, sambil belajar melanjutkan kehidupan.",
    image: "testimonial-indri",
  },
  {
    name: "Yovian",
    title: "Perubahan terbesar datang kemudian",
    quote: "Hal yang paling penting bagi saya adalah meningkatnya kesadaran diri.",
    image: "testimonial-yovian",
  },
];

export const gallery: { image: PhotoName; alt: string; className: string }[] = [
  {
    image: "gallery-center",
    alt: "Pintu masuk dan bangunan kayu di Bali Usada Center Samadhiyukti",
    className: "gallery-a",
  },
  {
    image: "gallery-practice",
    alt: "Bangunan lumbung dan taman di Bali Usada Center",
    className: "gallery-b",
  },
  {
    image: "gallery-community",
    alt: "Pohon besar dan area duduk batu di taman Bali Usada Center",
    className: "gallery-c",
  },
  {
    image: "gallery-luwih",
    alt: "Ruang meditasi yang disiapkan untuk latihan di Rumah Luwih",
    className: "gallery-d",
  },
  {
    image: "gallery-room",
    alt: "Sahabat Meditasi mengikuti latihan bersama di Rumah Luwih",
    className: "gallery-e",
  },
];

export const articles: {
  title: string;
  date: string;
  summary: string;
  image: PhotoName | null;
  className?: string;
}[] = [
  {
    title: "Penyembuhan holistik dan pikiran harmonis",
    date: "16 Juni 2025",
    summary: "Memahami hubungan bioelektrisitas, kecerdasan badan, penyakit, dan pikiran.",
    image: null,
    className: "article-featured",
  },
  {
    title: "Usada Tapa Brata bulan Juli 2025",
    date: "31 Juli 2025",
    summary: "Dokumentasi program intensif tujuh hari enam malam.",
    image: "article-tapa-brata",
  },
  {
    title: "Latihan di Center Baturiti, Tabanan",
    date: "7 Maret 2024",
    summary: "Dokumentasi Usada Tapa Brata di Center Pannya Tresna Suci.",
    image: "article-baturiti",
  },
];

export const products: { name: string; image: PhotoName }[] = [
  { name: "Minyak Hadaya Landasan Pikiran", image: "product-hadaya" },
  { name: "Paket Herbal Healing Oil", image: "product-herbal-pack" },
  { name: "Kaos SSHB", image: "product-sshb" },
  { name: "Kaos Harmonious Mind", image: "product-harmonious" },
];
