import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ghid complet de optimizare a imaginilor pentru web (2026)",
  description: "Invata cum sa optimizezi imaginile pentru site-uri mai rapide. Comprima, redimensioneaza si converteste cu instrumente gratuite.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← Inapoi la Blog</Link>
        <h1 style={s.h1}>Ghid complet de optimizare a imaginilor pentru web (2026)</h1>
        <p style={s.meta}>Decembrie 2026 · 7 min citire</p>

        <h2 style={s.h2}>De ce conteaza optimizarea imaginilor</h2>
        <p style={s.p}>Imaginile reprezinta peste 50% din greutatea totala a unei pagini web medii. Imaginile neoptimizate sunt motivul principal pentru care site-urile se incarca lent si au clasamente slabe in Google.</p>
        <p style={s.p}>Google foloseste Core Web Vitals ca factor de clasament. O pagina care se incarca in 2,5 secunde sau mai putin primeste un scor LCP &quot;Bun&quot;. Peste 4 secunde, esti penalizat.</p>

        <h2 style={s.h2}>Pasii 1-2: Comprima si redimensioneaza</h2>
        <p style={s.p}><Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Compresorul de imagini</Link> reduce dimensiunea fisierelor cu pana la 80% fara pierderi vizibile de calitate.</p>
        <p style={s.p}><Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Redimensionatorul de imagini</Link> scaleaza imaginile la dimensiunile exacte. Pentru imagini de blog, 1200px latime este un maxim bun.</p>

        <h2 style={s.h2}>Pasul 3: Alege formatul corect</h2>
        <p style={s.p}>JPEG este cel mai bun pentru fotografii. PNG pentru grafice cu transparenta. WebP ofera fisiere cu 25-30% mai mici. Foloseste <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Convertorul de format</Link> pentru a comuta intre formate. Fotografiile iPhone HEIC necesita conversie — <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>Convertorul HEIC la JPG</Link> se ocupa de aceasta intr-un singur clic.</p>
        <p style={s.p}>Inainte de a incarca o imagine: este comprimata, redimensionata, in format optim, cu nume descriptiv si text alt? Daca da la toate, imaginea este gata de publicare.</p>

        <Link href="/tools/image-compressor" style={s.cta}>Comprima imaginile tale gratuit →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
