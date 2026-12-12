import Image from "next/image";
import Reveal from "./Reveal";
import { produk, type Produk } from "@/data/products";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const rupiah = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

function ProductCard({ p }: { p: Produk }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-deep/5 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-foam">
        <Image
          src={p.gambar}
          alt={`Ilustrasi ${p.nama}`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          unoptimized={p.gambar.endsWith(".svg")}
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {p.contoh && (
          <span className="absolute left-3 top-3 rounded-full bg-sand px-3 py-1 text-xs font-semibold text-deep">
            Data contoh
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-deep">{p.nama}</h3>
        <p className="mt-2 text-sm leading-relaxed text-deep/70">{p.deskripsi}</p>
        <p className="mt-3 text-xs font-semibold text-ocean">{p.kualitas}</p>
        <p className="mt-auto pt-5 text-xl font-extrabold text-deep">
          {rupiah(p.harga)}
          <span className="text-sm font-medium text-deep/50"> / {p.satuan}</span>
        </p>
        <a
          href={buildWhatsAppUrl(`Halo, saya ingin memesan ${p.nama}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-5 justify-center text-sm"
        >
          Pesan Sekarang
        </a>
      </div>
    </article>
  );
}

export default function Products() {
  return (
    <section id="produk" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="section-kicker">Katalog</p>
          <h2 className="section-title">Produk Ikan Pilihan</h2>
          <p className="mt-4 max-w-2xl text-deep/70">
            Pilihan ikan segar untuk kebutuhan rumah tangga maupun usaha Anda.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {produk.map((p, i) => (
            <Reveal key={p.id} delay={i * 80} className="h-full">
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
