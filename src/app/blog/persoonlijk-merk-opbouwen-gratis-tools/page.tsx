import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hoe Bouw je een Persoonlijk Merk Online met Gratis Tools (2026)",
  description: "Bouw je persoonlijke merk met gratis tools — logo’s, QR-codes, e-mailhandtekeningen, cv’s en social media content.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>&larr; Terug naar Blog</Link>
        <h1 style={s.h1}>Persoonlijk Merk Opbouwen met Gratis Tools (2026)</h1>
        <p style={s.meta}>December 2026 &middot; 8 min leestijd</p>

        <h2 style={s.h2}>Waarom personal branding belangrijk is</h2>
        <p style={s.p}>Je persoonlijke merk is wat mensen vinden wanneer ze je naam zoeken. In 2026 is dat belangrijker dan ooit &mdash; recruiters, klanten en samenwerkingspartners googelen je allemaal voordat ze contact opnemen. In Nederland, met een competitieve arbeidsmarkt en groeiend zzp-schap, is een professionele online aanwezigheid je onderscheidend vermogen.</p>
        <h2 style={s.h2}>De essenti&euml;le stappen</h2>
        <p style={s.p}>Begin met een <Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>e-mailhandtekening</Link> &mdash; elk bericht dat je stuurt is een brandingkans. Maak een <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>favicon</Link> voor je website. Stel je merkkleuren vast met de <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>Kleurpalettengenerator</Link>. Optimaliseer je profielfoto met de <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Beeldverkleiner</Link> en <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Achtergrondverwijderaar</Link>.</p>
        <h2 style={s.h2}>CV, QR-codes en content</h2>
        <p style={s.p}>Maak een ATS-vriendelijk cv met de <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>CV-maker</Link>. Voeg een <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR-code</Link> toe aan je visitekaartje. Vind relevante hashtags met de <Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Hashtaggenerator</Link>. Maak een professionele digitale handtekening met de <Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>Handtekeninggenerator</Link>. Consistentie is de strategie &mdash; dezelfde kleuren, foto en toon op elk platform.</p>
        <Link href="/tools/email-signature-generator" style={s.cta}>Maak je E-mailhandtekening Gratis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
