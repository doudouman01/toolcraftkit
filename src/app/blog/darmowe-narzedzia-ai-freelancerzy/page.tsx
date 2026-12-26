import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "10 Darmowych Narzędzi AI, Które Każdy Freelancer Potrzebuje w 2026",
  description: "Odkryj 10 darmowych narzędzi AI, które oszczędzają freelancerom godziny tygodniowo. Pisanie, fakturowanie, grafika i więcej.",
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
        <h1 style={s.h1}>10 Darmowych Narz&eogon;dzi AI dla Freelancer&oacute;w w 2026</h1>
        <p style={s.meta}>Grudzie&nacute; 2026 &middot; 8 min czytania</p>

        <h2 style={s.h2}>Dlaczego freelancerzy potrzebuj&aogon; AI w 2026</h2>
        <p style={s.p}>Freelancing w 2026 roku oznacza pe&lstrok;nienie ka&zdot;dej roli &mdash; pisarza, grafika, ksi&eogon;gowego, marketera i kierownika projektu. Dobra wiadomo&sacute;&cacute; jest taka, &zdot;e narz&eogon;dzia AI obs&lstrok;uguj&aogon; teraz powtarzalne cz&eogon;&sacute;ci ka&zdot;dej roli, uwalniaj&aogon;c Ci&eogon; do kreatywnej pracy, za kt&oacute;r&aogon; klienci faktycznie p&lstrok;ac&aogon;. Oto 10 darmowych narz&eogon;dzi, kt&oacute;re oszcz&eogon;dzaj&aogon; freelancerom godziny tygodniowo.</p>
        <h2 style={s.h2}>Narz&eogon;dzia do pisania i komunikacji</h2>
        <p style={s.p}><Link href="/tools/ai-content-rewriter" style={{ color: "#0D9488" }}>AI Content Rewriter</Link> bierze Tw&oacute;j szkic i sugeruje czystsze sformu&lstrok;owania i lepsze s&lstrok;owa. <Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>Generator Prompt&oacute;w AI</Link> pomaga tworzy&cacute; ustrukturyzowane polecenia dla ChatGPT. <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Generator Faktur</Link> tworzy profesjonalne faktury w sekundy &mdash; dodaj logo, wyszczeg&oacute;lnij us&lstrok;ugi i eksportuj jako PDF. Niezb&eogon;dne dla polskich freelancer&oacute;w wystawiaj&aogon;cych faktury VAT.</p>
        <h2 style={s.h2}>Narz&eogon;dzia wizualne i dokumentowe</h2>
        <p style={s.p}><Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Kompresor Obraz&oacute;w</Link> zmniejsza rozmiar plik&oacute;w o 80% bez widocznej utraty jako&sacute;ci. <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>&Lstrok;&aogon;czenie PDF</Link> &lstrok;&aogon;czy wiele dokument&oacute;w w jeden profesjonalny PDF. <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Generator Hase&lstrok;</Link> tworzy silne, unikalne has&lstrok;a dla ka&zdot;dego konta klienta. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Generator Kod&oacute;w QR</Link> zamienia ka&zdot;dy URL w skanowalny kod na wizyt&oacute;wki.</p>
        <h2 style={s.h2}>Dlaczego darmowe narz&eogon;dzia maj&aogon; znaczenie</h2>
        <p style={s.p}>Subskrypcje sumuj&aogon; si&eogon; szybko. Narz&eogon;dzie za 50 z&lstrok;/miesi&aogon;c tu, us&lstrok;uga za 100 z&lstrok;/miesi&aogon;c tam &mdash; i Twoje koszty sta&lstrok;e zjadaj&aogon; mar&zdot;e. Darmowe narz&eogon;dzia bez rejestracji pozwalaj&aogon; pracowa&cacute; wydajnie bez miesi&eogon;cznego obci&aogon;&zdot;enia. <Link href="/tools/text-compare" style={{ color: "#0D9488" }}>Por&oacute;wnywarka Tekst&oacute;w</Link> i <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>Generator Deklaracji AI</Link> uzupe&lstrok;niaj&aogon; zestaw narz&eogon;dzi ka&zdot;dego freelancera.</p>
        <Link href="/tools/invoice-generator" style={s.cta}>Wypr&oacute;buj Generator Faktur Za Darmo &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
