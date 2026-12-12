"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Reveal from "./Reveal";
import { site } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type Isian = { nama: string; email: string; telepon: string; pesan: string };
type Galat = Partial<Record<keyof Isian, string>>;
const kosong: Isian = { nama: "", email: "", telepon: "", pesan: "" };

function validasi(f: Isian): Galat {
  const g: Galat = {};
  if (f.nama.trim().length < 3) g.nama = "Nama minimal 3 karakter.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) g.email = "Format email tidak valid.";
  if (!/^\+?[0-9\s-]{9,16}$/.test(f.telepon.trim())) g.telepon = "Nomor telepon tidak valid (9–16 digit).";
  if (f.pesan.trim().length < 10) g.pesan = "Pesan minimal 10 karakter.";
  return g;
}

const field =
  "w-full rounded-xl border bg-foam px-4 py-3 text-sm outline-none transition focus:border-ocean focus:ring-2 focus:ring-ocean/20";

export default function Contact() {
  const [form, setForm] = useState<Isian>(kosong);
  const [galat, setGalat] = useState<Galat>({});
  const [siap, setSiap] = useState(false);

  const ubah = (k: keyof Isian) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const g = validasi(form);
    setGalat(g);
    setSiap(false);
    if (Object.keys(g).length) return;

    const teks = `Halo ${site.nama}, saya ${form.nama.trim()}.\nEmail: ${form.email.trim()}\nTelepon: ${form.telepon.trim()}\n\nPesan:\n${form.pesan.trim()}`;
    window.open(buildWhatsAppUrl(teks), "_blank", "noopener,noreferrer");
    setSiap(true);
  }

  const borderOf = (k: keyof Isian) => (galat[k] ? "border-red-400" : "border-deep/10");

  return (
    <section id="kontak" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <p className="section-kicker">Kontak</p>
          <h2 className="section-title">Hubungi Kami</h2>
          <p className="mt-4 leading-relaxed text-deep/70">
            Ingin memesan atau bertanya seputar produk? Isi formulir, dan pesan Anda akan dibuka langsung di WhatsApp.
          </p>
          <ul className="mt-8 space-y-5 text-deep/80">
            <li className="flex gap-4"><MessageCircle className="mt-0.5 shrink-0 text-ocean" size={20} />WhatsApp: {site.telepon}</li>
            <li className="flex gap-4"><Mail className="mt-0.5 shrink-0 text-ocean" size={20} />{site.email}</li>
            <li className="flex gap-4"><MapPin className="mt-0.5 shrink-0 text-ocean" size={20} />{site.alamat}</li>
            <li className="flex gap-4"><Clock className="mt-0.5 shrink-0 text-ocean" size={20} />{site.jamOperasional}</li>
          </ul>
          <a href={buildWhatsAppUrl("Halo, saya ingin bertanya tentang produk.")} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
            <Phone size={18} /> Chat WhatsApp
          </a>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-3">
          <form noValidate onSubmit={kirim} className="rounded-2xl bg-white p-8 shadow-soft ring-1 ring-deep/5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm font-semibold">Nama Lengkap</span>
                <input className={`${field} ${borderOf("nama")}`} value={form.nama} onChange={ubah("nama")} placeholder="Masukkan nama lengkap Anda" aria-invalid={!!galat.nama} />
                {galat.nama && <span className="mt-1 block text-xs text-red-600">{galat.nama}</span>}
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">Email</span>
                <input type="email" className={`${field} ${borderOf("email")}`} value={form.email} onChange={ubah("email")} placeholder="nama@email.com" aria-invalid={!!galat.email} />
                {galat.email && <span className="mt-1 block text-xs text-red-600">{galat.email}</span>}
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold">Nomor Telepon</span>
                <input type="tel" className={`${field} ${borderOf("telepon")}`} value={form.telepon} onChange={ubah("telepon")} placeholder="08xx-xxxx-xxxx" aria-invalid={!!galat.telepon} />
                {galat.telepon && <span className="mt-1 block text-xs text-red-600">{galat.telepon}</span>}
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm font-semibold">Pesan</span>
                <textarea rows={5} className={`${field} ${borderOf("pesan")}`} value={form.pesan} onChange={ubah("pesan")} placeholder="Tulis pesan Anda di sini..." aria-invalid={!!galat.pesan} />
                {galat.pesan && <span className="mt-1 block text-xs text-red-600">{galat.pesan}</span>}
              </label>
            </div>
            <button type="submit" className="btn-primary mt-7 w-full justify-center sm:w-auto">
              Kirim via WhatsApp
            </button>
            {siap && (
              <p role="status" className="mt-4 text-sm font-semibold text-ocean">
                Pesan Anda sudah disiapkan. Silakan kirim di jendela WhatsApp yang terbuka.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
