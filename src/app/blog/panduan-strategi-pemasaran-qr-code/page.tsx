import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pemasaran QR Code: Panduan Strategi Lengkap 2026",
  description: "Pelajari cara menggunakan QR code untuk pemasaran. Restoran, kartu nama, kemasan, dan acara — dengan generator gratis.",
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
        <h1 style={s.h1}>Pemasaran QR Code: Panduan Strategi Lengkap 2026</h1>
        <p style={s.meta}>Desember 2026 · 8 menit baca</p>

        <h2 style={s.h2}>Mengapa QR Code Efektif di 2026</h2>
        <p style={s.p}>QR code berubah dari hal baru menjadi kebutuhan selama pandemi, dan di 2026 mereka adalah bagian standar toolkit pemasaran. Setiap kamera smartphone membacanya secara native — tidak perlu aplikasi. Di Indonesia, QRIS (QR Code Indonesian Standard) telah membuat QR code menjadi bagian kehidupan sehari-hari — dari warung kopi hingga mal besar, semua menggunakan QR untuk pembayaran.</p>
        <p style={s.p}>Jembatan instan dari fisik ke digital ini membuat QR code sangat kuat untuk bisnis yang beroperasi di kedua dunia.</p>

        <h2 style={s.h2}>Restoran, Kartu Nama, dan Kemasan</h2>
        <p style={s.p}>Menu digital melalui QR code mengurangi biaya cetak dan memungkinkan pembaruan instan. Buat milik Anda dengan <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Generator QR Code</Link> — butuh 10 detik. Di Indonesia, GrabFood dan GoFood telah membuat pelanggan terbiasa memindai QR untuk memesan.</p>
        <p style={s.p}>QR code di kartu nama menghilangkan entri kontak manual. Hubungkan ke vCard, portofolio, atau halaman booking Anda.</p>
        <p style={s.p}>Brand e-commerce menggunakan QR code pada kemasan untuk nilai pasca-pembelian: instruksi perakitan, video tutorial, registrasi garansi, atau link reorder.</p>

        <h2 style={s.h2}>Acara dan Properti</h2>
        <p style={s.p}>Penyelenggara acara menggunakan QR code untuk check-in, survei feedback, networking, dan aktivasi sponsor. QR code yang mengarah ke formulir penangkapan lead menggantikan pengumpulan kartu nama manual.</p>
        <p style={s.p}>Agen properti menggunakan QR code di papan Dijual, brosur, dan materi open house — menghubungkan ke tur virtual, denah, dan formulir kontak.</p>

        <h2 style={s.h2}>Praktik Terbaik dan Alat Gratis</h2>
        <p style={s.p}>Ukuran penting — QR code minimal 2×2 cm. Tambahkan ajakan bertindak: &quot;Pindai untuk menu&quot;. Selalu tautkan ke halaman yang dioptimasi untuk mobile.</p>
        <p style={s.p}><Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Generator QR Code</Link> membuat QR resolusi tinggi. Unduh PNG untuk digital atau SVG untuk cetak. Pasangkan dengan <Link href="/tools/barcode-generator" style={{ color: "#0D9488" }}>Generator Barcode</Link> untuk inventaris produk.</p>

        <Link href="/tools/qr-code-generator" style={s.cta}>Buat QR Code Gratis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
