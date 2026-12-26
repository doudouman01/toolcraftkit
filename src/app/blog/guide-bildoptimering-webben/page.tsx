import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Komplett Guide till Bildoptimering för Webben (2026)",
  description: "Lär dig optimera bilder för snabbare webbplatser. Komprimera, ändra storlek och förbättra Core Web Vitals.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>&larr; Tillbaka till Bloggen</Link>
        <h1 style={s.h1}>Komplett Guide till Bildoptimering (2026)</h1>
        <p style={s.meta}>December 2026 &middot; 7 min l&auml;sning</p>

        <h2 style={s.h2}>Varf&ouml;r bildoptimering &auml;r avg&ouml;rande</h2>
        <p style={s.p}>Bilder st&aring;r f&ouml;r &ouml;ver 50% av en genomsnittlig webbsidas totalvikt. Google anv&auml;nder Core Web Vitals som rankingfaktor. Varje sekunds f&ouml;rdr&ouml;jning minskar konverteringar med 7%. F&ouml;r en svensk e-handelsbutik med 1 miljon kr/m&aring;nad i oms&auml;ttning &auml;r det 70 000 kr i f&ouml;rlorade int&auml;kter fr&aring;n l&aring;ngsamma bilder.</p>
        <h2 style={s.h2}>Tre steg till optimerade bilder</h2>
        <p style={s.p}>Steg 1: Komprimera med <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Bildkomprimeraren</Link> &mdash; 60-80% minskning utan synlig kvalitetsf&ouml;rlust. Steg 2: &Auml;ndra storlek med <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Bildstorleks&auml;ndraren</Link> &mdash; 1200px f&ouml;r bloggbilder. Steg 3: V&auml;lj r&auml;tt format &mdash; JPEG f&ouml;r foton, PNG f&ouml;r transparens, WebP som optimal standard.</p>
        <p style={s.p}>Specialfall: <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>HEIC till JPG</Link> f&ouml;r iPhone-foton. <Link href="/tools/svg-to-png" style={{ color: "#0D9488" }}>SVG till PNG</Link> f&ouml;r ikoner. <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Bakgrundsborttagare</Link> f&ouml;r rena produktbilder.</p>
        <Link href="/tools/image-compressor" style={s.cta}>Komprimera dina Bilder Gratis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
