import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sådan opretter du en professionel faktura på 5 minutter (gratis)",
  description: "Trin-for-trin guide til at oprette professionelle fakturaer gratis. Tilføj dit logo, specificer ydelser og eksportér som PDF.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← Tilbage til Blog</Link>
        <h1 style={s.h1}>Sådan opretter du en professionel faktura på 5 minutter (gratis)</h1>
        <p style={s.meta}>December 2026 · 6 min læsetid</p>

        <h2 style={s.h2}>Derfor er professionelle fakturaer vigtige</h2>
        <p style={s.p}>En professionel faktura gør mere end at bede om betaling — den kommunikerer, at du tager din virksomhed alvorligt. Kunder, der modtager rene, velformaterede fakturaer, betaler hurtigere og stoler mere på dig. I Danmark er korrekt fakturering også vigtig for moms-afregning og bogføring.</p>

        <h2 style={s.h2}>Hvad enhver faktura skal indeholde</h2>
        <p style={s.p}>Din faktura skal indeholde: virksomhedsnavn og kontaktoplysninger, kundens navn og adresse, et unikt fakturanummer, udstedelsesdato og betalingsfrist, en specificeret liste over ydelser eller produkter med mængder og priser, det samlede beløb inklusive moms, og dine accepterede betalingsmetoder.</p>

        <h2 style={s.h2}>Trin-for-trin oprettelse</h2>
        <p style={s.p}>Åbn <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>den gratis Invoice Generator</Link> — ingen konto nødvendig. Værktøjet kører i din browser og behandler alt lokalt på din enhed. Dine finansielle data sendes aldrig til eksterne servere.</p>

        <p style={s.p}>Indtast dine virksomhedsoplysninger, upload dit logo, tilføj kundeoplysninger. List hver ydelse som en separat post — beskrivelse, mængde og enhedspris. Sæt betalingsfrist og accepterede betalingsmetoder. Klik eksportér og download din faktura som PDF.</p>

        <h2 style={s.h2}>Tips til hurtigere betaling</h2>
        <p style={s.p}>Send fakturaen umiddelbart efter levering. Følg op på forfaldsdatoen, ikke efter. Kombinér fakturaer med en <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Contract Template Generator</Link> og brug <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> til at samle dokumenter.</p>


        <Link href="/tools/invoice-generator" style={s.cta}>Opret din gratis faktura →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
