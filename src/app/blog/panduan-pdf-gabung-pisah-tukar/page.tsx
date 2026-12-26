import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panduan PDF: Cara Gabung, Pisah, Tukar, dan Mampat PDF Percuma",
  description: "Kuasai aliran kerja PDF dengan alat percuma. Gabung, pisah, mampat dan tukar PDF — semua dalam pelayar anda.",
};

export default function Page() {
  const s = {
    page: { maxWidth: 720, margin: "0 auto", padding: "32px 20px 60px" } as const,
    h1: { fontSize: 26, fontWeight: 700, color: "#1C1917", marginBottom: 8, lineHeight: 1.3 } as const,
    meta: { fontSize: 13, color: "#A8A29E", marginBottom: 28 } as const,
    h2: { fontSize: 19, fontWeight: 600, color: "#1C1917", marginTop: 32, marginBottom: 10 } as const,
    p: { fontSize: 15, color: "#44403C", lineHeight: 1.8, marginBottom: 14 } as const,
    cta: { display: "inline-block", background: "#0D9488", color: "#fff", borderRadius: 8, padding: "12px 24px", fontSize: 15, fontWeight: 600, textDecoration: "none", marginTop: 8, marginBottom: 8 } as const,
  };

  return (
    <>
      <Header />
      <main style={s.page}>
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← Kembali ke Blog</Link>
        <h1 style={s.h1}>Panduan PDF: Gabung, Pisah, Tukar, dan Mampat</h1>
        <p style={s.meta}>Disember 2026 · 7 minit baca</p>

        <h2 style={s.h2}>Mengapa Alat PDF Penting</h2>
        <p style={s.p}>PDF adalah format dokumen universal. Bekerja dengannya boleh mengecewakan — sukar diedit, sering terlalu besar untuk emel, dan menggabungkan halaman memerlukan perisian mahal.</p>
        <p style={s.p}>Panduan ini menunjukkan cara mengendalikan tugas PDF biasa menggunakan alat percuma berasaskan pelayar yang menjaga dokumen anda peribadi.</p>

        <h2 style={s.h2}>Gabung dan Pisah PDF</h2>
        <p style={s.p}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> menggabungkan pelbagai dokumen menjadi satu PDF. Semua diproses dalam pelayar anda.</p>
        <p style={s.p}><Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>PDF Split</Link> membolehkan anda mengekstrak halaman individu. <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>Pemampat PDF</Link> mengurangkan saiz fail.</p>

        <h2 style={s.h2}>Tukar dan Cipta PDF</h2>
        <p style={s.p}><Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>Penukar PDF ke Word</Link> memelihara pemformatan. <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Penukar Word ke PDF</Link> mencipta PDF yang boleh dibaca secara universal.</p>
        <p style={s.p}><Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Penukar Imej ke PDF</Link> menukar foto dokumen menjadi fail PDF. <Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>Penukar Teks ke PDF</Link> mencipta PDF dari teks biasa. Keselamatan: alat kami memproses semuanya secara tempatan dalam pelayar anda.</p>

        <Link href="/tools/pdf-merge" style={s.cta}>Gabungkan PDF Anda Percuma →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
