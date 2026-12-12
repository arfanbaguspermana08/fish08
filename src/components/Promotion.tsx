import { ArrowRight, Gift, Package, Percent } from "lucide-react";
import Reveal from "./Reveal";
import { promos } from "@/data/promos";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const ikon = [Gift, Percent, Package];

export default function Promotion() {
  return (
    <section id="promo" className="relative bg-deep py-24 text-foam">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="section-kicker !text-aqua">Penawaran</p>
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Paket Promo</h2>
          <p className="mt-4 max-w-2xl text-foam/70">
            Penawaran spesial untuk pelanggan baru maupun pelanggan setia kami.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {promos.map((p, i) => {
            const Icon = ikon[i % ikon.length];
            return (
              <Reveal key={p.judul} delay={i * 100} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-8 transition duration-300 hover:-translate-y-1 hover:border-aqua/40">
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-aqua/15 text-aqua">
                    <Icon size={24} />
                  </span>
                  <h3 className="text-xl font-bold text-white">{p.judul}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-foam/70">{p.isi}</p>
                  <a
                    href={buildWhatsAppUrl(`Halo, saya tertarik dengan promo "${p.judul}".`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-aqua transition-all hover:gap-3"
                  >
                    Ambil Promo <ArrowRight size={16} />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-8 text-xs text-foam/50">Syarat dan ketentuan promo dapat berubah sewaktu-waktu.</p>
      </div>
    </section>
  );
}
