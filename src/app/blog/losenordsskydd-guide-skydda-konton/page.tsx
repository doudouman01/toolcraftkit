import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lösenordsskydd: Hur du Skyddar dina Konton 2026",
  description: "Lär dig skapa starka lösenord och skydda dina konton. Gratis lösenordsgenerator och säkerhetstips.",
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
        <h1 style={s.h1}>L&ouml;senordsskydd: Skydda dina Konton 2026</h1>
        <p style={s.meta}>December 2026 &middot; 7 min l&auml;sning</p>

        <h2 style={s.h2}>S&auml;kerhetslandskapet 2026</h2>
        <p style={s.p}>Genomsnittspersonen hanterar &ouml;ver 100 onlinekonton. Datal&auml;ckor exponerade &ouml;ver 6 miljarder poster senaste &aring;ret. I Sverige &auml;r phishing via SMS och falska e-postmeddelanden vanliga attackvektorer. De vanligaste l&ouml;senorden &auml;r fortfarande &quot;123456&quot; och &quot;password&quot;.</p>
        <h2 style={s.h2}>Starka l&ouml;senord och kontoskydd</h2>
        <p style={s.p}>Ett starkt l&ouml;senord har minst 16 tecken, &auml;r slumpm&auml;ssigt och unikt. <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>L&ouml;senordsgeneratorn</Link> skapar s&aring;dana l&ouml;senord direkt. Anv&auml;nd en l&ouml;senordshanterare (Bitwarden &auml;r gratis). Aktivera 2FA p&aring; varje konto &mdash; s&auml;rskilt e-post, bank och sociala medier.</p>
        <p style={s.p}>Efter en datal&auml;cka: &auml;ndra l&ouml;senord direkt, aktivera 2FA, kontrollera haveibeenpwned.com. Kryptera k&auml;nslig text med <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>Textkryptering</Link> &mdash; AES-256-GCM direkt i webbl&auml;saren.</p>
        <Link href="/tools/password-generator" style={s.cta}>Generera ett Starkt L&ouml;senord Gratis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
