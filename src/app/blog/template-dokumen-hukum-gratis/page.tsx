import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 Template Dokumen Hukum Gratis untuk Usaha Kecil",
  description: "Buat dokumen hukum penting — kebijakan privasi, syarat layanan, NDA, dan disclaimer — gratis dan dalam hitungan menit.",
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
        <h1 style={s.h1}>7 Template Dokumen Hukum Gratis yang Dibutuhkan Setiap Usaha Kecil</h1>
        <p style={s.meta}>Desember 2026 · 7 menit baca</p>

        <h2 style={s.h2}>Mengapa Dokumen Hukum Penting</h2>
        <p style={s.p}>Menjalankan usaha kecil tanpa dokumen hukum yang tepat berisiko tinggi. Menyewa pengacara untuk menyusun dokumen khusus bisa menghabiskan jutaan rupiah. Di Indonesia, UU Perlindungan Data Pribadi (UU PDP) mulai berlaku, menambah kebutuhan dokumen privasi yang proper.</p>
        <p style={s.p}>Generator dokumen hukum gratis menjembatani kesenjangan ini: menghasilkan template profesional yang dapat disesuaikan dalam hitungan menit.</p>

        <h2 style={s.h2}>1-3. Kebijakan Privasi, Syarat Layanan, dan NDA</h2>
        <p style={s.p}><Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Generator Kebijakan Privasi</Link> membuat kebijakan berdasarkan praktik pengumpulan data Anda. Di Indonesia, UU PDP mengharuskan transparansi tentang data yang dikumpulkan.</p>
        <p style={s.p}><Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>Generator Syarat Layanan</Link> menghasilkan dokumen yang membatasi tanggung jawab Anda dan melindungi kekayaan intelektual.</p>
        <p style={s.p}><Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>Generator NDA</Link> membuat perjanjian kerahasiaan dengan ketentuan yang dapat disesuaikan — penting untuk freelancer yang bekerja dengan subkontraktor.</p>

        <h2 style={s.h2}>4-7. Disclaimer, GDPR, Kontrak, dan Pengungkapan AI</h2>
        <p style={s.p}><Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Generator Disclaimer</Link> mencakup disclaimer umum, afiliasi, dan spesifik industri.</p>
        <p style={s.p}><Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>Generator Permintaan GDPR</Link> membuat template respons untuk permintaan data dari pelanggan Eropa — penting jika Anda melayani klien internasional.</p>
        <p style={s.p}><Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Generator Template Kontrak</Link> membuat kontrak freelance dengan cakupan, syarat pembayaran, dan klausul IP yang jelas.</p>
        <p style={s.p}><Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>Generator Pengungkapan AI</Link> membuat pernyataan tentang penggunaan AI dalam bisnis Anda — transparansi yang semakin diharapkan oleh klien.</p>

        <h2 style={s.h2}>Kapan Harus Konsultasi Pengacara Sungguhan</h2>
        <p style={s.p}>Generator gratis adalah titik awal yang sangat baik, tetapi tidak menggantikan nasihat hukum untuk situasi yang rumit. Konsultasikan pengacara untuk masalah kekayaan intelektual yang kompleks, sengketa ketenagakerjaan, atau kontrak internasional. Untuk dokumen dasar yang dibutuhkan setiap usaha kecil, generator gratis membawa Anda 90% dari perjalanan tanpa biaya.</p>

        <Link href="/tools/privacy-policy-generator" style={s.cta}>Buat Kebijakan Privasi Gratis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
