import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "10 Alat AI Gratis yang Dibutuhkan Setiap Freelancer di 2026",
  description: "Temukan 10 alat AI gratis yang menghemat waktu freelancer setiap minggu. Penulisan, faktur, edit gambar, dan lainnya.",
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
        <h1 style={s.h1}>10 Alat AI Gratis yang Dibutuhkan Setiap Freelancer di 2026</h1>
        <p style={s.meta}>Desember 2026 · 8 menit baca</p>

        <h2 style={s.h2}>Mengapa Freelancer Butuh Alat AI</h2>
        <p style={s.p}>Menjadi freelancer di tahun 2026 berarti menjalankan banyak peran sekaligus — penulis, desainer, akuntan, pemasar, dan manajer proyek. Alat bertenaga AI kini menangani bagian-bagian yang berulang dari setiap peran, membebaskan Anda untuk fokus pada pekerjaan kreatif yang sebenarnya dibayar oleh klien Anda.</p>
        <p style={s.p}>Di Indonesia, ekonomi gig berkembang pesat dengan jutaan freelancer di platform seperti Sribulancer, Projects.co.id, dan Upwork. Alat yang efisien memberikan keunggulan kompetitif di pasar yang semakin ramai. Kabar baiknya, alat-alat ini tidak memerlukan langganan bulanan — setiap rupiah yang Anda hemat adalah rupiah yang tetap di kantong Anda.</p>

        <h2 style={s.h2}>1-3. Penulis Ulang Konten AI, Generator Prompt, dan Generator Faktur</h2>
        <p style={s.p}>Setiap penulis freelance tahu rasa frustasi ketika draf pertama belum sempurna. <Link href="/tools/ai-content-rewriter" style={{ color: "#0D9488" }}>Penulis Ulang Konten AI</Link> mengambil draf Anda dan menyarankan frasa yang lebih bersih, kalimat yang lebih ringkas, dan pilihan kata yang lebih baik. Alat ini tidak menggantikan suara Anda — ia mempertajamnya.</p>
        <p style={s.p}><Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>Generator Prompt AI</Link> membantu Anda membuat prompt yang terstruktur dan detail untuk tugas apa pun — posting blog, kampanye email, atau proposal klien.</p>
        <p style={s.p}><Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Generator Faktur</Link> membuat faktur yang rapi dan bermerek dalam hitungan detik — tambahkan logo, rincikan layanan, atur syarat pembayaran, dan ekspor sebagai PDF. Di Indonesia, faktur yang profesional sangat penting untuk pembayaran tepat waktu, terutama saat bekerja dengan klien korporat.</p>

        <h2 style={s.h2}>4-6. Kompresor Gambar, Generator Kata Sandi, dan Generator QR Code</h2>
        <p style={s.p}>File gambar yang besar memperlambat website dan menyumbat lampiran email. <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Kompresor Gambar</Link> mengurangi ukuran file hingga 80% tanpa kehilangan kualitas yang terlihat. Pemrosesan batch memungkinkan Anda mengompresi seluruh folder sekaligus.</p>
        <p style={s.p}>Freelancer mengelola puluhan akun klien, dan menggunakan ulang kata sandi adalah bom waktu. <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Generator Kata Sandi</Link> membuat kata sandi yang kuat dan unik untuk setiap akun.</p>
        <p style={s.p}>Kartu nama, portofolio cetak, materi acara — <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Generator QR Code</Link> mengubah URL apa pun menjadi kode yang dapat dipindai. Tambahkan link portofolio Anda ke kartu nama atau link Calendly ke brosur.</p>

        <h2 style={s.h2}>7-10. PDF Merge, Resume Builder, Perbandingan Teks, dan Pengungkapan AI</h2>
        <p style={s.p}>Klien menginginkan satu file yang rapi, bukan lima lampiran. <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> menggabungkan beberapa dokumen menjadi satu PDF profesional. Semua diproses di browser Anda — dokumen Anda tidak pernah meninggalkan perangkat.</p>
        <p style={s.p}><Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Resume Builder</Link> membuat resume yang rapi dan ATS-friendly yang menyoroti pengalaman freelance Anda.</p>
        <p style={s.p}><Link href="/tools/text-compare" style={{ color: "#0D9488" }}>Perbandingan Teks</Link> menyoroti setiap perbedaan antara dua versi dokumen — tidak perlu lagi membaca baris per baris.</p>
        <p style={s.p}><Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>Generator Pengungkapan AI</Link> membuat pernyataan profesional yang menjelaskan bagaimana AI digunakan dalam deliverable Anda. Transparansi membangun kepercayaan.</p>

        <h2 style={s.h2}>Mengapa Alat Gratis Penting untuk Freelancer</h2>
        <p style={s.p}>Langganan bertambah cepat. Alat Rp150.000/bulan di sini, layanan Rp300.000/bulan di sana — sebelum Anda sadar, biaya overhead memakan margin Anda. Alat gratis tanpa perlu akun memungkinkan Anda bekerja efisien tanpa beban bulanan. 10 alat ini mencakup tugas inti yang memakan waktu freelancer: menulis, desain, dokumen, keamanan, dan komunikasi klien.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>Coba Generator Faktur Gratis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
