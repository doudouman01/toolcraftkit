import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 gratis juridiske dokumentskabeloner enhver lille virksomhed har brug for",
  description: "Opret vigtige juridiske dokumenter til din virksomhed gratis — privatlivspolitik, servicevilkår, NDA og mere. På få minutter.",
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
        <h1 style={s.h1}>7 gratis juridiske dokumentskabeloner enhver lille virksomhed har brug for</h1>
        <p style={s.meta}>December 2026 · 7 min læsetid</p>

        <h2 style={s.h2}>Derfor er juridiske dokumenter nødvendige</h2>
        <p style={s.p}>At drive en lille virksomhed uden juridiske dokumenter er som at køre bil uden forsikring. I Danmark og EU kræver GDPR, at websites der indsamler persondata, har en privatlivspolitik. Bøder for manglende overholdelse kan blive betydelige.</p>

        <h2 style={s.h2}>1-3: Privatlivspolitik, Servicevilkår og NDA</h2>
        <p style={s.p}><Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Privacy Policy Generator</Link> opretter en omfattende politik baseret på din datapraksis. GDPR-kompatibel. <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>Terms of Service Generator</Link> etablerer reglerne mellem din virksomhed og dine brugere.</p>

        <p style={s.p}><Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>NDA Generator</Link> beskytter fortrolige forretningsoplysninger, når du arbejder med partnere og underleverandører.</p>

        <h2 style={s.h2}>4-7: Ansvarsfraskrivelse, GDPR, Kontrakt og AI-erklæring</h2>
        <p style={s.p}><Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Legal Disclaimer Generator</Link> beskytter mod ansvar. <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>GDPR Request Generator</Link> opretter svarskabeloner til dataindsigtsanmodninger — i EU er svarfrist 30 dage.</p>

        <p style={s.p}><Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Contract Template Generator</Link> opretter freelancekontrakter og serviceaftaler. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>AI Disclosure Generator</Link> sikrer gennemsigtighed om AI-brug.</p>

        <h2 style={s.h2}>Hvornår skal du kontakte en rigtig advokat</h2>
        <p style={s.p}>Gratis juridiske dokumentgeneratorer er fremragende udgangspunkter, men erstatter ikke juridisk rådgivning i enhver situation. Kontakt en advokat ved komplekse IP-spørgsmål, ansættelsestvister, betydelig ansvarseksponering eller internationale kontrakter.</p>


        <Link href="/tools/privacy-policy-generator" style={s.cta}>Opret din privatlivspolitik gratis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
