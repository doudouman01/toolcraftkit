import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cara Membuat Invoice Profesional dalam 5 Menit (Gratis)",
  description: "Panduan langkah demi langkah membuat faktur profesional gratis. Tanpa software — tambahkan logo dan ekspor sebagai PDF.",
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
        <h1 style={s.h1}>Cara Membuat Invoice Profesional dalam 5 Menit (Gratis)</h1>
        <p style={s.meta}>Desember 2026 · 6 menit baca</p>

        <h2 style={s.h2}>Mengapa Invoice Profesional Penting</h2>
        <p style={s.p}>Invoice profesional tidak hanya meminta pembayaran — ia mengkomunikasikan bahwa Anda serius dengan bisnis Anda. Klien yang menerima invoice yang rapi dan terformat dengan baik membayar lebih cepat, lebih percaya kepada Anda, dan lebih mungkin mempekerjakan Anda lagi.</p>
        <p style={s.p}>Di Indonesia, banyak freelancer dan UMKM masih menggunakan format invoice sederhana yang kurang profesional. Masalahnya, kebanyakan software invoicing mengenakan biaya bulanan. Panduan ini menunjukkan cara membuat invoice profesional dalam waktu kurang dari 5 menit, sepenuhnya gratis.</p>

        <h2 style={s.h2}>Elemen Penting dalam Setiap Invoice</h2>
        <p style={s.p}>Sebelum mulai, pastikan invoice Anda mencakup elemen-elemen penting: nama dan informasi kontak bisnis Anda, nama dan alamat klien, nomor invoice unik, tanggal penerbitan dan jatuh tempo pembayaran, daftar rinci layanan atau produk dengan jumlah dan tarif, total yang harus dibayar termasuk pajak, dan metode pembayaran yang diterima. Di Indonesia, jika Anda PKP, sertakan informasi PPN.</p>

        <h2 style={s.h2}>Langkah 1-3: Buka Alat dan Masukkan Detail</h2>
        <p style={s.p}>Buka <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Generator Faktur gratis</Link> — tidak perlu akun, tidak ada software yang perlu diinstal. Alat ini terbuka di browser Anda dan memproses semuanya secara lokal di perangkat Anda.</p>
        <p style={s.p}>Masukkan nama bisnis, alamat, email, dan nomor telepon Anda. Jika Anda memiliki logo, unggah — ini adalah perbedaan terbesar antara invoice amatir dan profesional.</p>
        <p style={s.p}>Masukkan nama perusahaan dan alamat penagihan klien Anda. Mendapatkan detail yang benar penting — jika klien perlu memproses invoice melalui departemen akuntansi, detail yang salah menyebabkan penundaan.</p>

        <h2 style={s.h2}>Langkah 4-6: Rincikan Layanan dan Ekspor PDF</h2>
        <p style={s.p}>Daftarkan setiap layanan sebagai item baris terpisah dengan deskripsi, jumlah, dan harga satuan. Jadilah spesifik — &quot;Desain Website&quot; kurang jelas dibanding &quot;Desain Homepage (desktop + mobile responsif)&quot;.</p>
        <p style={s.p}>Pilih tanggal jatuh tempo — Net 14 atau Net 30 adalah yang paling umum di Indonesia. Tambahkan metode pembayaran yang diterima: transfer bank, QRIS, e-wallet, atau metode lainnya. Instruksi pembayaran yang jelas mengurangi hambatan antara menerima invoice dan mendapatkan bayaran.</p>
        <p style={s.p}>Klik tombol ekspor dan unduh invoice Anda sebagai PDF profesional. File siap diemail, dicetak, atau diunggah ke catatan akuntansi Anda.</p>

        <h2 style={s.h2}>Tips untuk Pembayaran Lebih Cepat</h2>
        <p style={s.p}>Kirim invoice segera setelah mengirim pekerjaan. Sertakan catatan terima kasih singkat. Follow up dengan sopan pada tanggal jatuh tempo. Pasangkan invoice dengan <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Generator Template Kontrak</Link> untuk memformalisasi perjanjian. Gunakan <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> untuk menggabungkan invoice dengan ringkasan proyek.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>Buat Invoice Gratis Sekarang →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
