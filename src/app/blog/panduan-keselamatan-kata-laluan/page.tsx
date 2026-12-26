import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panduan Keselamatan Kata Laluan: Lindungi Akaun Anda pada 2026",
  description: "Ketahui cara mencipta kata laluan kuat dan melindungi akaun daripada pelanggaran. Penjana kata laluan percuma dan tips keselamatan.",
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
        <h1 style={s.h1}>Panduan Keselamatan Kata Laluan: Lindungi Akaun Anda pada 2026</h1>
        <p style={s.meta}>Disember 2026 · 7 minit baca</p>

        <h2 style={s.h2}>Mengapa Kebanyakan Kata Laluan Gagal</h2>
        <p style={s.p}>Pada 2026, purata orang menguruskan lebih 100 akaun dalam talian. Pelanggaran data mendedahkan lebih 6 bilion rekod tahun lepas. Vektor serangan paling biasa kekal yang paling mudah: kata laluan yang lemah atau digunakan semula.</p>
        <p style={s.p}>Kata laluan paling biasa masih &quot;123456&quot; dan &quot;password&quot;. Di Malaysia, CyberSecurity Malaysia mengingatkan tentang risiko penggunaan semula kata laluan.</p>

        <h2 style={s.h2}>Kata Laluan Kuat dan Pengurus Kata Laluan</h2>
        <p style={s.p}><Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Penjana Kata Laluan</Link> mencipta kata laluan dengan tiga sifat: panjang (minimum 16 aksara), rawak, dan keunikan.</p>
        <p style={s.p}>Tiada siapa boleh mengingat 100 kata laluan rawak unik. Pengurus kata laluan seperti Bitwarden (percuma) menyimpannya dalam peti besi terenkripsi. Pengesahan dua faktor (2FA) menambah lapisan kedua keselamatan.</p>

        <h2 style={s.h2}>Selepas Pelanggaran Data</h2>
        <p style={s.p}>Jika perkhidmatan yang anda gunakan mengumumkan pelanggaran, tukar kata laluan menggunakan <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Penjana Kata Laluan</Link>. Passkey adalah pengganti kata laluan yang sedang berkembang — kunci kriptografi yang menggunakan biometrik. Sehingga itu, kata laluan kuat unik dan 2FA kekal sebagai standard emas.</p>

        <Link href="/tools/password-generator" style={s.cta}>Cipta Kata Laluan Kuat Percuma →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
