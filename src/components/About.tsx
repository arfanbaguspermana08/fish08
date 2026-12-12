import Image from "next/image";
import { HeartHandshake, ShieldCheck, Snowflake } from "lucide-react";
import Reveal from "./Reveal";
import { site } from "@/data/site";

const keunggulan = [
  { icon: Snowflake, judul: "Kesegaran Terjaga", isi: "Ikan ditangani dan disimpan pada suhu dingin yang terkendali." },
  { icon: ShieldCheck, judul: "Komitmen Kualitas", isi: "Setiap ikan dipilih dan diperiksa sebelum sampai ke pelanggan." },
  { icon: HeartHandshake, judul: "Pelayanan Ramah", isi: "Tim kami siap membantu pemesanan dan pertanyaan Anda." },
];

export default function About() {
  return (
    <section id="tentang" className="py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="absolute -right-4 -top-4 h-28 w-28 rounded-full bg-sand" aria-hidden />
          <Image
            src="/images/awal2.jpeg"
            alt="Ilustrasi ikan kakap segar"
            width={1200}
            height={900}
            unoptimized
            className="relative h-auto w-full rounded-3xl shadow-soft"
          />
        </Reveal>

        <Reveal delay={120}>
          <p className="section-kicker">Tentang Kami</p>
          <h2 className="section-title">{site.perusahaan.nama}</h2>
          <p className="mt-5 leading-relaxed text-deep/70">{site.perusahaan.deskripsi}</p>

          <ul className="mt-8 space-y-5">
            {keunggulan.map((k) => (
              <li key={k.judul} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-aqua/15 text-ocean">
                  <k.icon size={22} />
                </span>
                <div>
                  <h3 className="font-bold text-deep">{k.judul}</h3>
                  <p className="text-sm leading-relaxed text-deep/70">{k.isi}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
