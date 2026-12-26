import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Complete Gids voor Beeldoptimalisatie voor het Web (2026)",
  description: "Leer hoe je afbeeldingen optimaliseert voor snellere websites. Comprimeren, formaat wijzigen en Core Web Vitals verbeteren.",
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
        <h1 style={s.h1}>Complete Gids voor Beeldoptimalisatie voor het Web (2026)</h1>
        <p style={s.meta}>December 2026 &middot; 7 min leestijd</p>

        <h2 style={s.h2}>Waarom beeldoptimalisatie belangrijk is</h2>
        <p style={s.p}>Afbeeldingen vormen meer dan 50% van het totale gewicht van een gemiddelde webpagina. Niet-geoptimaliseerde afbeeldingen zijn de belangrijkste reden voor trage websites, lagere Google-rankings en hoge bouncepercentages. Google gebruikt Core Web Vitals als rankingfactor, en Largest Contentful Paint &mdash; de laadtijd van het grootste zichtbare element &mdash; be&iuml;nvloedt direct je zoekpositie.</p>
        <p style={s.p}>Elke seconde laadtijd kost geld. Onderzoek toont consistent aan dat 1 seconde vertraging conversies met 7% vermindert. Voor een Nederlandse webshop met &euro;100.000 omzet per maand is dat &euro;7.000 aan gemiste inkomsten door trage afbeeldingen alleen.</p>
        <h2 style={s.h2}>Stap-voor-stap optimalisatie</h2>
        <p style={s.p}>Stap 1: Comprimeer met de <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Beeldcompressor</Link> &mdash; vermindert bestandsgrootte met 60-80% zonder zichtbaar kwaliteitsverlies. Batchverwerking voor hele mappen tegelijk. Stap 2: Pas het formaat aan met de <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Beeldverkleiner</Link> &mdash; 1200px breed voor blogafbeeldingen, 400&times;400px voor thumbnails. Stap 3: Kies het juiste formaat &mdash; JPEG voor foto&apos;s, PNG voor transparantie, WebP voor de beste verhouding kwaliteit/grootte.</p>
        <h2 style={s.h2}>Speciale gevallen en checklist</h2>
        <p style={s.p}>iPhone-foto&apos;s in HEIC-formaat: converteer met de <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>HEIC naar JPG Converter</Link>. SVG-bestanden voor iconen: converteer naar PNG met de <Link href="/tools/svg-to-png" style={{ color: "#0D9488" }}>SVG naar PNG Converter</Link> met 2x/4x schaling voor retina-schermen. Achtergronden verwijderen: de <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Achtergrondverwijderaar</Link> maakt schone productfoto&apos;s.</p>
        <p style={s.p}>Checklist v&oacute;&oacute;r publicatie: gecomprimeerd? Juiste afmetingen? Optimaal formaat? Beschrijvende bestandsnaam? Alt-tekst voor toegankelijkheid? Alles ja? Dan is de afbeelding klaar.</p>
        <Link href="/tools/image-compressor" style={s.cta}>Comprimeer je Afbeeldingen Gratis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
