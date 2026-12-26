import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hur du Skapar en Professionell Faktura på 5 Minuter (Gratis)",
  description: "Steg-för-steg-guide för att skapa professionella fakturor gratis. Inget program behövs — lägg till logotyp och exportera PDF.",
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
        <h1 style={s.h1}>Skapa en Professionell Faktura p&aring; 5 Minuter</h1>
        <p style={s.meta}>December 2026 &middot; 7 min l&auml;sning</p>

        <h2 style={s.h2}>Varf&ouml;r en professionell faktura &auml;r viktig</h2>
        <p style={s.p}>En professionell faktura kommunicerar att du tar ditt f&ouml;retag p&aring; allvar. I Sverige, d&auml;r momsfakturor &auml;r lagkrav, &auml;r korrekt format inte bara professionellt utan obligatoriskt. <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Fakturageneratorn</Link> skapar rena, varumf&ouml;rkta fakturor p&aring; sekunder &mdash; l&auml;gg till logotyp, specificera tj&auml;nster, st&auml;ll in betalningsvillkor och exportera som PDF.</p>
        <h2 style={s.h2}>Obligatoriska element och tips</h2>
        <p style={s.p}>Svenska fakturor kr&auml;ver: f&ouml;retagsnamn och organisationsnummer, momsregistreringsnummer, kunduppgifter, unikt fakturanummer, datum och f&ouml;rfallodatum, specificerade tj&auml;nster med priser, momsbelopp separat, totalsumma och betalningsmetoder (Bankgiro/Plusgiro/Swish).</p>
        <p style={s.p}>S&auml;nd fakturor omedelbart efter leverans. St&auml;ll in fasta faktureringsscheman. Kombinera med <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Avtalsgeneratorn</Link> och <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Sammanfoga</Link> f&ouml;r kompletta leveranser.</p>
        <Link href="/tools/invoice-generator" style={s.cta}>Skapa din Gratisfaktura Nu &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
