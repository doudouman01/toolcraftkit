import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Komplet guide til billedoptimering til web (2026)",
  description: "Lær at optimere billeder til hurtigere websites. Komprimér, tilpas størrelse og konvertér formater med gratis værktøjer.",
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
        <h1 style={s.h1}>Komplet guide til billedoptimering til web (2026)</h1>
        <p style={s.meta}>December 2026 · 7 min læsetid</p>

        <h2 style={s.h2}>Hvorfor billedoptimering er vigtigt</h2>
        <p style={s.p}>Billeder udgør over 50% af en gennemsnitlig websides samlede vægt. Uoptimerede billeder er den vigtigste årsag til langsomme websites, lavere Google-placeringer og høje afvisningsprocenter. Google bruger Core Web Vitals som rangeringsfaktor.</p>

        <h2 style={s.h2}>Trin 1: Komprimér dine billeder</h2>
        <p style={s.p}><Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link> fjerner unødvendige metadata og optimerer farvedata. De fleste fotos kan komprimeres 60-80% uden synligt kvalitetstab. Batchbehandling lader dig komprimere hele mapper på én gang.</p>

        <h2 style={s.h2}>Trin 2: Tilpas til de rigtige dimensioner</h2>
        <p style={s.p}><Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link> skalerer billeder til præcise dimensioner med bibeholdt billedformat. For blogbilleder er 1200px bredde et godt maksimum.</p>

        <h2 style={s.h2}>Trin 3: Vælg det rigtige format</h2>
        <p style={s.p}>JPEG er bedst til fotografier. PNG er bedst til grafik med gennemsigtighed. WebP giver 25-30% mindre filer end JPEG og PNG. <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Image Format Converter</Link> skifter mellem formater uden kvalitetstab.</p>

        <p style={s.p}>iPhone-fotos i HEIC-format kræver konvertering — <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>HEIC to JPG Converter</Link> klarer det med ét klik. <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Background Remover</Link> skaber rene produktbilleder med gennemsigtig baggrund.</p>


        <Link href="/tools/image-compressor" style={s.cta}>Komprimér dine billeder gratis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
