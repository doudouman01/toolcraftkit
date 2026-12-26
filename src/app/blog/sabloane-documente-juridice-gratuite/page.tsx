import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 sabloane gratuite de documente juridice pentru afaceri mici",
  description: "Genereaza documente juridice esentiale — politici de confidentialitate, termeni, NDA si declinari — gratuit in cateva minute.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← Inapoi la Blog</Link>
        <h1 style={s.h1}>7 sabloane gratuite de documente juridice pentru fiecare afacere mica</h1>
        <p style={s.meta}>Decembrie 2026 · 7 min citire</p>

        <h2 style={s.h2}>De ce conteaza documentele juridice</h2>
        <p style={s.p}>Conducerea unei afaceri mici fara documente juridice adecvate este riscanta. In Romania, GDPR si legislatia nationala privind protectia datelor impun cerinte stricte. Angajarea unui avocat costa mii de euro.</p>
        <p style={s.p}>Generatoarele gratuite produc sabloane profesionale personalizabile in cateva minute, acoperind elementele de baza care iti protejeaza afacerea de la inceput.</p>

        <h2 style={s.h2}>1-4. Politica de confidentialitate, Termeni, NDA si Declinare</h2>
        <p style={s.p}><Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Generatorul de politici de confidentialitate</Link> creeaza o politica bazata pe practicile tale de colectare a datelor. <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>Generatorul de termeni si conditii</Link> produce documente care limiteaza raspunderea ta.</p>
        <p style={s.p}><Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>Generatorul NDA</Link> creeaza acorduri de confidentialitate. <Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Generatorul de declinari</Link> acopera declinari generale, afiliate si specifice industriei.</p>

        <h2 style={s.h2}>5-7. GDPR, Contracte si Declaratie AI</h2>
        <p style={s.p}><Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>Generatorul de solicitari GDPR</Link> este esential pentru clientii europeni. <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Generatorul de sabloane de contract</Link> creeaza contracte de freelance clare.</p>
        <p style={s.p}><Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>Generatorul de declaratii AI</Link> creeaza declaratii de transparenta. Consulta un avocat pentru probleme complexe de proprietate intelectuala sau contracte internationale.</p>

        <Link href="/tools/privacy-policy-generator" style={s.cta}>Genereaza politica de confidentialitate gratuit →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
