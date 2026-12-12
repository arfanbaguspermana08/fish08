import { Clock, Fish, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";

export default function Footer() {
  const tahun = new Date().getFullYear();
  return (
    <footer className="bg-deep text-foam/75">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-4">
        <div>
          <a href="/#beranda" className="flex items-center gap-2 text-xl font-extrabold text-white">
            <Fish className="text-aqua" size={26} /> {site.nama}
          </a>
          <p className="mt-4 text-sm leading-relaxed">{site.deskripsi}</p>
        </div>

        <div>
          <h4 className="font-bold text-white">Navigasi</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {site.nav.map((n) => (
              <li key={n.href}>
                <a href={`/${n.href}`} className="transition hover:text-aqua">{n.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white">Kontak</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-aqua" />{site.alamat}</li>
            <li className="flex gap-2"><Phone size={16} className="mt-0.5 shrink-0 text-aqua" />{site.telepon}</li>
            <li className="flex gap-2"><Mail size={16} className="mt-0.5 shrink-0 text-aqua" />{site.email}</li>
            <li className="flex gap-2"><Clock size={16} className="mt-0.5 shrink-0 text-aqua" />{site.jamOperasional}</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white">Ikuti Kami</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {site.sosial.map((s) => (
              <li key={s.nama}>{s.nama}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs">
        © {tahun} {site.nama}. Hak cipta dilindungi.
      </div>
    </footer>
  );
}
