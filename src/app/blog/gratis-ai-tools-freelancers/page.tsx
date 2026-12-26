import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "10 Gratis AI-Tools die Elke Freelancer Nodig Heeft in 2026",
  description: "Ontdek 10 gratis AI-tools die freelancers uren per week besparen. Schrijven, factureren, beeldbewerking en meer.",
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
        <h1 style={s.h1}>10 Gratis AI-Tools die Elke Freelancer Nodig Heeft in 2026</h1>
        <p style={s.meta}>December 2026 &middot; 8 min leestijd</p>

        <h2 style={s.h2}>Waarom freelancers AI nodig hebben in 2026</h2>
        <p style={s.p}>Freelancen in 2026 betekent elke rol vervullen &mdash; schrijver, ontwerper, boekhouder, marketeer en projectmanager. Het goede nieuws is dat AI-tools nu de repetitieve delen van elke rol afhandelen, zodat je je kunt richten op het creatieve werk waar klanten daadwerkelijk voor betalen. Hier zijn 10 gratis tools die freelancers uren per week besparen zonder enig abonnement.</p>
        <h2 style={s.h2}>De essenti&euml;le toolkit</h2>
        <p style={s.p}>De <Link href="/tools/ai-content-rewriter" style={{ color: "#0D9488" }}>AI Content Rewriter</Link> neemt je concept en suggereert betere formuleringen en strakkere zinnen &mdash; het vervangt je stem niet, het verscherpt hem. De <Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>AI Prompt Generator</Link> helpt je gestructureerde prompts te maken voor ChatGPT, zodat je betere output krijgt met minder iteraties. En de <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Factuurgenerator</Link> maakt professionele facturen in seconden &mdash; voeg je logo toe, specificeer diensten en exporteer als PDF.</p>
        <h2 style={s.h2}>Visuele en documenttools</h2>
        <p style={s.p}>De <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Beeldcompressor</Link> verkleint bestanden met 80% zonder zichtbaar kwaliteitsverlies &mdash; essentieel voor web en e-mail. De <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Samenvoegen</Link> combineert meerdere documenten tot &eacute;&eacute;n professioneel PDF-bestand voor klantleveringen. En de <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>CV-maker</Link> cre&euml;ert nette, ATS-vriendelijke cv&apos;s voor platformprofielen en bedrijfspartnerschappen.</p>
        <h2 style={s.h2}>Beveiliging en communicatie</h2>
        <p style={s.p}>Freelancers beheren tientallen klantaccounts. De <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Wachtwoordgenerator</Link> maakt sterke, unieke wachtwoorden voor elke account &mdash; combineer met een wachtwoordmanager voor complete beveiliging. De <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR-codegenerator</Link> zet elke URL om in een scanbare code voor visitekaartjes en gedrukt materiaal. En de <Link href="/tools/text-compare" style={{ color: "#0D9488" }}>Tekstvergelijker</Link> markeert elk verschil tussen twee documentversies wanneer klanten revisies terugsturen.</p>
        <h2 style={s.h2}>Waarom gratis tools belangrijk zijn</h2>
        <p style={s.p}>Abonnementen stapelen snel op. Een tool van &euro;10/maand hier, een dienst van &euro;20/maand daar &mdash; en je overhead vreet je marges op. Gratis tools zonder account laten je effici&euml;nt werken zonder maandelijkse kosten. De <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>AI-openbaarmakingsgenerator</Link> maakt transparantie-uitspraken over AI-gebruik &mdash; steeds vaker vereist door Nederlandse en Europese klanten dankzij de EU AI Act.</p>
        <Link href="/tools/invoice-generator" style={s.cta}>Probeer de Factuurgenerator Gratis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
