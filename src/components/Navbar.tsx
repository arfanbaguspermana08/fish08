"use client";

import { useEffect, useState } from "react";
import { Fish, Menu, X } from "lucide-react";
import { site } from "@/data/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-foam/90 py-3 shadow-soft backdrop-blur-md" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <a href="/#beranda" className="flex items-center gap-2 text-lg font-extrabold text-deep">
          <Fish className="text-ocean" size={26} />
          {site.nama}
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {site.nav.map((n) => (
            <a
              key={n.href}
              href={`/${n.href}`}
              className="nav-link text-sm font-semibold text-deep/80 transition hover:text-ocean"
            >
              {n.label}
            </a>
          ))}
          <a href="/#kontak" className="btn-primary !px-5 !py-2.5 text-sm">
            Hubungi Kami
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="rounded-full p-2 text-deep transition hover:bg-deep/5 md:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div
        inert={!open}
        className={`overflow-hidden bg-foam transition-all duration-300 md:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-5 pb-6 pt-4">
          {site.nav.map((n) => (
            <a
              key={n.href}
              href={`/${n.href}`}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 font-semibold text-deep transition hover:bg-aqua/15"
            >
              {n.label}
            </a>
          ))}
          <a href="/#kontak" onClick={() => setOpen(false)} className="btn-primary mt-3 justify-center">
            Hubungi Kami
          </a>
        </nav>
      </div>
    </header>
  );
}
