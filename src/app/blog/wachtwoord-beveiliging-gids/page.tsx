import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wachtwoordbeveiliging: Hoe Bescherm je je Accounts in 2026",
  description: "Leer sterke wachtwoorden maken en je accounts beschermen. Gratis wachtwoordgenerator en beveiligingstips.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>&larr; Terug naar Blog</Link>
        <h1 style={s.h1}>Wachtwoordbeveiliging: Bescherm je Accounts in 2026</h1>
        <p style={s.meta}>December 2026 &middot; 7 min leestijd</p>

        <h2 style={s.h2}>Het beveiligingslandschap in 2026</h2>
        <p style={s.p}>De gemiddelde persoon beheert meer dan 100 online accounts. Datalekken hebben het afgelopen jaar meer dan 6 miljard records blootgelegd. In Nederland zijn phishing via SMS (smishing) en nepfacturen per e-mail veelvoorkomende aanvalsvectoren. De meest gebruikte wachtwoorden zijn nog steeds &quot;123456&quot; en &quot;wachtwoord&quot; &mdash; deze kunnen in minder dan &eacute;&eacute;n seconde worden gekraakt.</p>
        <h2 style={s.h2}>Sterke wachtwoorden en managers</h2>
        <p style={s.p}>Een sterk wachtwoord heeft drie eigenschappen: lengte (minimaal 16 tekens), willekeur (geen woordenboekwoorden of patronen) en uniciteit (nooit hergebruikt). De <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Wachtwoordgenerator</Link> maakt wachtwoorden die aan al deze criteria voldoen. Gebruik een wachtwoordmanager (Bitwarden is gratis) om al je unieke wachtwoorden op te slaan. Je onthoudt &eacute;&eacute;n sterk hoofdwachtwoord.</p>
        <h2 style={s.h2}>Tweefactorauthenticatie en na een datalek</h2>
        <p style={s.p}>Schakel 2FA in op elke account die het ondersteunt &mdash; vooral e-mail, bankieren en sociale media. Gebruik een authenticator-app (Google Authenticator, Authy) in plaats van SMS. Na een datalek: wijzig direct je wachtwoord met de <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Wachtwoordgenerator</Link>, schakel 2FA in, controleer haveibeenpwned.com. Versleutel gevoelige tekst met de <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>Tekstversleuteling</Link> &mdash; AES-256-GCM direct in je browser.</p>
        <Link href="/tools/password-generator" style={s.cta}>Genereer een Sterk Wachtwoord Gratis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
