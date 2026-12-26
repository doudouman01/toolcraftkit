import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "10 Alat AI Percuma yang Diperlukan Setiap Freelancer pada 2026",
  description: "Temui 10 alat AI percuma yang menjimatkan masa freelancer setiap minggu. Penulisan, invois, penyuntingan imej dan banyak lagi.",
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
        <h1 style={s.h1}>10 Alat AI Percuma yang Diperlukan Setiap Freelancer pada 2026</h1>
        <p style={s.meta}>Disember 2026 · 8 minit baca</p>

        <h2 style={s.h2}>Mengapa Freelancer Perlu Alat AI</h2>
        <p style={s.p}>Menjadi freelancer pada tahun 2026 bermakna memainkan pelbagai peranan serentak — penulis, pereka, akauntan, pemasar dan pengurus projek. Alat berkuasa AI kini mengendalikan bahagian berulang setiap peranan, membebaskan anda untuk fokus pada kerja kreatif yang sebenarnya dibayar oleh klien anda.</p>
        <p style={s.p}>Di Malaysia, ekonomi gig berkembang pesat dengan platform seperti Upwork, Fiverr dan platform tempatan. Alat yang cekap memberikan kelebihan daya saing. Yang terbaik, alat ini tidak memerlukan langganan bulanan — setiap ringgit yang anda jimat kekal di dalam poket anda.</p>

        <h2 style={s.h2}>1-5. Alat Utama untuk Freelancer</h2>
        <p style={s.p}><Link href="/tools/ai-content-rewriter" style={{ color: "#0D9488" }}>Penulis Semula Kandungan AI</Link> mengambil draf anda dan mencadangkan frasa yang lebih bersih dan pilihan perkataan yang lebih baik. <Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>Penjana Prompt AI</Link> membantu anda membuat prompt terperinci untuk sebarang tugas.</p>
        <p style={s.p}><Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Penjana Invois</Link> mencipta invois berjenama dalam beberapa saat — tambah logo, perincikan perkhidmatan dan eksport sebagai PDF.</p>
        <p style={s.p}><Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Pemampat Imej</Link> mengurangkan saiz fail sehingga 80%. <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Penjana Kata Laluan</Link> mencipta kata laluan yang kuat dan unik untuk setiap akaun.</p>

        <h2 style={s.h2}>6-10. Alat Tambahan Penting</h2>
        <p style={s.p}><Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Penjana Kod QR</Link> menukarkan sebarang URL menjadi kod yang boleh diimbas. <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> menggabungkan pelbagai dokumen menjadi satu PDF profesional.</p>
        <p style={s.p}><Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Pembina Resume</Link> mencipta resume ATS-friendly. <Link href="/tools/text-compare" style={{ color: "#0D9488" }}>Perbandingan Teks</Link> menonjolkan setiap perbezaan antara dua versi dokumen.</p>
        <p style={s.p}><Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>Penjana Pendedahan AI</Link> mencipta kenyataan profesional yang menerangkan bagaimana AI digunakan dalam hasil kerja anda. Ketelusan membina kepercayaan.</p>

        <h2 style={s.h2}>Mengapa Alat Percuma Penting</h2>
        <p style={s.p}>Langganan bertambah cepat. Alat RM40/bulan di sini, perkhidmatan RM80/bulan di sana — sebelum anda sedar, kos overhed memakan margin anda. Alat percuma tanpa akaun membolehkan anda bekerja dengan cekap tanpa beban bulanan. 10 alat ini meliputi tugas teras yang memakan masa freelancer: menulis, reka bentuk, dokumen, keselamatan dan komunikasi klien.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>Cuba Penjana Invois Percuma →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
