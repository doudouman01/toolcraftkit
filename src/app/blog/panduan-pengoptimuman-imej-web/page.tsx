import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panduan Lengkap Pengoptimuman Imej untuk Web (2026)",
  description: "Ketahui cara mengoptimumkan imej untuk laman web yang lebih pantas. Mampat, ubah saiz dan tukar format dengan alat percuma.",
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
        <h1 style={s.h1}>Panduan Lengkap Pengoptimuman Imej untuk Web (2026)</h1>
        <p style={s.meta}>Disember 2026 · 7 minit baca</p>

        <h2 style={s.h2}>Mengapa Pengoptimuman Imej Penting</h2>
        <p style={s.p}>Imej menyumbang lebih 50% berat keseluruhan purata halaman web. Imej yang tidak dioptimumkan adalah sebab utama laman web lambat dan kedudukan rendah di Google. Di Malaysia, kelajuan internet berbeza — pengoptimuman imej sangat penting untuk menjangkau pengguna di seluruh negara.</p>
        <p style={s.p}>Google menggunakan Core Web Vitals sebagai faktor kedudukan. Halaman yang dimuatkan dalam 2.5 saat atau kurang mendapat skor LCP &quot;Baik&quot;. Melebihi 4 saat, kedudukan anda terjejas.</p>

        <h2 style={s.h2}>Langkah 1-2: Mampat dan Ubah Saiz</h2>
        <p style={s.p}><Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Pemampat Imej</Link> mengurangkan saiz fail sehingga 80% tanpa kehilangan kualiti. Pemprosesan kelompok membolehkan anda memampatkan keseluruhan folder sekaligus.</p>
        <p style={s.p}><Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Pengubah Saiz Imej</Link> menukar imej kepada dimensi yang tepat. Untuk imej blog, 1200px lebar adalah maksimum yang baik.</p>

        <h2 style={s.h2}>Langkah 3: Pilih Format yang Tepat</h2>
        <p style={s.p}>JPEG terbaik untuk fotografi. PNG terbaik untuk grafik dengan ketelusan. WebP menawarkan fail 25-30% lebih kecil. Gunakan <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Penukar Format Imej</Link> untuk bertukar antara format. Foto iPhone HEIC perlu ditukar — <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>Penukar HEIC ke JPG</Link> mengendalikan ini dalam satu klik.</p>

        <Link href="/tools/image-compressor" style={s.cta}>Mampatkan Imej Anda Percuma →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
