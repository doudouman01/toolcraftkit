import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "10 gratis AI-værktøjer enhver freelancer har brug for i 2026",
  description: "10 gratis AI-værktøjer der sparer freelancere timer hver uge. Indholdsproduktion, fakturering, billedredigering og mere.",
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
        <h1 style={s.h1}>10 gratis AI-værktøjer enhver freelancer har brug for i 2026</h1>
        <p style={s.meta}>December 2026 · 8 min læsetid</p>

        <h2 style={s.h2}>Hvorfor freelancere har brug for AI</h2>
        <p style={s.p}>At freelance i 2026 betyder at bære mange hatte — skribent, designer, bogholder, marketingmedarbejder og projektleder. Den gode nyhed er, at AI-drevne værktøjer nu håndterer de gentagne dele af hver rolle, så du kan fokusere på det kreative arbejde, dine kunder betaler for. Her er 10 gratis værktøjer, der ikke kræver abonnement.</p>

        <h2 style={s.h2}>1-3: Skrivning og fakturering</h2>
        <p style={s.p}><Link href="/tools/ai-content-rewriter" style={{ color: "#0D9488" }}>AI Content Rewriter</Link> tager dit udkast og foreslår renere formuleringer, strammere sætninger og bedre ordvalg. Det erstatter ikke din stemme — det skærper den. Brug det efter dit første udkast for at halvere redigeringstiden.</p>

        <p style={s.p}><Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>AI Prompt Generator</Link> hjælper dig med at skabe strukturerede prompts til enhver opgave. <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Invoice Generator</Link> opretter professionelle fakturaer på sekunder — tilføj dit logo, specificer ydelser og eksportér som PDF.</p>

        <h2 style={s.h2}>4-7: Billeder, sikkerhed, PDF og CV</h2>
        <p style={s.p}><Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link> reducerer filstørrelser med op til 80% uden synligt kvalitetstab. <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link> opretter stærke, unikke adgangskoder til hver konto. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Code Generator</Link> omdanner enhver URL til en scanbar kode.</p>

        <p style={s.p}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> kombinerer flere dokumenter til én PDF. <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Resume Builder</Link> opretter professionelle CV&apos;er der er kompatible med ATS-systemer.</p>

        <h2 style={s.h2}>8-10: Tekstsammenligning og AI-erklæring</h2>
        <p style={s.p}><Link href="/tools/text-compare" style={{ color: "#0D9488" }}>Text Compare</Link> fremhæver hver forskel mellem to dokumentversioner. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>AI Disclosure Generator</Link> opretter gennemsigtige erklæringer om brugen af AI i dit arbejde.</p>

        <h2 style={s.h2}>Hvorfor gratis værktøjer er vigtige for freelancere</h2>
        <p style={s.p}>Abonnementer løber hurtigt op. Et værktøj til 70 kr. om måneden her, en tjeneste til 140 kr. der — inden du ved af det, æder dine omkostninger dit overskud. Gratis værktøjer uden kontokrav lader dig arbejde effektivt uden den månedlige byrde. I Danmark, hvor leveomkostningerne er høje, tæller hver krone.</p>


        <Link href="/tools/invoice-generator" style={s.cta}>Opret din gratis faktura →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
