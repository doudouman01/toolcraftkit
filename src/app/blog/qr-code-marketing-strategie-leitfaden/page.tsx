import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QR-Code-Marketing: Vollst\u00e4ndiger Strategieleitfaden (2026)",
  description: "QR-Codes im Marketing nutzen. Restaurants, Visitenkarten, Verpackungen und Events mit kostenlosem QR-Generator.",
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
        <h1 style={s.h1}>QR-Code-Marketing: Vollst\u00e4ndiger Strategieleitfaden (2026)</h1>
        <p style={s.meta}>Dezember 2026 \u00b7 8 Min. Lesezeit</p>

        <h2 style={s.h2}>Warum QR-Codes 2026 funktionieren</h2>

        <p style={s.p}>QR-Codes haben sich w\u00e4hrend der Pandemie von einer Neuheit zur Notwendigkeit entwickelt. 2026 sind sie ein Standardelement des Marketing-Toolkits. Jede Smartphone-Kamera liest sie nativ \u2014 keine App n\u00f6tig. In der DACH-Region sind QR-Codes besonders in der Gastronomie, im Eventbereich und im Einzelhandel verbreitet.</p>

        <h2 style={s.h2}>Gastronomie und Einzelhandel</h2>

        <p style={s.p}>Digitale Speisekarten \u00fcber QR-Codes reduzieren Druckkosten, erm\u00f6glichen sofortige Aktualisierungen und bieten mehrsprachigen Zugang f\u00fcr internationale G\u00e4ste. Platzieren Sie einen QR-Code auf jedem Tisch mit Link zur Speisekarte, zum Bestellsystem oder zur Google-Bewertungsseite. Erstellen Sie Ihren mit dem <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR-Code-Generator</Link> in 10 Sekunden.</p>

        <h2 style={s.h2}>Visitenkarten und Networking</h2>

        <p style={s.p}>Ein QR-Code auf Ihrer Visitenkarte eliminiert die manuelle Kontakteingabe. Verlinken Sie auf Ihre vCard f\u00fcr sofortige Kontaktspeicherung. Besser noch: Verlinken Sie auf Ihr Portfolio, Ihr LinkedIn-Profil oder eine Calendly-Buchungsseite.</p>

        <h2 style={s.h2}>Produktverpackung und Events</h2>

        <p style={s.p}>E-Commerce-Marken nutzen QR-Codes auf Verpackungen f\u00fcr Post-Purchase-Mehrwert: Montageanleitungen, How-to-Videos, Garantieregistrierung. F\u00fcr Events dienen QR-Codes zum Check-in, f\u00fcr Session-Feedback und Networking.</p>

        <h2 style={s.h2}>Best Practices f\u00fcr QR-Code-Design</h2>

        <p style={s.p}>Der QR-Code sollte mindestens 2\u00d72 cm gro\u00df sein. F\u00fcgen Sie einen kurzen Call-to-Action hinzu: \u00abScannen f\u00fcr Speisekarte\u00bb, \u00abScannen zum Buchen\u00bb. Testen Sie jeden QR-Code auf mehreren Ger\u00e4ten vor dem Druck. Verlinken Sie immer auf eine mobiloptimierte Seite. Erstellen Sie QR-Codes mit dem <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Generator</Link> \u2014 Download als PNG oder SVG.</p>

        <Link href="/tools/qr-code-generator" style={s.cta}>QR-Codes kostenlos erstellen \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
