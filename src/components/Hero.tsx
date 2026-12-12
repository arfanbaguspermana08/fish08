import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <Reveal>
          <p className="mb-5 inline-flex rounded-full bg-aqua/15 px-4 py-1.5 text-sm font-semibold text-deep">
            Ikan Segar &amp; Hasil Laut
          </p>
          <h1 className="text-4xl font-extrabold leading-tight text-deep sm:text-5xl lg:text-6xl">
            Fresh From The Ocean, <span className="text-ocean">Quality You Can Trust.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-deep/70">
            Menyediakan berbagai pilihan ikan berkualitas dengan kesegaran dan mutu terbaik untuk memenuhi
            kebutuhan Anda.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#produk" className="btn-primary">
              Lihat Produk <ArrowRight size={18} />
            </a>
            <a href="#kontak" className="btn-outline">
              Hubungi Kami
            </a>
          </div>
        </Reveal>

        <Reveal delay={150} className="relative">
          <div className="absolute -left-6 top-8 h-24 w-24 animate-float rounded-full bg-aqua/25" aria-hidden />
          <div className="absolute -bottom-4 -right-4 h-16 w-16 animate-float rounded-full border-2 border-ocean/30" aria-hidden />
          <Image
            src="/images/awal.jpeg"
            alt="Ilustrasi ikan tuna segar"
            width={1200}
            height={900}
            priority
            unoptimized
            className="relative h-auto w-full rounded-3xl shadow-soft"
          />
        </Reveal>
      </div>
    </section>
  );
}
