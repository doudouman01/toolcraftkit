import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sådan opbygger du et personligt brand online med gratis værktøjer (2026)",
  description: "Byg dit personlige brand med gratis værktøjer — logo, QR-koder, e-mailsignatur, CV og indhold til sociale medier.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← Tilbage til Blog</Link>
        <h1 style={s.h1}>Sådan opbygger du et personligt brand online med gratis værktøjer (2026)</h1>
        <p style={s.meta}>December 2026 · 8 min læsetid</p>

        <h2 style={s.h2}>Hvorfor personligt brand er vigtigt</h2>
        <p style={s.p}>Dit personlige brand er, hvad folk finder, når de søger på dit navn. I 2026 googler rekrutterere, kunder og samarbejdspartnere dig, før de rækker ud. At opbygge en professionel online tilstedeværelse kræver hverken designer, udvikler eller marketingbudget.</p>

        <h2 style={s.h2}>Trin 1-3: E-mailsignatur, favicon og visuelt indhold</h2>
        <p style={s.p}><Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>Email Signature Generator</Link> opretter HTML-signaturer til Gmail og Outlook. <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>Favicon Generator</Link> opretter alle ikonstørrelser. <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>Color Palette Generator</Link> fastlægger dine brandfarver.</p>

        <h2 style={s.h2}>Trin 4-6: Profilbilleder, CV og QR-koder</h2>
        <p style={s.p}><Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link> opretter platformspecifikke størrelser. <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Background Remover</Link> giver en ren, gennemsigtig baggrund. <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Resume Builder</Link> opretter professionelle CV&apos;er.</p>

        <p style={s.p}><Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR-kode</Link> på visitkortet linker til portefølje, LinkedIn eller bookingside.</p>

        <h2 style={s.h2}>Trin 7-8: Indhold og digital signatur</h2>
        <p style={s.p}><Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Hashtag Generator</Link> finder relevante hashtags. <Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>AI Prompt Generator</Link> brainstormer indholdsidéer. <Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>Signature Generator</Link> opretter professionelle digitale signaturer.</p>

        <p style={s.p}>Konsistens er strategien — samme farver, samme foto, samme navneformat, samme professionelle tone — på tværs af alle platforme, dokumenter og interaktioner. Disse gratis værktøjer gør det opnåeligt uden udgifter til designere.</p>


        <Link href="/tools/email-signature-generator" style={s.cta}>Opret din e-mailsignatur gratis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
