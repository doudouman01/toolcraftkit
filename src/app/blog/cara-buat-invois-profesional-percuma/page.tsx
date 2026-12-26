import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cara Membuat Invois Profesional dalam 5 Minit (Percuma)",
  description: "Panduan langkah demi langkah membuat invois profesional percuma. Tanpa perisian — tambah logo dan eksport sebagai PDF.",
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
        <h1 style={s.h1}>Cara Membuat Invois Profesional dalam 5 Minit (Percuma)</h1>
        <p style={s.meta}>Disember 2026 · 6 minit baca</p>

        <h2 style={s.h2}>Mengapa Invois Profesional Penting</h2>
        <p style={s.p}>Invois profesional bukan sekadar meminta bayaran — ia mengkomunikasikan bahawa anda serius dengan perniagaan anda. Klien yang menerima invois yang kemas dan terformat dengan baik membayar lebih cepat dan lebih dipercayai.</p>
        <p style={s.p}>Di Malaysia, banyak freelancer dan PKS masih menggunakan format invois ringkas. Kebanyakan perisian invois mengenakan yuran bulanan. Panduan ini menunjukkan cara membuat invois profesional dalam masa kurang dari 5 minit, sepenuhnya percuma.</p>

        <h2 style={s.h2}>Elemen Penting dan Langkah-langkah</h2>
        <p style={s.p}>Pastikan invois anda merangkumi: nama perniagaan dan maklumat hubungan, nama dan alamat klien, nombor invois unik, tarikh pengeluaran dan tarikh akhir bayaran, senarai perkhidmatan terperinci, jumlah keseluruhan termasuk SST jika berkenaan, dan kaedah pembayaran yang diterima.</p>
        <p style={s.p}>Buka <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Penjana Invois percuma</Link> — tiada akaun diperlukan. Masukkan butiran perniagaan anda, maklumat klien, dan perincikan perkhidmatan anda. Eksport sebagai PDF.</p>

        <h2 style={s.h2}>Tips untuk Bayaran Lebih Cepat</h2>
        <p style={s.p}>Hantar invois serta-merta selepas menghantar kerja. Sertakan nota terima kasih ringkas. Ikuti secara sopan pada tarikh akhir. Pasangkan invois dengan <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Penjana Templat Kontrak</Link>. Gunakan <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> untuk menggabungkan invois dengan ringkasan projek. Di Malaysia, terima pembayaran melalui DuitNow, perbankan dalam talian atau e-dompet untuk kemudahan klien.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>Cipta Invois Percuma Sekarang →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
