import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panduan Lengkap Optimasi Gambar untuk Web (2026)",
  description: "Pelajari cara mengoptimasi gambar untuk website yang lebih cepat. Kompres, resize, dan konversi format dengan alat gratis.",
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
        <h1 style={s.h1}>Panduan Lengkap Optimasi Gambar untuk Web (2026)</h1>
        <p style={s.meta}>Desember 2026 · 7 menit baca</p>

        <h2 style={s.h2}>Mengapa Optimasi Gambar Penting</h2>
        <p style={s.p}>Gambar menyumbang lebih dari 50% berat total rata-rata halaman web. Gambar yang tidak dioptimasi adalah alasan utama website lambat, peringkat rendah di Google, dan kehilangan pengunjung. Di Indonesia, kecepatan internet bervariasi — optimasi gambar sangat penting untuk menjangkau pengguna di seluruh nusantara.</p>
        <p style={s.p}>Google menggunakan Core Web Vitals sebagai faktor peringkat. Halaman yang memuat dalam 2,5 detik atau kurang mendapat skor LCP &quot;Baik&quot;. Di atas 4 detik, Anda dihukum. Mengoptimasi gambar adalah cara tercepat untuk meningkatkan LCP tanpa menyentuh kode Anda.</p>

        <h2 style={s.h2}>Langkah 1: Kompres Gambar Anda</h2>
        <p style={s.p}>Kompresi mengurangi ukuran file tanpa mengubah kualitas gambar secara terlihat. <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Kompresor Gambar</Link> menggunakan algoritma pintar untuk menghapus metadata yang tidak perlu sambil menjaga gambar terlihat identik. Kebanyakan foto bisa dikompres 60-80% tanpa kehilangan kualitas yang terlihat.</p>

        <h2 style={s.h2}>Langkah 2-3: Resize dan Pilih Format yang Tepat</h2>
        <p style={s.p}>Mengunggah foto 4000×3000 piksel untuk area tampilan 800×600 membuang bandwidth. <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link> mengubah ukuran gambar ke dimensi yang tepat. Untuk gambar blog, 1200px lebar adalah maksimum yang baik.</p>
        <p style={s.p}>JPEG terbaik untuk foto. PNG terbaik untuk grafik dengan transparansi. WebP menawarkan file 25-30% lebih kecil dengan kualitas serupa. Gunakan <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Konverter Format Gambar</Link> untuk beralih antar format. Di 2026, WebP adalah pilihan optimal untuk konten web.</p>

        <h2 style={s.h2}>Kasus Khusus dan Checklist Optimasi</h2>
        <p style={s.p}>Foto iPhone dalam format HEIC perlu dikonversi — <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>Konverter HEIC ke JPG</Link> menangani ini dalam satu klik. File SVG untuk ikon perlu dikonversi ke PNG menggunakan <Link href="/tools/svg-to-png" style={{ color: "#0D9488" }}>Konverter SVG ke PNG</Link>.</p>
        <p style={s.p}>Sebelum mengunggah gambar: Apakah sudah dikompres? Sudah diukur ulang? Format optimal? Nama file deskriptif? Ada alt text? Jika ya untuk semua, gambar siap dipublikasikan.</p>

        <Link href="/tools/image-compressor" style={s.cta}>Kompres Gambar Anda Gratis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
