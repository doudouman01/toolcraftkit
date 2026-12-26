import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QR-code Marketing: Complete Strategiegids voor 2026",
  description: "Leer QR-codes inzetten voor marketing. Menu’s, visitekaartjes, verpakkingen, evenementen — met gratis QR-codegenerator.",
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
        <h1 style={s.h1}>QR-code Marketing: Complete Strategiegids voor 2026</h1>
        <p style={s.meta}>December 2026 &middot; 8 min leestijd</p>

        <h2 style={s.h2}>Waarom QR-codes werken in 2026</h2>
        <p style={s.p}>De adoptiebarri&egrave;re is verdwenen. Iedereen in Nederland weet hoe je een QR-code scant &mdash; de coronapandemie en iDEAL-betalingen hebben dit genormaliseerd. Die universaliteit betekent dat QR-codes nu betrouwbaar converteren over alle demografische groepen.</p>
        <h2 style={s.h2}>Toepassingen per sector</h2>
        <p style={s.p}>Horeca: digitale menu&apos;s via QR-code besparen drukkosten en maken meertalige toegang mogelijk voor toeristen. Netwerken: een QR-code op je visitekaartje linkt naar je vCard, portfolio of Calendly. Verpakkingen: leveranciers gebruiken QR-codes voor montage-instructies, garantieregistratie en herbestellingen. Evenementen: check-in, sessie-feedback en leadcaptureformulieren. Vastgoed: op Te Koop-borden linken naar virtuele rondleidingen. Maak ze gratis met de <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR-codegenerator</Link>.</p>
        <h2 style={s.h2}>Best practices en toolkit</h2>
        <p style={s.p}>Minimaal 2&times;2 cm voor betrouwbaar scannen. Voeg altijd een call-to-action toe: &quot;Scan voor het menu&quot;, &quot;Scan om te boeken&quot;. Test op meerdere apparaten v&oacute;&oacute;r het drukken. Link naar een mobielvriendelijke pagina. Download als PNG voor digitaal of SVG voor drukwerk &mdash; SVG schaalt zonder kwaliteitsverlies. Combineer met de <Link href="/tools/barcode-generator" style={{ color: "#0D9488" }}>Barcodegenerator</Link> voor productinventaris.</p>
        <Link href="/tools/qr-code-generator" style={s.cta}>Genereer QR-codes Gratis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
