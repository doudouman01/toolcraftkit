import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "10 Gratis AI-verktyg som Varje Frilansare Behöver 2026",
  description: "Upptäck 10 gratis AI-verktyg som sparar frilansare timmar varje vecka. Skrivande, fakturering, bilder och mer.",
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
        <h1 style={s.h1}>10 Gratis AI-verktyg f&ouml;r Frilansare 2026</h1>
        <p style={s.meta}>December 2026 &middot; 8 min l&auml;sning</p>

        <h2 style={s.h2}>Varf&ouml;r frilansare beh&ouml;ver AI 2026</h2>
        <p style={s.p}>Att frilansa 2026 inneb&auml;r att axla varje roll &mdash; skribent, designer, bokhf&ouml;rare, marknadst&ouml;rare och projektledare. Den goda nyheten &auml;r att AI-verktyg nu hanterar de repetitiva delarna av varje roll, s&aring; att du kan fokusera p&aring; det kreativa arbetet som kunder faktiskt betalar f&ouml;r. H&auml;r &auml;r 10 gratisverktyg som sparar frilansare timmar varje vecka.</p>
        <h2 style={s.h2}>Verktyg f&ouml;r skrivande och kommunikation</h2>
        <p style={s.p}><Link href="/tools/ai-content-rewriter" style={{ color: "#0D9488" }}>AI Content Rewriter</Link> tar ditt utkast och f&ouml;resl&aring;r klarare formuleringar. <Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>AI Prompt Generator</Link> hj&auml;lper dig skapa strukturerade promptar f&ouml;r ChatGPT. <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Fakturageneratorn</Link> skapar professionella fakturor p&aring; sekunder &mdash; l&auml;gg till din logotyp, specificera tj&auml;nster och exportera som PDF. Viktigt f&ouml;r svenska frilansare som m&aring;ste inkludera momsinformation.</p>
        <h2 style={s.h2}>Visuella verktyg och dokument</h2>
        <p style={s.p}><Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Bildkomprimeraren</Link> minskar filstorlekar med 80% utan synlig kvalitetsf&ouml;rlust. <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Sammanfoga</Link> kombinerar dokument till en professionell PDF. <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>L&ouml;senordsgeneratorn</Link> skapar starka, unika l&ouml;senord f&ouml;r varje klientkonto. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR-kodgeneratorn</Link> g&ouml;r vilken URL som helst till en skanningsbar kod f&ouml;r visitkort.</p>
        <h2 style={s.h2}>Varf&ouml;r gratisverktyg spelar roll</h2>
        <p style={s.p}>Prenumerationer ackumuleras snabbt. Ett verktyg f&ouml;r 100 kr/m&aring;nad h&auml;r, en tj&auml;nst f&ouml;r 200 kr/m&aring;nad d&auml;r &mdash; och dina fasta kostnader &auml;ter upp marginalerna. Gratisverktyg utan konto l&aring;ter dig arbeta effektivt utan m&aring;natlig belastning. <Link href="/tools/text-compare" style={{ color: "#0D9488" }}>Textj&auml;mf&ouml;raren</Link> och <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>AI-redovisningsgeneratorn</Link> kompletterar varje frilansares verktygsl&aring;da &mdash; det sistn&auml;mnda &auml;r alltmer relevant med EU:s AI-lag.</p>
        <Link href="/tools/invoice-generator" style={s.cta}>Prova Fakturageneratorn Gratis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
