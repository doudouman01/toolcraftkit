import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Professionelle Rechnung in 5 Minuten erstellen (kostenlos)",
  description: "Schritt-f\u00fcr-Schritt-Anleitung f\u00fcr professionelle Rechnungen. Logo, Einzelposten und PDF-Export \u2014 kostenlos und sofort.",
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
        <h1 style={s.h1}>Professionelle Rechnung in 5 Minuten erstellen (kostenlos)</h1>
        <p style={s.meta}>Dezember 2026 \u00b7 6 Min. Lesezeit</p>

        <h2 style={s.h2}>Warum eine professionelle Rechnung wichtig ist</h2>

        <p style={s.p}>Eine professionelle Rechnung tut mehr als eine Zahlung anzufordern \u2014 sie kommuniziert die Seriosit\u00e4t Ihres Unternehmens. Kunden, die saubere, gut formatierte Rechnungen erhalten, zahlen schneller und vertrauen Ihnen mehr. In Deutschland, \u00d6sterreich und der Schweiz unterliegt die Rechnungsstellung strengen gesetzlichen Anforderungen: Steuernummer, USt-IdNr., Rechnungsnummer und Pflichtangaben nach \u00a714 UStG.</p>

        <p style={s.p}>Das Problem: Die meisten Rechnungsprogramme verlangen monatliche Geb\u00fchren f\u00fcr Funktionen, die kaum jemand nutzt. So erstellen Sie eine professionelle Rechnung in unter 5 Minuten \u2014 v\u00f6llig kostenlos.</p>

        <h2 style={s.h2}>Pflichtangaben einer Rechnung</h2>

        <p style={s.p}>Jede Rechnung in Deutschland muss enthalten: vollst\u00e4ndiger Name und Anschrift des Leistenden und des Empf\u00e4ngers, Steuernummer oder USt-IdNr., Rechnungsdatum und fortlaufende Rechnungsnummer, Leistungsbeschreibung mit Menge und Einzelpreis, Nettobetrag, Steuersatz und Steuerbetrag sowie Bruttobetrag. Fehlende Angaben f\u00fchren zu Problemen beim Vorsteuerabzug.</p>

        <h2 style={s.h2}>Schritt 1-3: \u00d6ffnen, ausf\u00fcllen, exportieren</h2>

        <p style={s.p}>\u00d6ffnen Sie den <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>kostenlosen Rechnungsgenerator</Link> \u2014 kein Konto erforderlich. Geben Sie Ihre Firmendaten ein und laden Sie Ihr Logo hoch. F\u00fcgen Sie die Kundendaten hinzu. Listen Sie jede Leistung als separaten Posten mit Beschreibung, Menge und Einzelpreis auf. Klicken Sie auf Export und laden Sie Ihre Rechnung als professionelles PDF herunter.</p>

        <h2 style={s.h2}>Tipps f\u00fcr schnellere Zahlung</h2>

        <p style={s.p}>Versenden Sie Rechnungen sofort nach Leistungserbringung. F\u00fcgen Sie eine kurze Dankesnotiz bei. Mahnen Sie h\u00f6flich am F\u00e4lligkeitstag. F\u00fcr Stammkunden erstellen Sie einen festen Abrechnungsrhythmus.</p>

        <h2 style={s.h2}>Erg\u00e4nzende Tools</h2>

        <p style={s.p}>Kombinieren Sie Ihre Rechnungen mit dem <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Vertragsgenerator</Link> f\u00fcr formale Vereinbarungen. Nutzen Sie <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF zusammenf\u00fchren</Link> um Rechnung und Projektzusammenfassung zu kombinieren. Und erstellen Sie einen <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR-Code</Link> zu Ihrer Zahlungsseite f\u00fcr sofortige mobile Zahlung.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>Jetzt Rechnung erstellen \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
