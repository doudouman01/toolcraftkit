import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Průvodce Bezpečností Hesel: Jak Chránit Účty v roce 2026",
  description: "Naučte se vytvářet silná hesla a chránit účty před narušením. Bezplatný generátor hesel a bezpečnostní tipy.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← Zpět na Blog</Link>
        <h1 style={s.h1}>Průvodce Bezpečností Hesel: Jak Chránit Své Účty v roce 2026</h1>
        <p style={s.meta}>Prosinec 2026 · 7 min čtení</p>

        <p style={s.p}>V roce 2026 průměrný člověk spravuje přes 100 online účtů. E-mail, bankovnictví, sociální sítě, nákupy, streaming, pracovní nástroje — každý z nich je potenciální vstupní bod pro hackery. Úniky dat odhalily přes 6 miliard záznamů za poslední rok a nejčastější vektor útoku zůstává nejjednodušší: slabá nebo opakovaně používaná hesla. Tento průvodce vysvětluje, jak se chránit. V České republice vzrostl počet kybernetických útoků na malé firmy o 40 % za poslední dva roky.</p>
        <h2 style={s.h2}>Proč většina hesel selhává</h2>
        <p style={s.p}>Nejčastější hesla v roce 2026 jsou stále &quot;123456&quot;, &quot;password&quot; a &quot;qwerty&quot;. Lze je prolomit za méně než sekundu. I zdánlivě chytrá hesla jako &quot;Heslo123!&quot; padají během minut při slovníkovém útoku. Základní problém je, že lidé jsou předvídatelní — používáme jména, data a vzory, které nám připadají náhodné, ale pro počítače jsou triviální.</p>
        <h2 style={s.h2}>Co dělá heslo silným</h2>
        <p style={s.p}>Silné heslo má tři vlastnosti: délku (alespoň 16 znaků), náhodnost (žádná slovníková slova, jména nebo vzory) a jedinečnost (nikdy opakované použití). <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link> vytváří hesla splňující tato kritéria okamžitě. Vygenerujte unikátní pro každý účet.</p>
        <h2 style={s.h2}>Řešení: Password Manager</h2>
        <p style={s.p}>Nikdo si nezapamatuje 100 unikátních 16znakových náhodných hesel. Proto existují password managery. Nástroje jako Bitwarden (zdarma), 1Password nebo vestavěné managery v Chrome, Safari a Firefoxu ukládají hesla v šifrovaném trezoru, automaticky je vyplňují na přihlašovacích stránkách a synchronizují mezi zařízeními. Zapamatujete si jedno silné hlavní heslo a manager se postará o zbytek.</p>
        <h2 style={s.h2}>Dvoufaktorové ověření (2FA)</h2>
        <p style={s.p}>I nejsilnější heslo může být kompromitováno, pokud samotná služba utrpí únik. 2FA přidává druhou vrstvu: po zadání hesla potvrdíte identitu kódem z authenticator aplikace (Google Authenticator, Authy), hardwarovým klíčem (YubiKey) nebo SMS. Zapněte 2FA na každém účtu, který to podporuje — zejména e-mail, bankovnictví a sociální sítě.</p>
        <h2 style={s.h2}>Co dělat po úniku dat</h2>
        <p style={s.p}>Pokud služba oznámí únik dat, jednejte okamžitě: změňte heslo pomocí <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link> pro nové náhodné heslo. Pokud jste používali stejné heslo jinde, změňte ho všude. Zapněte 2FA. Zkontrolujte haveibeenpwned.com. A sledujte účty pro neobvyklou aktivitu.</p>
        <h2 style={s.h2}>Budoucnost s Passkeys</h2>
        <p style={s.p}>Passkeys jsou nastupující náhradou hesel — kryptografické klíče uložené na vašem zařízení, které se ověřují pomocí biometrie (otisk prstu, rozpoznání obličeje). Google, Apple a Microsoft nyní passkeys podporují. Nelze je ukrást, opakovaně použít ani prolomit hrubou silou. Do plné adopce zůstávají silná unikátní hesla + 2FA zlatým standardem.</p>
        <h2 style={s.h2}>Bezpečnostní sada nástrojů</h2>
        <p style={s.p}>Šifrujte citlivý text před sdílením pomocí <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>Text Encryption</Link> — používá šifrování AES-256-GCM přímo v prohlížeči. Generujte silná hesla pomocí <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link>. A chraňte data návštěvníků implementací řádných <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Zásad ochrany údajů</Link>.</p>

        <Link href="/tools/password-generator" style={s.cta}>Vygenerujte Silné Heslo Zdarma →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
