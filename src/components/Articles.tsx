import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { artikel } from "@/data/articles";

export default function Articles() {
  return (
    <section id="artikel" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="section-kicker">Edukasi</p>
          <h2 className="section-title">Artikel & Tips</h2>
          <p className="mt-4 max-w-2xl text-deep/70">
            Panduan seputar ikan segar, cara menyimpan, dan manfaatnya untuk keluarga.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {artikel.map((a, i) => (
            <Reveal key={a.slug} delay={i * 80} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-deep/5 transition duration-300 hover:-translate-y-1">
                <div className="relative aspect-[4/3] overflow-hidden bg-foam">
                  <Image
                    src={a.gambar}
                    alt={`Ilustrasi: ${a.judul}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                    unoptimized={a.gambar.endsWith(".svg")}
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold leading-snug text-deep">{a.judul}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-deep/70">{a.ringkasan}</p>
                  <Link
                    href={`/artikel/${a.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-ocean transition-all hover:gap-3"
                  >
                    Baca Selengkapnya <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
