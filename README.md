# Arfan Seafood — Website Bisnis Ikan

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Lucide React.

## Menjalankan lokal
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # cek build produksi sebelum deploy
```

## Mengubah konten (tanpa menyentuh komponen)
| File | Isi |
|---|---|
| `src/data/site.ts` | Nama usaha, **nomor WhatsApp**, email, alamat, jam, sosial media, profil pemilik, visi & misi |
| `src/data/products.ts` | Produk, harga, spesifikasi. Ubah `contoh` ke `false` setelah harga asli diisi |
| `src/data/promos.ts` | Paket & penawaran promo |
| `src/data/articles.ts` | Artikel (halaman detail `/artikel/[slug]` dibuat otomatis) |
| `public/images/` | Ganti ilustrasi SVG dengan foto ikan asli (ubah path di data, dan hapus `unoptimized` jika memakai JPG/PNG) |

Cari teks `[GANTI]` di seluruh project untuk menemukan semua placeholder:
```bash
grep -rn "GANTI" src
```

## Formulir kontak
Tidak ada backend. Saat formulir dikirim, data divalidasi lalu WhatsApp terbuka dengan pesan yang sudah terisi ke nomor di `site.whatsapp`. Pastikan nomor tersebut sudah diganti sebelum publikasi.

## Sebelum publikasi
1. Isi semua `[GANTI]` dan nomor WhatsApp yang benar.
2. Set `NEXT_PUBLIC_SITE_URL` di Vercel ke domain final (dipakai untuk sitemap, robots, dan Open Graph).
3. Ganti gambar OG `public/images/og-image.png` dengan foto usaha jika tersedia.

## Deploy ke Vercel
Import repository ke Vercel. Framework akan terdeteksi otomatis sebagai Next.js. Build command: `npm run build`.
