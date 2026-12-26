import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 Gratis Juridiska Dokumentmallar för Småföretag",
  description: "Generera viktiga juridiska dokument — integritetspolicyer, villkor, NDA:er och mer — gratis på minuter.",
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
        <h1 style={s.h1}>7 Gratis Juridiska Dokumentmallar f&ouml;r Sm&aring;f&ouml;retag</h1>
        <p style={s.meta}>December 2026 &middot; 7 min l&auml;sning</p>

        <h2 style={s.h2}>Varf&ouml;r juridiska dokument &auml;r n&ouml;dv&auml;ndiga</h2>
        <p style={s.p}>Med GDPR g&auml;llande i Sverige och EU riskerar f&ouml;retag utan integritetspolicy b&ouml;ter. <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Integritetspolicygeneratorn</Link> skapar en komplett policy p&aring; 2 minuter. <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>Villkorsgeneratorn</Link> definierar anv&auml;ndningsregler och begr&auml;nsar ansvar.</p>
        <h2 style={s.h2}>Alla sju dokument</h2>
        <p style={s.p}>3. <Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>Sekretessavtal (NDA)</Link>. 4. <Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Juridisk Friskrivning</Link>. 5. <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>GDPR-beg&auml;ranmall</Link>. 6. <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Avtalsmall</Link>. 7. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>AI-redovisning</Link> &mdash; alltmer relevant med EU:s AI-f&ouml;rordning. Gratisgeneratorer t&auml;cker 90% av behoven. Konsultera jurist vid komplexa IP-fr&aring;gor eller internationella avtal.</p>
        <Link href="/tools/privacy-policy-generator" style={s.cta}>Generera din Integritetspolicy Gratis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
