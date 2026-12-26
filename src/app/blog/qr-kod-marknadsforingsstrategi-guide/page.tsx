import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QR-kod Marknadsföring: Komplett Strategiguide för 2026",
  description: "Lär dig använda QR-koder för marknadsföring. Menyer, visitkort, förpackningar, event — med gratis generator.",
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
        <h1 style={s.h1}>QR-kod Marknadsf&ouml;ring: Strategiguide 2026</h1>
        <p style={s.meta}>December 2026 &middot; 7 min l&auml;sning</p>

        <h2 style={s.h2}>Varf&ouml;r QR-koder fungerar 2026</h2>
        <p style={s.p}>Adoptionsbarri&auml;ren &auml;r borta. Alla vet hur man skannar en QR-kod &mdash; Swish-betalningar och pandemin normaliserade det i Sverige. Restauranger, visitkort, f&ouml;rpackningar, event och fastigheter &mdash; en QR-kod skapar en friktionsfri v&auml;g fr&aring;n den fysiska v&auml;rlden till din digitala n&auml;rvaro.</p>
        <h2 style={s.h2}>Anv&auml;ndningsomr&aring;den och b&auml;sta praxis</h2>
        <p style={s.p}>Restauranger: digitala menyer sparar tryckkostnader. Visitkort: QR-kod till vCard eller portfolio. F&ouml;rpackningar: monteringsanvisningar, garantiregistrering. Event: incheckning och feedback. Fastigheter: virtuella visningar p&aring; Till Salu-skyltar. Skapa med <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR-kodgeneratorn</Link> p&aring; sekunder.</p>
        <p style={s.p}>Minimum 2&times;2 cm, alltid med uppmaning till handling, testa p&aring; flera enheter, l&auml;nka till mobilv&auml;nliga sidor. Ladda ner som PNG f&ouml;r digitalt eller SVG f&ouml;r tryck.</p>
        <Link href="/tools/qr-code-generator" style={s.cta}>Generera QR-koder Gratis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
