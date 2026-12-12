import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.nama} | Ikan Segar & Hasil Laut Berkualitas`,
    template: `%s | ${site.nama}`,
  },
  description: site.deskripsi,
  keywords: ["ikan segar", "hasil laut", "ikan tuna", "ikan salmon", "ikan kakap", "ikan kerapu"],
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: site.nama,
    description: site.deskripsi,
    url: site.url,
    siteName: site.nama,
    locale: "id_ID",
    type: "website",
    images: [{ url: "/images/og-image.png", width: 1200, height: 900, alt: site.nama }],
  },
};

export const viewport: Viewport = {
  themeColor: "#073B4C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body className="font-sans">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
