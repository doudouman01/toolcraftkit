import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Passwort-Sicherheit: So sch\u00fctzen Sie Ihre Konten 2026",
  description: "Starke Passw\u00f6rter erstellen und Konten sch\u00fctzen. Kostenloser Passwortgenerator und Best Practices f\u00fcr Cyberhygiene.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>\u2190 Zur\u00fcck zum Blog</Link>
        <h1 style={s.h1}>Passwort-Sicherheit: So sch\u00fctzen Sie Ihre Konten 2026</h1>
        <p style={s.meta}>Dezember 2026 \u00b7 7 Min. Lesezeit</p>

        <h2 style={s.h2}>Warum die meisten Passw\u00f6rter versagen</h2>

        <p style={s.p}>2026 verwaltet eine durchschnittliche Person \u00fcber 100 Online-Konten. Die h\u00e4ufigsten Passw\u00f6rter bleiben \u00ab123456\u00bb, \u00abpassword\u00bb und \u00abqwerty\u00bb \u2014 in unter einer Sekunde geknackt. Datenlecks haben im vergangenen Jahr \u00fcber 6 Milliarden Datens\u00e4tze offengelegt. Das BSI (Bundesamt f\u00fcr Sicherheit in der Informationstechnik) empfiehlt mindestens 16 Zeichen.</p>

        <h2 style={s.h2}>Was ein sicheres Passwort ausmacht</h2>

        <p style={s.p}>Ein sicheres Passwort hat drei Eigenschaften: L\u00e4nge (mindestens 16 Zeichen), Zuf\u00e4lligkeit (keine W\u00f6rterbuchw\u00f6rter, Namen oder Muster) und Einzigartigkeit (nie wiederverwendet). Der <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Passwortgenerator</Link> erstellt sofort Passw\u00f6rter, die diese Kriterien erf\u00fcllen.</p>

        <h2 style={s.h2}>Passwort-Manager und Zwei-Faktor-Authentifizierung</h2>

        <p style={s.p}>Niemand kann 100 zuf\u00e4llige 16-Zeichen-Passw\u00f6rter auswendig lernen. Passwort-Manager wie Bitwarden (kostenlos), 1Password oder die integrierten Manager in Chrome und Safari speichern Ihre Passw\u00f6rter verschl\u00fcsselt. 2FA f\u00fcgt eine zweite Schutzschicht hinzu: Nach dem Passwort best\u00e4tigen Sie Ihre Identit\u00e4t mit einem Authenticator-Code. Aktivieren Sie 2FA \u00fcberall \u2014 besonders bei E-Mail, Banking und sozialen Medien.</p>

        <h2 style={s.h2}>Nach einem Datenleck handeln</h2>

        <p style={s.p}>\u00c4ndern Sie sofort Ihr Passwort mit dem <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Generator</Link>. Wenn Sie dasselbe Passwort anderswo verwendeten, \u00e4ndern Sie es \u00fcberall. Pr\u00fcfen Sie haveibeenpwned.com. Sch\u00fctzen Sie sensible Texte mit dem <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>Textverschl\u00fcsselung</Link> direkt im Browser.</p>

        <h2 style={s.h2}>Die Zukunft: Passkeys</h2>

        <p style={s.p}>Passkeys sind der aufkommende Ersatz f\u00fcr Passw\u00f6rter \u2014 kryptographische Schl\u00fcssel auf Ihrem Ger\u00e4t, die sich per Biometrie authentifizieren. Google, Apple und Microsoft unterst\u00fctzen Passkeys bereits. Sie k\u00f6nnen nicht gephisht, nicht wiederverwendet und nicht per Brute-Force geknackt werden. Bis zur breiten Einf\u00fchrung bleiben starke Passw\u00f6rter plus 2FA der Goldstandard.</p>

        <Link href="/tools/password-generator" style={s.cta}>Sicheres Passwort erstellen \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
