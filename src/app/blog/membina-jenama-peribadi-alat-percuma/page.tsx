import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cara Membina Jenama Peribadi Dalam Talian dengan Alat Percuma (2026)",
  description: "Bina jenama peribadi anda dengan alat percuma — logo, kod QR, tandatangan emel, resume dan kandungan media sosial.",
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
        <h1 style={s.h1}>Cara Membina Jenama Peribadi Dalam Talian dengan Alat Percuma (2026)</h1>
        <p style={s.meta}>Disember 2026 · 8 minit baca</p>

        <h2 style={s.h2}>Mengapa Jenama Peribadi Penting</h2>
        <p style={s.p}>Jenama peribadi anda adalah apa yang orang jumpa apabila mereka mencari nama anda. Pada 2026, ini lebih penting dari sebelumnya. Di Malaysia, LinkedIn dan Instagram adalah platform utama untuk jenama profesional.</p>
        <p style={s.p}>Kehadiran dalam talian yang konsisten dan profesional membezakan anda daripada pesaing — dan anda boleh membinanya tanpa pereka atau bajet pemasaran.</p>

        <h2 style={s.h2}>Tandatangan Emel, Favicon, dan Visual</h2>
        <p style={s.p}><Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>Penjana Tandatangan Emel</Link> mencipta tandatangan HTML yang berfungsi di Gmail dan Outlook. <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>Penjana Favicon</Link> mencipta semua saiz ikon yang diperlukan.</p>
        <p style={s.p}><Link href="/tools/color-palette" style={{ color: "#0D9488" }}>Penjana Palet Warna</Link> menetapkan warna jenama. <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Pengubah Saiz Imej</Link> mencipta saiz khusus platform. <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Pembuang Latar Belakang</Link> memberikan foto anda latar belakang bersih.</p>

        <h2 style={s.h2}>Resume, QR Code, dan Media Sosial</h2>
        <p style={s.p}><Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Pembina Resume</Link> mencipta resume profesional. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Kod QR</Link> pada kad perniagaan menghubungkan ke portfolio anda.</p>
        <p style={s.p}><Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Penjana Hashtag</Link> mencari hashtag yang relevan. <Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>Penjana Tandatangan</Link> mencipta tandatangan digital profesional. Konsistensi adalah strategi — warna yang sama, foto yang sama, nada profesional yang sama di setiap platform.</p>

        <Link href="/tools/email-signature-generator" style={s.cta}>Cipta Tandatangan Emel Percuma →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
