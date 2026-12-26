import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Adgangskodeguide: Sådan beskytter du dine konti i 2026",
  description: "Lær at oprette stærke adgangskoder og beskytte dine konti mod databrud. Gratis adgangskodegenerator og sikkerhedstips.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← Tilbage til Blog</Link>
        <h1 style={s.h1}>Adgangskodeguide: Sådan beskytter du dine konti i 2026</h1>
        <p style={s.meta}>December 2026 · 7 min læsetid</p>

        <h2 style={s.h2}>Hvorfor de fleste adgangskoder fejler</h2>
        <p style={s.p}>De mest almindelige adgangskoder i 2026 er stadig &quot;123456&quot;, &quot;password&quot; og &quot;qwerty&quot;. De kan knækkes på under et sekund. Selv tilsyneladende smarte adgangskoder som &quot;P@ssw0rd!&quot; falder inden for minutter ved ordbogsangreb.</p>

        <h2 style={s.h2}>Hvad gør en adgangskode stærk</h2>
        <p style={s.p}>Tre egenskaber: længde (mindst 16 tegn), tilfældighed (ingen ordbogsord, navne eller mønstre) og unikhed (aldrig genbrugt). <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link> opretter adgangskoder der opfylder disse kriterier øjeblikkeligt.</p>

        <h2 style={s.h2}>Adgangskodeadministratorer og to-faktor-autentificering</h2>
        <p style={s.p}>Ingen kan huske 100 unikke 16-tegns tilfældige adgangskoder. Adgangskodeadministratorer som Bitwarden (gratis) gemmer dine adgangskoder i en krypteret boks. Aktivér to-faktor-autentificering på alle konti der understøtter det — især e-mail, bank og sociale medier.</p>

        <h2 style={s.h2}>Hvad du skal gøre efter et databrud</h2>
        <p style={s.p}>Skift straks din adgangskode med <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link>. Aktivér 2FA. Tjek haveibeenpwned.com. Kryptér følsom tekst med <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>Text Encryption</Link> inden du deler den.</p>


        <Link href="/tools/password-generator" style={s.cta}>Opret en stærk adgangskode →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
