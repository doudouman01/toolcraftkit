import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Przewodnik PDF: Łączenie, Dzielenie, Konwersja i Kompresja (Za Darmo)",
  description: "Opanuj pracę z PDF darmowymi narzędziami. Łącz, dziel, kompresuj i konwertuj PDF-y w przeglądarce.",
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
        <h1 style={s.h1}>Przewodnik PDF: &Lstrok;&aogon;czenie, Dzielenie, Konwersja i Kompresja</h1>
        <p style={s.meta}>Grudzie&nacute; 2026 &middot; 7 min czytania</p>

        <h2 style={s.h2}>Uniwersalny format dokument&oacute;w</h2>
        <p style={s.p}>PDF-y to uniwersalny format &mdash; umowy, faktury, raporty i formularze. <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>&Lstrok;&aogon;czenie PDF</Link> &lstrok;&aogon;czy wiele plik&oacute;w w jeden dokument. <Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>Dzielenie PDF</Link> wyodr&eogon;bnia wybrane strony. <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>Kompresja PDF</Link> zmniejsza rozmiar o 70-80%.</p>
        <h2 style={s.h2}>Konwersja i bezpiecze&nacute;stwo</h2>
        <p style={s.p}><Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF na Word</Link> zachowuje formatowanie i tabele. <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word na PDF</Link> tworzy uniwersalnie czytelne PDF-y. <Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Obraz na PDF</Link> zamienia zdj&eogon;cia dokument&oacute;w w PDF-y. Wszystkie narz&eogon;dzia przetwarzaj&aogon; lokalne w przegl&aogon;darce &mdash; Twoje pliki nigdy nie opuszczaj&aogon; urz&aogon;dzenia, zgodnie z RODO.</p>
        <Link href="/tools/pdf-merge" style={s.cta}>&Lstrok;&aogon;cz PDF-y Za Darmo &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
