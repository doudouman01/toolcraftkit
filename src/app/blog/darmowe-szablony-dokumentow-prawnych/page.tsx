import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 Darmowych Szablonów Dokumentów Prawnych dla Małych Firm",
  description: "Generuj dokumenty prawne dla firmy — polityki prywatności, regulaminy, NDA i inne — za darmo w minuty.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>&larr; Powr&oacute;t do Bloga</Link>
        <h1 style={s.h1}>7 Darmowych Szablon&oacute;w Dokument&oacute;w Prawnych</h1>
        <p style={s.meta}>Grudzie&nacute; 2026 &middot; 7 min czytania</p>

        <h2 style={s.h2}>Dlaczego dokumenty prawne s&aogon; niezb&eogon;dne</h2>
        <p style={s.p}>Z RODO obowi&aogon;zuj&aogon;cym w Polsce i UE, firmy zbieraj&aogon;ce dane osobowe bez polityki prywatno&sacute;ci ryzykuj&aogon; kary. <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Generator Polityki Prywatno&sacute;ci</Link> tworzy kompleksow&aogon; polityk&eogon; w mniej ni&zdot; 2 minuty. <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>Generator Regulaminu</Link> definiuje zasady korzystania z us&lstrok;ug.</p>
        <h2 style={s.h2}>Pe&lstrok;na lista dokument&oacute;w</h2>
        <p style={s.p}>3. <Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>NDA</Link> &mdash; ochrona poufnych informacji. 4. <Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Disclaimer Prawny</Link> &mdash; ochrona przed odpowiedzialno&sacute;ci&aogon;. 5. <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>Szablon &Zdot;&aogon;dania RODO</Link> &mdash; odpowied&zacute; na wnioski o dane w ci&aogon;gu 30 dni. 6. <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Szablon Umowy</Link> &mdash; formalizacja relacji biznesowych. 7. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>Deklaracja AI</Link> &mdash; przejrzysto&sacute;&cacute; w u&zdot;yciu AI.</p>
        <p style={s.p}>Darmowe generatory pokrywaj&aogon; 90% potrzeb. Konsultuj prawnika przy z&lstrok;o&zdot;onych kwestiach w&lstrok;asno&sacute;ci intelektualnej, sporach pracowniczych lub umowach mi&eogon;dzynarodowych.</p>
        <Link href="/tools/privacy-policy-generator" style={s.cta}>Wygeneruj Polityk&eogon; Prywatno&sacute;ci Za Darmo &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
