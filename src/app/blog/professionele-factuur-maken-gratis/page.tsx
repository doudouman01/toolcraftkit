import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hoe Maak je een Professionele Factuur in 5 Minuten (Gratis)",
  description: "Stapsgewijze handleiding voor het maken van professionele facturen. Geen software nodig — voeg je logo toe en exporteer als PDF.",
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
        <h1 style={s.h1}>Professionele Factuur Maken in 5 Minuten (Gratis)</h1>
        <p style={s.meta}>December 2026 &middot; 6 min leestijd</p>

        <h2 style={s.h2}>Waarom een professionele factuur belangrijk is</h2>
        <p style={s.p}>Een professionele factuur doet meer dan betaling vragen &mdash; het communiceert dat je je bedrijf serieus neemt. Klanten die nette, goed opgemaakte facturen ontvangen betalen sneller en huren je vaker opnieuw in. In Nederland, waar zzp&apos;ers verplicht zijn BTW-facturen te sturen, is een correcte opmaak niet alleen professioneel maar ook wettelijk vereist.</p>
        <h2 style={s.h2}>Wat elke factuur nodig heeft</h2>
        <p style={s.p}>Verplichte elementen voor Nederlandse facturen: je bedrijfsnaam en KvK-nummer, BTW-nummer, klantgegevens, uniek factuurnummer, factuurdatum en vervaldatum, gespecificeerde diensten met aantallen en tarieven, BTW-bedrag apart vermeld, totaalbedrag, en betaalmethoden. Een BTW-nummer ontbreekt? Dan moet je de verleggingsregeling vermelden waar van toepassing.</p>
        <h2 style={s.h2}>Factuur maken met de <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Factuurgenerator</Link></h2>
        <p style={s.p}>Open de gratis factuurgenerator &mdash; geen account nodig. Voer je bedrijfsgegevens in, upload je logo, voeg klantinformatie toe en specificeer je diensten. De tool berekent automatisch subtotalen en BTW. Stel betalingstermijnen in &mdash; 14 of 30 dagen zijn standaard in Nederland. Exporteer als PDF en verstuur per email.</p>
        <h2 style={s.h2}>Tips voor snellere betaling</h2>
        <p style={s.p}>Verstuur facturen direct na levering. Voeg een korte bedanknotitie toe. Stuur een herinnering op de vervaldatum, niet erna. Voor terugkerende klanten: stel een vast factureringsschema in. En gebruik altijd een consistent ontwerp &mdash; het bouwt vertrouwen op.</p>
        <p style={s.p}>Combineer je facturen met een <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Contractgenerator</Link> voor formele afspraken. Gebruik <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Samenvoegen</Link> om factuur met projectsamenvatting te combineren. En genereer een <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR-code</Link> met je betaallink voor gedrukte facturen.</p>
        <Link href="/tools/invoice-generator" style={s.cta}>Maak je Gratis Factuur Nu &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
