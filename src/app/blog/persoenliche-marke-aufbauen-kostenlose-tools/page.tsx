import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pers\u00f6nliche Marke online aufbauen mit kostenlosen Tools (2026)",
  description: "Personal Branding mit kostenlosen Tools: E-Mail-Signatur, Favicon, Lebenslauf und Social-Media-Inhalte erstellen.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>\u2190 Zur\u00fcck zum Blog</Link>
        <h1 style={s.h1}>Pers\u00f6nliche Marke online aufbauen mit kostenlosen Tools (2026)</h1>
        <p style={s.meta}>Dezember 2026 \u00b7 8 Min. Lesezeit</p>

        <h2 style={s.h2}>Ihre pers\u00f6nliche Marke ist das, was Google zeigt</h2>

        <p style={s.p}>Ihre pers\u00f6nliche Marke ist das, was Menschen finden, wenn sie Ihren Namen suchen. 2026 ist das wichtiger denn je \u2014 Personalverantwortliche, Kunden und Kooperationspartner googeln Sie, bevor sie sich melden. Die gute Nachricht: Eine professionelle Online-Pr\u00e4senz aufzubauen erfordert weder Designer noch Entwickler noch Marketingbudget.</p>

        <h2 style={s.h2}>1. <Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>E-Mail-Signatur</Link> und 2. <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>Favicon</Link></h2>

        <p style={s.p}>Jede E-Mail, die Sie senden, ist eine Branding-Gelegenheit. Eine professionelle Signatur umfasst Name, Titel, Telefon, Website und Social Links. Der Generator erstellt HTML-Signaturen f\u00fcr Gmail, Outlook und Apple Mail in 2 Minuten. Das Favicon \u2014 das kleine Icon in Browser-Tabs \u2014 ist das am meisten untersch\u00e4tzte Branding-Element. Ohne es wirkt Ihre Seite unfertig.</p>

        <h2 style={s.h2}>3. <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>Farbpalette</Link> und 4. <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Profilbilder</Link></h2>

        <p style={s.p}>Legen Sie mit dem Palettengenerator 2-3 Markenfarben fest und verwenden Sie diese konsistent. Ihr Profilfoto erscheint auf jeder Plattform \u2014 skalieren Sie es f\u00fcr jedes Netzwerk korrekt. Der <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Hintergrundentferner</Link> gibt Ihrem Portrait einen sauberen, transparenten Hintergrund.</p>

        <h2 style={s.h2}>5. <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Lebenslauf</Link> und 6. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR-Code</Link></h2>

        <p style={s.p}>Der Lebenslauf-Ersteller erstellt saubere, ATS-kompatible Lebensläufe. Ein QR-Code auf Ihrer Visitenkarte verbindet die pers\u00f6nliche Begegnung mit Ihrer digitalen Pr\u00e4senz \u2014 Portfolio, LinkedIn oder Buchungsseite mit einem Scan erreichbar.</p>

        <h2 style={s.h2}>7. <Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Hashtags</Link> und 8. <Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>Digitale Unterschrift</Link></h2>

        <p style={s.p}>Der Hashtag-Generator findet relevante Hashtags f\u00fcr Ihre Nische. Eine professionelle digitale Unterschrift verst\u00e4rkt das polierte Image, das Sie auf allen Dokumenten aufbauen.</p>

        <h2 style={s.h2}>Konsistenz ist die Strategie</h2>

        <p style={s.p}>Der rote Faden aller acht Schritte ist Konsistenz. Gleiche Farben, gleiches Foto, gleiches Namensformat, gleicher professioneller Ton \u2014 auf jeder Plattform, in jedem Dokument und bei jeder Interaktion. Personal Branding bedeutet nicht auffällig zu sein, sondern wiedererkennbar und verl\u00e4sslich. Diese kostenlosen Tools machen diese Konsistenz erreichbar \u2014 ohne einen Euro f\u00fcr Branding-Agenturen auszugeben.</p>

        <Link href="/tools/email-signature-generator" style={s.cta}>E-Mail-Signatur erstellen \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
