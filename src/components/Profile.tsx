import Reveal from "./Reveal";
import { site } from "@/data/site";

const kartu = "rounded-2xl bg-white p-8 shadow-soft ring-1 ring-deep/5";

export default function Profile() {
  return (
    <section id="profil" className="bg-sand/60 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="section-kicker">Profil</p>
          <h2 className="section-title">Mengenal Kami Lebih Dekat</h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal className={kartu}>
            <h3 className="text-lg font-bold text-ocean">Profil Pemilik</h3>
            <p className="mt-3 text-xl font-extrabold text-deep">{site.pemilik.nama}</p>
            <p className="text-sm font-semibold text-deep/60">{site.pemilik.peran}</p>
          </Reveal>

          <Reveal delay={100} className={kartu}>
            <h3 className="text-lg font-bold text-ocean">Profil Perusahaan</h3>
            <p className="mt-3 text-xl font-extrabold text-deep">{site.perusahaan.nama}</p>
            <p className="text-sm font-semibold text-deep/60">Berdiri: {site.perusahaan.tahunBerdiri}</p>
            <p className="mt-4 leading-relaxed text-deep/70">{site.perusahaan.deskripsi}</p>
          </Reveal>

          <Reveal className={kartu}>
            <h3 className="text-lg font-bold text-ocean">Visi</h3>
            <p className="mt-4 leading-relaxed text-deep/70">{site.visi}</p>
          </Reveal>

          <Reveal delay={100} className={kartu}>
            <h3 className="text-lg font-bold text-ocean">Misi</h3>
            <ul className="mt-4 space-y-3">
              {site.misi.map((m) => (
                <li key={m} className="flex gap-3 leading-relaxed text-deep/70">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-aqua" aria-hidden />
                  {m}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
