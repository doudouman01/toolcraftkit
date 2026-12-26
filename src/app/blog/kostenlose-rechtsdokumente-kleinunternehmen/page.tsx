import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 kostenlose Rechtsdokument-Vorlagen f\u00fcr Kleinunternehmen",
  description: "Erstellen Sie wichtige Rechtsdokumente: Datenschutzerkl\u00e4rung, AGB, NDA und Impressum \u2014 kostenlos in wenigen Minuten.",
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
        <h1 style={s.h1}>7 kostenlose Rechtsdokument-Vorlagen f\u00fcr Kleinunternehmen</h1>
        <p style={s.meta}>Dezember 2026 \u00b7 7 Min. Lesezeit</p>

        <h2 style={s.h2}>Warum Rechtsdokumente unverzichtbar sind</h2>

        <p style={s.p}>Ein Unternehmen ohne Rechtsdokumente zu f\u00fchren ist wie Autofahren ohne Versicherung. Die DSGVO in Europa verhängt Bußgelder von bis zu 4% des Jahresumsatzes bei Verst\u00f6\u00dfen. Kostenlose Dokumentengeneratoren \u00fcberbr\u00fccken die L\u00fccke: Sie erstellen professionelle, anpassbare Vorlagen in Minuten.</p>

        <h2 style={s.h2}>1. <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Datenschutzerkl\u00e4rung</Link> und 2. <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>AGB</Link></h2>

        <p style={s.p}>Wenn Ihre Website personenbezogene Daten erhebt \u2014 E-Mail-Adressen, Zahlungsinformationen, Analyse-Cookies \u2014 ben\u00f6tigen Sie laut DSGVO eine Datenschutzerkl\u00e4rung. Der Generator erstellt eine umfassende Erkl\u00e4rung basierend auf Ihren Datenverarbeitungspraktiken. Die AGB definieren die Nutzungsbedingungen, begrenzen Ihre Haftung und sch\u00fctzen Ihr geistiges Eigentum.</p>

        <h2 style={s.h2}>3. <Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>Geheimhaltungsvereinbarung</Link> und 4. <Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Haftungsausschluss</Link></h2>

        <p style={s.p}>Bevor Sie sensible Gesch\u00e4ftsinformationen mit potenziellen Partnern oder Auftragnehmern teilen, sch\u00fctzt ein NDA Ihre Daten. F\u00fcr Berater, Coaches und Blogger sch\u00fctzt ein Haftungsausschluss vor der Verantwortung f\u00fcr Informationen, auf die jemand handeln k\u00f6nnte.</p>

        <h2 style={s.h2}>5. <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>DSGVO-Auskunft</Link> und 6. <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Vertragsvorlage</Link></h2>

        <p style={s.p}>Wenn Sie mit europ\u00e4ischen Kunden arbeiten, m\u00fcssen Sie Auskunfts-, Berichtigungs- und L\u00f6schungsanfragen innerhalb von 30 Tagen beantworten k\u00f6nnen. Der DSGVO-Generator erstellt Antwortvorlagen. Jede Gesch\u00e4ftsbeziehung sollte mit einem schriftlichen Vertrag beginnen, der Umfang, Zahlungsbedingungen und geistiges Eigentum klar definiert.</p>

        <h2 style={s.h2}>7. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>KI-Offenlegung</Link></h2>

        <p style={s.p}>Da KI-Tools zum Standard in Gesch\u00e4ftsprozessen werden, baut Transparenz \u00fcber deren Einsatz Vertrauen auf. Der Generator erstellt klare Erkl\u00e4rungen, wie Ihr Unternehmen KI nutzt. In der EU wird KI-Transparenz durch den EU AI Act zunehmend reguliert.</p>

        <h2 style={s.h2}>Wann Sie einen echten Anwalt konsultieren sollten</h2>

        <p style={s.p}>Kostenlose Generatoren sind exzellente Ausgangspunkte, ersetzen aber keine Rechtsberatung bei komplexen IP-Fragen, Arbeitsstreitigkeiten oder internationalen Vertr\u00e4gen. F\u00fcr alles andere \u2014 die grundlegenden Dokumente, die jedes Unternehmen auf seiner Website braucht \u2014 decken Generatoren 90% der Anforderungen ab.</p>

        <Link href="/tools/privacy-policy-generator" style={s.cta}>Datenschutzerkl\u00e4rung erstellen \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
