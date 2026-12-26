import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF-guide: Slå Ihop, Dela, Konvertera och Komprimera (Gratis)",
  description: "Bemstra PDF-arbetsflöden med gratisverktyg. Slå ihop, dela, komprimera och konvertera PDF:er i webbläsaren.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>&larr; Tillbaka till Bloggen</Link>
        <h1 style={s.h1}>PDF-guide: Sl&aring; Ihop, Dela, Konvertera och Komprimera</h1>
        <p style={s.meta}>December 2026 &middot; 7 min l&auml;sning</p>

        <h2 style={s.h2}>Det universella dokumentformatet</h2>
        <p style={s.p}>PDF:er &auml;r det universella formatet &mdash; avtal, fakturor, rapporter och formul&auml;r. <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>Sl&aring; Ihop PDF</Link> kombinerar filer till ett dokument. <Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>Dela PDF</Link> extraherar enskilda sidor. <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>Komprimera PDF</Link> minskar storlek med 70-80%.</p>
        <h2 style={s.h2}>Konvertering och s&auml;kerhet</h2>
        <p style={s.p}><Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF till Word</Link> bevarar formatering. <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word till PDF</Link> skapar universellt l&auml;sbara PDF:er. Alla verktyg bearbetar lokalt i webbl&auml;saren &mdash; dina filer l&auml;mnar aldrig din enhet, GDPR-kompatibelt. Kombinera med <Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Bild till PDF</Link> och <Link href="/tools/markdown-to-pdf" style={{ color: "#0D9488" }}>Markdown till PDF</Link>.</p>
        <Link href="/tools/pdf-merge" style={s.cta}>Sl&aring; Ihop PDF:er Gratis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
