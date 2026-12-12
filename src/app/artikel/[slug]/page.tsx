import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { artikel } from "@/data/articles";
import { site } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return artikel.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = artikel.find((x) => x.slug === slug);
  if (!a) return { title: "Artikel tidak ditemukan" };
  return {
    title: a.judul,
    description: a.ringkasan,
    alternates: { canonical: `/artikel/${a.slug}` },
    openGraph: { title: a.judul, description: a.ringkasan, images: [a.gambar] },
  };
}

export default async function ArtikelPage({ params }: Props) {
  const { slug } = await params;
  const a = artikel.find((x) => x.slug === slug);
  if (!a) notFound();

  return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-32">
      <Link href="/#artikel" className="text-sm font-semibold text-ocean hover:underline">
        ← Kembali ke Artikel
      </Link>
      <h1 className="mt-6 text-3xl font-extrabold leading-tight text-deep sm:text-4xl">{a.judul}</h1>
      <p className="mt-4 text-lg leading-relaxed text-deep/70">{a.ringkasan}</p>
      <Image
        src={a.gambar}
        alt={`Ilustrasi: ${a.judul}`}
        width={1200}
        height={900}
        unoptimized
        className="mt-8 h-auto w-full rounded-2xl shadow-soft"
      />
      <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-deep/80">
        {a.isi.map((paragraf, i) => (
          <p key={i}>{paragraf}</p>
        ))}
      </div>
      <div className="mt-12 rounded-2xl bg-sand p-6 sm:p-8">
        <p className="font-bold text-deep">Punya pertanyaan seputar ikan segar?</p>
        <p className="mt-2 text-sm text-deep/70">Tim {site.nama} siap membantu Anda melalui WhatsApp.</p>
        <a
          href={buildWhatsAppUrl("Halo, saya ingin bertanya setelah membaca artikel di website.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-5"
        >
          Tanya via WhatsApp
        </a>
      </div>
    </main>
  );
}
