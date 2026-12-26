import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jak Stworzyć Profesjonalną Fakturę w 5 Minut (Za Darmo)",
  description: "Przewodnik krok po kroku do tworzenia profesjonalnych faktur za darmo. Bez oprogramowania — dodaj logo i eksportuj PDF.",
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
        <h1 style={s.h1}>Jak Stworzy&cacute; Profesjonaln&aogon; Faktur&eogon; w 5 Minut</h1>
        <p style={s.meta}>Grudzie&nacute; 2026 &middot; 7 min czytania</p>

        <h2 style={s.h2}>Dlaczego profesjonalna faktura ma znaczenie</h2>
        <p style={s.p}>Profesjonalna faktura komunikuje, &zdot;e traktujesz sw&oacute;j biznes powa&zdot;nie. W Polsce, gdzie faktura VAT jest dokumentem prawnym, poprawna opmaak jest obowi&aogon;zkowa. <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Generator Faktur</Link> tworzy czyste, markowe faktury w sekundy &mdash; dodaj logo, wyszczeg&oacute;lnij us&lstrok;ugi, ustaw terminy p&lstrok;atno&sacute;ci i eksportuj jako PDF. Wszystko przetwarzane lokalnie w przegl&aogon;darce.</p>
        <h2 style={s.h2}>Elementy wymagane i wskaz&oacute;wki</h2>
        <p style={s.p}>Ka&zdot;da faktura wymaga: nazwy firmy i NIP, danych klienta, numeru faktury, daty wystawienia i p&lstrok;atno&sacute;ci, wyszczeg&oacute;lnionych us&lstrok;ug z cenami, kwoty VAT i &lstrok;&aogon;cznej, metod p&lstrok;atno&sacute;ci. Wysy&lstrok;aj faktury natychmiast po dostarczeniu pracy. Ustaw sta&lstrok;y harmonogram rozlicze&nacute; dla sta&lstrok;ych klient&oacute;w.</p>
        <p style={s.p}>Uzupe&lstrok;nij faktury o <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Generator Kontrakt&oacute;w</Link> i <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>&Lstrok;&aogon;czenie PDF</Link> do &lstrok;&aogon;czenia faktury z podsumowaniem projektu.</p>
        <Link href="/tools/invoice-generator" style={s.cta}>Stw&oacute;rz Darmow&aogon; Faktur&eogon; Teraz &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
