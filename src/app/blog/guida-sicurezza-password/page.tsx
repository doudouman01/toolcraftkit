import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guida alla sicurezza: come proteggere i tuoi account nel 2026",
  description: "Crea password sicure e proteggi i tuoi account. Generatore gratuito e buone pratiche di sicurezza informatica.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>\u2190 Torna al Blog</Link>
        <h1 style={s.h1}>Guida alla sicurezza: come proteggere i tuoi account nel 2026</h1>
        <p style={s.meta}>Dicembre 2026 \u00b7 7 min di lettura</p>

        <h2 style={s.h2}>Perch\u00e9 la maggior parte delle password fallisce</h2>

        <p style={s.p}>Nel 2026, una persona media gestisce oltre 100 account online. Le password pi\u00f9 comuni restano \u00ab123456\u00bb, \u00abpassword\u00bb e \u00abqwerty\u00bb \u2014 decifrabili in meno di un secondo. Le violazioni dati hanno esposto oltre 6 miliardi di record nell&apos;ultimo anno.</p>

        <h2 style={s.h2}>Cosa rende sicura una password</h2>

        <p style={s.p}>Una password robusta ha tre propriet\u00e0: lunghezza (almeno 16 caratteri), casualit\u00e0 (nessuna parola del dizionario, nome o schema) e unicit\u00e0 (mai riutilizzata). Il <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Generatore di password</Link> crea istantaneamente password che soddisfano questi criteri.</p>

        <h2 style={s.h2}>Password manager e autenticazione a due fattori</h2>

        <p style={s.p}>Nessuno pu\u00f2 memorizzare 100 password casuali da 16 caratteri. I password manager come Bitwarden (gratuito), 1Password o quelli integrati in Chrome e Safari conservano le password in un vault cifrato. La 2FA aggiunge un livello extra: dopo la password, confermi la tua identit\u00e0 con un codice da app di autenticazione. Attivala ovunque \u2014 soprattutto email, banca e social media.</p>

        <h2 style={s.h2}>Cosa fare dopo una violazione dati</h2>

        <p style={s.p}>Cambia immediatamente la password con il <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>generatore</Link>. Se usavi la stessa altrove, cambiala ovunque. Controlla haveibeenpwned.com. Proteggi i testi sensibili con la <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>crittografia testo</Link> AES-256 direttamente nel browser.</p>

        <h2 style={s.h2}>Il futuro: Passkey</h2>

        <p style={s.p}>Le passkey sono il sostituto emergente delle password \u2014 chiavi crittografiche che si autenticano con la biometria. Google, Apple e Microsoft le supportano gi\u00e0. Non possono essere sottratte tramite phishing n\u00e9 forzate. Fino all&apos;adozione di massa, password forti + 2FA restano lo standard.</p>

        <Link href="/tools/password-generator" style={s.cta}>Genera una password sicura \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
