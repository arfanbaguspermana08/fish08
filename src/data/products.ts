// DATA PRODUK

export type Produk = {
  id: string;
  nama: string;
  gambar: string;
  deskripsi: string;
  kualitas: string;
  harga: number;
  satuan: string;
  contoh: boolean;
};

export const produk: Produk[] = [
  {
    id: "tuna",
    nama: "Ikan Tuna",
    gambar: "/images/tunaa.jpeg",
    deskripsi: "Daging merah tebal dengan tekstur padat, cocok untuk sashimi maupun steak.",
    kualitas: "Segar",
    harga: 120000,
    satuan: "kg",
    contoh: true,
  },
  {
    id: "salmon",
    nama: "Ikan Salmon",
    gambar: "/images/salmon.jpeg",
    deskripsi: "Daging lembut berwarna oranye dengan rasa gurih, kaya akan omega-3.",
    kualitas: "Segar",
    harga: 185000,
    satuan: "kg",
    contoh: true,
  },
  {
    id: "kakap",
    nama: "Ikan Kakap",
    gambar: "/images/kakap.jpeg",
    deskripsi: "Daging putih bersih dan tekstur lembut, sangat cocok untuk dikukus atau digoreng.",
    kualitas: "Segar",
    harga: 95000,
    satuan: "kg",
    contoh: true,
  },
  {
    id: "kerapu",
    nama: "Ikan Kerapu",
    gambar: "/images/kerapu.jpeg",
    deskripsi: "Daging tebal dan manis, favorit untuk hidangan bakar maupun kuah.",
    kualitas: "Segar",
    harga: 110000,
    satuan: "kg",
    contoh: true,
  },
];
