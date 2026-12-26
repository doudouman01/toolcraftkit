import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cara Membangun Merek Pribadi Online dengan Alat Gratis (2026)",
  description: "Bangun merek pribadi Anda dengan alat gratis — logo, QR code, tanda tangan email, resume, dan konten media sosial.",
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
        <h1 style={s.h1}>Cara Membangun Merek Pribadi Online dengan Alat Gratis (2026)</h1>
        <p style={s.meta}>Desember 2026 · 8 menit baca</p>

        <h2 style={s.h2}>Mengapa Merek Pribadi Penting</h2>
        <p style={s.p}>Merek pribadi Anda adalah apa yang orang temukan ketika mereka mencari nama Anda. Di tahun 2026, ini lebih penting dari sebelumnya — manajer perekrutan, klien, dan kolaborator semua mencari Anda di Google sebelum menghubungi.</p>
        <p style={s.p}>Di Indonesia, LinkedIn dan Instagram adalah platform utama untuk personal branding profesional. Kehadiran online yang konsisten dan profesional membedakan Anda dari kompetitor — dan Anda bisa membangunnya tanpa desainer atau budget marketing.</p>

        <h2 style={s.h2}>Tanda Tangan Email dan Favicon</h2>
        <p style={s.p}><Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>Generator Tanda Tangan Email</Link> membuat tanda tangan HTML yang bekerja di Gmail, Outlook, dan semua klien email utama. Butuh 2 menit dan langsung meningkatkan setiap pesan yang Anda kirim.</p>
        <p style={s.p}><Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>Favicon Generator</Link> membuat semua ukuran ikon yang dibutuhkan website Anda dari satu gambar.</p>

        <h2 style={s.h2}>Konten Visual dan Foto Profil</h2>
        <p style={s.p}>Gunakan <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>Generator Palet Warna</Link> untuk menetapkan warna merek. <Link href="/tools/font-generator" style={{ color: "#0D9488" }}>Font Generator</Link> membantu membuat gaya teks yang khas untuk posting media sosial.</p>
        <p style={s.p}><Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link> membuat ukuran spesifik platform. <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Background Remover</Link> memberikan foto Anda latar belakang transparan yang bersih.</p>

        <h2 style={s.h2}>Resume, QR Code, dan Media Sosial</h2>
        <p style={s.p}><Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Resume Builder</Link> membuat resume ATS-friendly. Gabungkan karya terbaik Anda menjadi portofolio menggunakan <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link>.</p>
        <p style={s.p}><Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Code</Link> di kartu nama menghubungkan ke portofolio atau halaman booking Anda. <Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Hashtag Generator</Link> menemukan hashtag relevan. <Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>Signature Generator</Link> membuat tanda tangan digital profesional untuk kontrak.</p>

        <h2 style={s.h2}>Konsistensi adalah Strategi</h2>
        <p style={s.p}>Benang merah dari semua langkah adalah konsistensi. Warna yang sama, foto yang sama, format nama yang sama, nada profesional yang sama — di setiap platform dan setiap dokumen. Personal branding bukan tentang menjadi mencolok; ini tentang menjadi dikenali dan dapat diandalkan. Alat gratis ini membuat konsistensi itu dapat dicapai tanpa mengeluarkan uang untuk desainer.</p>

        <Link href="/tools/email-signature-generator" style={s.cta}>Buat Tanda Tangan Email Gratis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
