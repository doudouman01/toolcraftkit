import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marketing Kodami QR: Kompletny Przewodnik Strategiczny na 2026",
  description: "Naucz się używać kodów QR w marketingu. Menu, wizytówki, opakowania, wydarzenia — z darmowym generatorem.",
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
        <h1 style={s.h1}>Marketing Kodami QR: Przewodnik na 2026</h1>
        <p style={s.meta}>Grudzie&nacute; 2026 &middot; 7 min czytania</p>

        <h2 style={s.h2}>Dlaczego kody QR dzia&lstrok;aj&aogon; w 2026</h2>
        <p style={s.p}>Bariera adopcji znikn&eogon;&lstrok;a. Ka&zdot;dy aparat smartfona czyta kody QR natywnie. Ta powszechno&sacute;&cacute; sprawia, &zdot;e kody QR konwertuj&aogon; niezawodnie we wszystkich grupach demograficznych &mdash; od restauracji po nieruchomo&sacute;ci.</p>
        <h2 style={s.h2}>Zastosowania i najlepsze praktyki</h2>
        <p style={s.p}>Restauracje: cyfrowe menu oszcz&eogon;dzaj&aogon; druku i umo&zdot;liwiaj&aogon; wieloj&eogon;zyczny dost&eogon;p. Wizyt&oacute;wki: QR kod linkuje do vCard lub portfolio. Opakowania: instrukcje, gwarancje, zam&oacute;wienia powt&oacute;rne. Wydarzenia: check-in, feedback, networking. Nieruchomo&sacute;ci: wirtualne wycieczki na tablicach &quot;Na Sprzeda&zdot;&quot;.</p>
        <p style={s.p}>Minimum 2&times;2 cm, zawsze z CTA, testuj na wielu urz&aogon;dzeniach. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Generator Kod&oacute;w QR</Link> tworzy kody w sekundy &mdash; PNG dla cyfrowych, SVG dla druku. Bez konta, bez znak&oacute;w wodnych.</p>
        <Link href="/tools/qr-code-generator" style={s.cta}>Generuj Kody QR Za Darmo &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
