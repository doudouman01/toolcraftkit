import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kompletny Przewodnik Optymalizacji Obrazów dla Stron WWW (2026)",
  description: "Naucz się optymalizować obrazy dla szybszych stron. Kompresja, zmiana rozmiaru i formatu — darmowe narzędzia.",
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
        <h1 style={s.h1}>Kompletny Przewodnik Optymalizacji Obraz&oacute;w (2026)</h1>
        <p style={s.meta}>Grudzie&nacute; 2026 &middot; 7 min czytania</p>

        <h2 style={s.h2}>Dlaczego optymalizacja obraz&oacute;w ma znaczenie</h2>
        <p style={s.p}>Obrazy stanowi&aogon; ponad 50% wagi strony internetowej. Niezoptymalizowane obrazy to g&lstrok;&oacute;wny pow&oacute;d wolnych stron, ni&zdot;szych pozycji w Google i wysokich wsp&oacute;&lstrok;czynnik&oacute;w odrzuce&nacute;. Google u&zdot;ywa Core Web Vitals jako czynnika rankingowego. Ka&zdot;da sekunda op&oacute;&zacute;nienia zmniejsza konwersje o 7%.</p>
        <h2 style={s.h2}>Trzy kroki optymalizacji</h2>
        <p style={s.p}>Krok 1: Kompresuj z <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Kompresorem Obraz&oacute;w</Link> &mdash; redukcja 60-80% bez widocznej utraty jako&sacute;ci. Krok 2: Zmie&nacute; rozmiar z <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Zmieniarki Rozmiaru</Link> &mdash; 1200px dla blog&oacute;w. Krok 3: Wybierz format &mdash; JPEG dla zdj&eogon;&cacute;, PNG dla przezroczysto&sacute;ci, WebP jako optymalny domy&sacute;lny. <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Konwerter Format&oacute;w</Link> prze&lstrok;&aogon;cza mi&eogon;dzy formatami.</p>
        <p style={s.p}>Przypadki specjalne: <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>HEIC na JPG</Link> dla zdj&eogon;&cacute; iPhone. <Link href="/tools/svg-to-png" style={{ color: "#0D9488" }}>SVG na PNG</Link> dla ikon. <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Usuwanie T&lstrok;a</Link> dla czystych zdj&eogon;&cacute; produkt&oacute;w.</p>
        <Link href="/tools/image-compressor" style={s.cta}>Skompresuj Obrazy Za Darmo &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
