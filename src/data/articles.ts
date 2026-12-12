// DATA ARTIKEL
export type Artikel = {
  slug: string;
  judul: string;
  ringkasan: string;
  gambar: string;
  isi: string[];
};

export const artikel: Artikel[] = [
  {
    slug: "tips-memilih-ikan-segar",
    judul: "Tips Memilih Ikan Segar",
    ringkasan: "Kenali ciri ikan yang masih segar dari mata, insang, tekstur daging, dan aromanya.",
    gambar: "/images/tips1.jpeg",
    isi: [
      "Ikan segar memiliki mata yang jernih, cembung, dan tidak keruh. Insangnya berwarna merah cerah atau merah muda, bukan cokelat atau abu-abu.",
      "Tekan dagingnya perlahan. Pada ikan yang segar, daging akan kembali ke bentuk semula. Hindari ikan yang berlendir berlebihan atau berbau amis menyengat.",
    ],
  },
  {
    slug: "cara-menyimpan-ikan",
    judul: "Cara Menyimpan Ikan agar Tetap Berkualitas",
    ringkasan: "Panduan singkat menyimpan ikan di kulkas maupun freezer agar rasa dan teksturnya terjaga.",
    gambar: "/images/tips2.jpeg",
    isi: [
      "Bersihkan ikan, keringkan dengan tisu dapur, lalu bungkus rapat. Simpan di bagian paling dingin kulkas, idealnya di suhu 4°C atau lebih rendah.",
      "Untuk penyimpanan lebih lama, bekukan ikan dalam kemasan kedap udara. Gunakan dalam beberapa bulan dan cairkan secara perlahan di kulkas.",
    ],
  },
  {
    slug: "mengenal-jenis-ikan-laut",
    judul: "Mengenal Berbagai Jenis Ikan Laut",
    ringkasan: "Dari tuna hingga kerapu, pelajari karakter daging dan cara memasak yang paling cocok.",
    gambar: "/images/mengenal.jpeg",
    isi: [
      "Setiap jenis ikan memiliki karakter daging yang berbeda. Tuna berdaging padat dan cocok untuk sajian mentah atau dipanggang, sedangkan kakap cenderung lembut.",
      "Kerapu dikenal dengan daging yang tebal dan manis, sementara salmon kaya akan lemak sehat sehingga cocok diolah dengan panggang atau asap.",
    ],
  },
  {
    slug: "manfaat-mengonsumsi-ikan",
    judul: "Manfaat Mengonsumsi Ikan",
    ringkasan: "Ikan menjadi sumber protein berkualitas dan mengandung nutrisi penting untuk tubuh.",
    gambar: "/images/memanfaatkan.jpeg",
    isi: [
      "Ikan merupakan sumber protein yang mudah dicerna dan mengandung vitamin serta mineral, termasuk yodium dan vitamin D pada jenis tertentu.",
      "Jenis ikan berlemak seperti salmon dan tuna mengandung asam lemak omega-3 yang berperan dalam menjaga kesehatan jantung. Konsumsi tetap disesuaikan dengan kebutuhan masing-masing.",
    ],
  },
];
