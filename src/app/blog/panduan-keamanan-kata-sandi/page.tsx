import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panduan Keamanan Kata Sandi: Lindungi Akun Anda di 2026",
  description: "Pelajari cara membuat kata sandi kuat dan melindungi akun dari peretasan. Generator kata sandi gratis dan tips keamanan.",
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
        <h1 style={s.h1}>Panduan Keamanan Kata Sandi: Lindungi Akun Anda di 2026</h1>
        <p style={s.meta}>Desember 2026 · 7 menit baca</p>

        <h2 style={s.h2}>Mengapa Kebanyakan Kata Sandi Gagal</h2>
        <p style={s.p}>Di tahun 2026, rata-rata orang mengelola lebih dari 100 akun online. Pelanggaran data mengekspos lebih dari 6 miliar catatan tahun lalu, dan vektor serangan paling umum tetap yang paling sederhana: kata sandi yang lemah atau digunakan ulang.</p>
        <p style={s.p}>Kata sandi paling umum masih &quot;123456&quot;, &quot;password&quot;, dan &quot;qwerty&quot; — bisa diretas dalam waktu kurang dari satu detik. Di Indonesia, kasus kebocoran data semakin meningkat, dan BSSN (Badan Siber dan Sandi Negara) terus mengingatkan pentingnya kata sandi yang kuat.</p>

        <h2 style={s.h2}>Apa yang Membuat Kata Sandi Kuat</h2>
        <p style={s.p}><Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Generator Kata Sandi</Link> membuat kata sandi dengan tiga properti penting: panjang (minimal 16 karakter), keacakan (tanpa kata kamus, nama, atau pola), dan keunikan (tidak pernah digunakan ulang). Kata sandi acak 16 karakter dengan huruf besar, huruf kecil, angka, dan simbol memiliki sekitar 10^30 kemungkinan kombinasi.</p>

        <h2 style={s.h2}>Password Manager dan Autentikasi Dua Faktor</h2>
        <p style={s.p}>Tidak ada yang bisa mengingat 100 kata sandi acak unik. Itulah mengapa password manager ada. Bitwarden (gratis), 1Password, atau manager bawaan Chrome menyimpan kata sandi dalam brankas terenkripsi dan mengisinya secara otomatis.</p>
        <p style={s.p}>Bahkan kata sandi terkuat bisa dikompromikan jika layanan itu sendiri dilanggar. 2FA menambahkan lapisan kedua — aktifkan di setiap akun yang mendukungnya, terutama email, perbankan, dan media sosial.</p>

        <h2 style={s.h2}>Setelah Pelanggaran Data dan Masa Depan Passkey</h2>
        <p style={s.p}>Jika layanan yang Anda gunakan mengumumkan pelanggaran data, segera bertindak: ganti kata sandi menggunakan <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Generator Kata Sandi</Link>. Jika menggunakan kata sandi yang sama di tempat lain, ganti semuanya. Periksa haveibeenpwned.com.</p>
        <p style={s.p}>Passkey adalah pengganti kata sandi yang sedang berkembang — kunci kriptografi yang tersimpan di perangkat Anda dan mengautentikasi menggunakan biometrik. Google, Apple, dan Microsoft sudah mendukung passkey. Sampai saat itu, kata sandi kuat unik plus 2FA tetap menjadi standar emas.</p>

        <Link href="/tools/password-generator" style={s.cta}>Buat Kata Sandi Kuat Gratis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
