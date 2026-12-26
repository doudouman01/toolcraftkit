import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QR-kode marketing: Komplet strategiguide for 2026",
  description: "Lær at bruge QR-koder til marketing. Restauranter, visitkort, emballage og events — med gratis QR-kode generator.",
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
        <h1 style={s.h1}>QR-kode marketing: Komplet strategiguide for 2026</h1>
        <p style={s.meta}>December 2026 · 8 min læsetid</p>

        <h2 style={s.h2}>Derfor virker QR-koder i 2026</h2>
        <p style={s.p}>Adoptionsbarrieren er væk. Alle ved, hvordan man scanner en QR-kode. I Danmark bruges MobilePay og digitale løsninger i vid udstrækning, så QR-koder er en naturlig del af hverdagen. Den øjeblikkelige bro mellem fysisk og digital gør QR-koder til et unikt kraftfuldt marketingværktøj.</p>

        <h2 style={s.h2}>Anvendelser: Restauranter, visitkort og emballage</h2>
        <p style={s.p}>Digitale menuer via QR-koder reducerer trykkeomkostninger og muliggør øjeblikkelige opdateringer. Opret din med <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Code Generator</Link> på 10 sekunder.</p>

        <p style={s.p}>QR-kode på visitkortet eliminerer manuel kontaktindtastning. QR-koder på produktemballage leverer efterkøbsværdi: monteringsvejledninger, videoguides, garantiregistrering eller genbestillingslinks.</p>

        <h2 style={s.h2}>Anvendelser: Events og ejendomme</h2>
        <p style={s.p}>Eventarrangører bruger QR-koder til check-in, sessionsfeedback og netværk. QR-koder på ejendomsskilte linker til virtuelle rundvisninger, plantegninger og kontaktformularer.</p>

        <h2 style={s.h2}>Bedste praksis for QR-kode design</h2>
        <p style={s.p}>Minimum 2×2 cm. Tilføj en kort opfordring til handling: &quot;Scan for menu&quot;. Test altid på flere enheder før tryk. Opret QR-koder i høj opløsning med <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Code Generator</Link> — download som PNG til digital eller SVG til print.</p>


        <Link href="/tools/qr-code-generator" style={s.cta}>Opret QR-koder gratis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
