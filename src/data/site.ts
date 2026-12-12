// DATA PERUSAHAAN

export const site = {
  nama: "Arfan Seafood",
  tagline: "Fresh From The Ocean",
  deskripsi:
    "Penjual ikan segar dan hasil laut berkualitas untuk rumah tangga, restoran, dan usaha kuliner.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://domain-anda.vercel.app",

  whatsapp: "6281369082199",
  email: "superfish@gmail.com",
  telepon: "+62 813-6908-2199",
  alamat: "Jalan Affandi No 56",
  jamOperasional: "Senin – Sabtu, 08.00 – 17.00 WIB",

  sosial: [
    { nama: "Instagram : @superfish.id" },
    { nama: "Facebook : @superfish" },
    { nama: "TikTok : @superfish" },
  ],

  pemilik: {
    nama: "Arfan",
    peran: "Pemilik & Pendiri", 
  },

  perusahaan: {
    nama: "Arfan Seafood",
    tahunBerdiri: "2026",
    deskripsi:
      "Usaha yang bergerak di bidang penjualan ikan segar dan hasil laut. Kami menjaga kesegaran dan kualitas setiap produk, mulai dari penanganan hingga sampai ke tangan pelanggan.",
  },

  visi: "Menjadi penyedia ikan dan hasil laut segar yang paling terpercaya bagi keluarga dan pelaku usaha kuliner.",
  misi: [
    "Menyediakan ikan segar dengan kualitas dan kebersihan yang terjaga.",
    "Memberikan pelayanan yang ramah, cepat, dan transparan.",
    "Menghadirkan harga yang adil serta pilihan produk yang beragam.",
  ],

  nav: [
    { label: "Home", href: "#beranda" },
    { label: "Tentang Kami", href: "#tentang" },
    { label: "Produk", href: "#produk" },
    { label: "Promo", href: "#promo" },
    { label: "Artikel", href: "#artikel" },
    { label: "Kontak", href: "#kontak" },
  ],
};
