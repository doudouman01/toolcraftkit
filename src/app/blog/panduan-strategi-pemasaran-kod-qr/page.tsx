import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pemasaran Kod QR: Panduan Strategi Lengkap 2026",
  description: "Ketahui cara menggunakan kod QR untuk pemasaran. Restoran, kad perniagaan, pembungkusan dan acara — dengan penjana percuma.",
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
        <h1 style={s.h1}>Pemasaran Kod QR: Panduan Strategi Lengkap 2026</h1>
        <p style={s.meta}>Disember 2026 · 8 minit baca</p>

        <h2 style={s.h2}>Mengapa Kod QR Berkesan di 2026</h2>
        <p style={s.p}>Kod QR berubah dari perkara baharu kepada keperluan. Di Malaysia, DuitNow QR dan e-dompet telah menjadikan kod QR sebahagian daripada kehidupan harian — dari gerai nasi lemak hingga pusat membeli-belah, semua menggunakan QR untuk pembayaran.</p>
        <p style={s.p}>Jambatan segera dari fizikal ke digital ini menjadikan kod QR sangat berkuasa untuk perniagaan yang beroperasi di kedua-dua dunia.</p>

        <h2 style={s.h2}>Restoran, Kad Perniagaan, dan Acara</h2>
        <p style={s.p}>Menu digital melalui kod QR mengurangkan kos percetakan. Cipta milik anda dengan <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Penjana Kod QR</Link>. Kod QR pada kad perniagaan menghapuskan kemasukan kenalan secara manual.</p>
        <p style={s.p}>Pengelola acara menggunakan kod QR untuk daftar masuk, maklum balas dan rangkaian. Ejen hartanah menggunakannya pada papan tanda dan brosur.</p>

        <h2 style={s.h2}>Amalan Terbaik</h2>
        <p style={s.p}>Saiz minimum 2×2 cm. Tambah seruan tindakan: &quot;Imbas untuk menu&quot;. Pautan sentiasa ke halaman yang dioptimumkan untuk mudah alih.</p>
        <p style={s.p}><Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Penjana Kod QR</Link> mencipta kod resolusi tinggi. Muat turun PNG untuk digital atau SVG untuk cetakan.</p>

        <Link href="/tools/qr-code-generator" style={s.cta}>Cipta Kod QR Percuma →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
