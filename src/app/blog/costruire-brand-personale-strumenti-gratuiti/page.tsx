import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Come costruire il tuo brand personale online con strumenti gratuiti (2026)",
  description: "Costruisci il tuo personal brand con strumenti gratis: firma email, favicon, CV e contenuti per i social media.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>\u2190 Torna al Blog</Link>
        <h1 style={s.h1}>Come costruire il tuo brand personale online con strumenti gratuiti (2026)</h1>
        <p style={s.meta}>Dicembre 2026 \u00b7 8 min di lettura</p>

        <h2 style={s.h2}>Il tuo brand personale \u00e8 ci\u00f2 che Google mostra</h2>

        <p style={s.p}>Il tuo personal brand \u00e8 quello che le persone trovano quando cercano il tuo nome. Nel 2026, recruiter, clienti e collaboratori ti cercano su Google prima di contattarti. La buona notizia: costruire una presenza professionale online non richiede designer, sviluppatore n\u00e9 budget marketing.</p>

        <h2 style={s.h2}>1. <Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>Firma email</Link> e 2. <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>Favicon</Link></h2>

        <p style={s.p}>Ogni email che invii \u00e8 un&apos;opportunit\u00e0 di branding. Una firma professionale include nome, titolo, telefono, sito web e link social. Il generatore crea firme HTML per Gmail, Outlook e Apple Mail in 2 minuti. Il favicon \u2014 quella piccola icona nelle schede del browser \u2014 \u00e8 l&apos;elemento di branding pi\u00f9 sottovalutato. Senza di esso, il tuo sito sembra incompleto.</p>

        <h2 style={s.h2}>3. <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>Palette colori</Link> e 4. <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Foto profilo</Link></h2>

        <p style={s.p}>Stabilisci 2-3 colori del brand con il generatore di palette e usali coerentemente. La tua foto profilo appare su ogni piattaforma \u2014 ridimensionala per ogni rete. Il <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>rimuovi sfondo</Link> d\u00e0 al tuo ritratto uno sfondo pulito e trasparente.</p>

        <h2 style={s.h2}>5. <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>CV</Link> e 6. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Codice QR</Link></h2>

        <p style={s.p}>Il creatore di CV genera curriculum puliti e compatibili con ATS. Un codice QR sul tuo biglietto da visita collega l&apos;incontro fisico alla tua presenza digitale \u2014 portfolio, LinkedIn o pagina di prenotazione accessibile con una scansione.</p>

        <h2 style={s.h2}>7. <Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Hashtag</Link> e 8. <Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>Firma digitale</Link></h2>

        <p style={s.p}>Il generatore di hashtag trova gli hashtag rilevanti per la tua nicchia. Una firma digitale professionale rafforza l&apos;immagine curata che stai costruendo su tutti i tuoi documenti.</p>

        <h2 style={s.h2}>La coerenza \u00e8 la strategia</h2>

        <p style={s.p}>Il filo conduttore di tutti gli otto passaggi \u00e8 la coerenza. Stessi colori, stessa foto, stesso formato nome, stesso tono professionale \u2014 su ogni piattaforma, ogni documento e ogni interazione. Il personal branding non \u00e8 essere appariscente ma essere riconoscibile e affidabile. Questi strumenti gratuiti rendono la coerenza accessibile senza spendere un euro in agenzie di branding.</p>

        <Link href="/tools/email-signature-generator" style={s.cta}>Crea la tua firma email \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
