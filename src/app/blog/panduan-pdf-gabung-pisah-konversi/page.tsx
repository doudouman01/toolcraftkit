import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panduan PDF: Cara Gabung, Pisah, Konversi, dan Kompres PDF Gratis",
  description: "Kuasai alur kerja PDF dengan alat gratis. Pelajari cara gabung, pisah, kompres, dan konversi PDF di browser Anda.",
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
        <h1 style={s.h1}>Panduan PDF: Gabung, Pisah, Konversi, dan Kompres</h1>
        <p style={s.meta}>Desember 2026 · 7 menit baca</p>

        <h2 style={s.h2}>Mengapa Alat PDF Penting</h2>
        <p style={s.p}>PDF adalah format dokumen universal — kontrak, faktur, laporan, dan formulir semuanya berbentuk PDF. Namun bekerja dengan PDF bisa frustasi: sulit diedit, sering terlalu besar untuk email, dan menggabungkan atau memisahkan halaman biasanya membutuhkan software mahal.</p>
        <p style={s.p}>Panduan ini menunjukkan cara menangani setiap tugas PDF umum menggunakan alat gratis berbasis browser yang menjaga dokumen Anda tetap privat.</p>

        <h2 style={s.h2}>Gabung dan Pisah PDF</h2>
        <p style={s.p}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> menggabungkan beberapa dokumen menjadi satu PDF. Seret dan lepas file, urutkan ulang dengan menyeret thumbnail, dan unduh PDF gabungan. Semuanya diproses di browser — dokumen Anda tidak pernah meninggalkan perangkat.</p>
        <p style={s.p}><Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>PDF Split</Link> memungkinkan Anda mengekstrak halaman individu atau rentang halaman dan menyimpannya sebagai PDF terpisah.</p>

        <h2 style={s.h2}>Kompres dan Konversi</h2>
        <p style={s.p}><Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>Kompresor PDF</Link> mengurangi ukuran file dengan mengoptimasi gambar yang tertanam. PDF scan 20 MB bisa menyusut menjadi 3 MB tanpa kehilangan kualitas.</p>
        <p style={s.p}><Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>Konverter PDF ke Word</Link> mempertahankan format sambil membuat konten dapat diedit. <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Konverter Word ke PDF</Link> membuat PDF dari dokumen Word — penting untuk dokumen final.</p>

        <h2 style={s.h2}>Buat PDF dari Gambar dan Teks</h2>
        <p style={s.p}><Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Konverter Gambar ke PDF</Link> mengubah foto dokumen dan halaman scan menjadi file PDF. <Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>Konverter Teks ke PDF</Link> membuat PDF dari teks biasa.</p>
        <p style={s.p}>Keamanan penting: kebanyakan alat PDF online mengunggah file ke server mereka. Alat PDF kami memproses semuanya secara lokal di browser menggunakan library JavaScript. File Anda tidak pernah meninggalkan perangkat.</p>

        <Link href="/tools/pdf-merge" style={s.cta}>Gabungkan PDF Anda Gratis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
