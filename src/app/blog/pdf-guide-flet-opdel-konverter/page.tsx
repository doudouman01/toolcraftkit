import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF-guide: Sådan fletter, opdeler, konverterer og komprimerer du PDF&apos;er gratis",
  description: "Mestr PDF-workflows med gratis værktøjer. Flet, opdel, komprimér og konvertér PDF i din browser — sikkert og hurtigt.",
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
        <h1 style={s.h1}>PDF-guide: Flet, opdel, konvertér og komprimér PDF&apos;er</h1>
        <p style={s.meta}>December 2026 · 7 min læsetid</p>

        <h2 style={s.h2}>Udfordringerne ved at arbejde med PDF</h2>
        <p style={s.p}>PDF er det universelle dokumentformat — kontrakter, fakturaer, rapporter og formularer lever alle som PDF&apos;er. Men at arbejde med dem kan være frustrerende: du kan ikke nemt redigere dem, de er ofte for store til e-mail, og at kombinere eller udtrække sider kræver normalt dyrt software.</p>

        <h2 style={s.h2}>Flet og opdel</h2>
        <p style={s.p}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> — træk og slip dine filer, omarranger med miniaturebilleder og download den samlede PDF. Alt behandles i din browser — dine dokumenter forlader aldrig din enhed.</p>

        <p style={s.p}><Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>PDF Split</Link> udtrækker enkelte sider eller sideintervaller. <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>PDF Compressor</Link> reducerer filstørrelser ved at optimere indlejrede billeder.</p>

        <h2 style={s.h2}>Konvertér</h2>
        <p style={s.p}><Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF to Word Converter</Link> bevarer formatering, tabeller og billeder. <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word to PDF Converter</Link> opretter PDF fra Word-dokumenter.</p>

        <p style={s.p}><Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Image to PDF Converter</Link> omdanner fotos til PDF. <Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>Text to PDF Converter</Link> opretter PDF fra tekst. <Link href="/tools/markdown-to-pdf" style={{ color: "#0D9488" }}>Markdown to PDF Converter</Link> konverterer .md-filer.</p>

        <h2 style={s.h2}>Sikkerhed: Derfor er browserbaserede værktøjer vigtige</h2>
        <p style={s.p}>De fleste online PDF-værktøjer uploader dine filer til deres servere. Vores PDF-værktøjer behandler alt lokalt i din browser med JavaScript-biblioteker som pdf-lib. Dine filer forlader aldrig din enhed — kritisk vigtigt for fortrolige dokumenter.</p>


        <Link href="/tools/pdf-merge" style={s.cta}>Flet dine PDF&apos;er gratis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
