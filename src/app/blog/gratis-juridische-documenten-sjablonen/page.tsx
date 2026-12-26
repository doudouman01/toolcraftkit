import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 Gratis Juridische Documentsjablonen voor Kleine Bedrijven",
  description: "Genereer essentiële juridische documenten — privacybeleid, algemene voorwaarden, NDA’s en meer — gratis en in minuten.",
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
        <h1 style={s.h1}>7 Gratis Juridische Documentsjablonen voor Kleine Bedrijven</h1>
        <p style={s.meta}>December 2026 &middot; 7 min leestijd</p>

        <h2 style={s.h2}>Waarom juridische documenten essentieel zijn</h2>
        <p style={s.p}>Een klein bedrijf runnen zonder goede juridische documenten is als rijden zonder verzekering. Met de AVG (GDPR) van kracht in Nederland en de EU, riskeren bedrijven die persoonsgegevens verzamelen zonder privacybeleid aanzienlijke boetes. Gratis documentgeneratoren overbruggen dit gat: ze produceren professionele, aanpasbare sjablonen in minuten.</p>
        <h2 style={s.h2}>De 7 essenti&euml;le documenten</h2>
        <p style={s.p}>1. <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Privacybeleid</Link> &mdash; wettelijk verplicht als je persoonsgegevens verzamelt (AVG/GDPR). 2. <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>Algemene Voorwaarden</Link> &mdash; definieer acceptabel gebruik, beperk aansprakelijkheid, bescherm intellectueel eigendom. 3. <Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>Geheimhoudingsovereenkomst (NDA)</Link> &mdash; bescherm gevoelige bedrijfsinformatie bij samenwerking met derden.</p>
        <p style={s.p}>4. <Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Juridische Disclaimer</Link> &mdash; bescherming tegen aansprakelijkheid voor informatie en advies. 5. <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>AVG-verzoeksjabloon</Link> &mdash; antwoord op dataverzoeken binnen de wettelijke 30 dagen. 6. <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Contractsjabloon</Link> &mdash; formaliseer zakelijke relaties met duidelijke scope en betalingsvoorwaarden. 7. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>AI-openbaarmakingsverklaring</Link> &mdash; transparantie over AI-gebruik, steeds belangrijker onder de EU AI Act.</p>
        <h2 style={s.h2}>Wanneer een echte advocaat raadplegen</h2>
        <p style={s.p}>Gratis generators zijn uitstekende startpunten, maar vervangen niet elk juridisch advies. Raadpleeg een advocaat bij complexe IP-kwesties, arbeidsgeschillen, internationale contracten of situaties met hoge financi&euml;le belangen. Voor de basisdocumenten die elk bedrijf nodig heeft &mdash; op de website en in de operaties &mdash; dekken gratis generators 90% van de behoeften tegen nul kosten.</p>
        <Link href="/tools/privacy-policy-generator" style={s.cta}>Genereer je Privacybeleid Gratis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
