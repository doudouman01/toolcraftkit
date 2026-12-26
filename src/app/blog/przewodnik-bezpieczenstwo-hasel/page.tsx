import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bezpieczeństwo Haseł: Jak Chronić Swoje Konta w 2026",
  description: "Naucz się tworzyć silne hasła i chronić konta. Darmowy generator haseł i najlepsze praktyki bezpieczeństwa.",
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
        <h1 style={s.h1}>Bezpiecze&nacute;stwo Hase&lstrok;: Chro&nacute; Swoje Konta w 2026</h1>
        <p style={s.meta}>Grudzie&nacute; 2026 &middot; 7 min czytania</p>

        <h2 style={s.h2}>Krajobraz bezpiecze&nacute;stwa w 2026</h2>
        <p style={s.p}>Przeci&eogon;tna osoba zarz&aogon;dza ponad 100 kontami online. Wycieki danych ods&lstrok;oni&lstrok;y ponad 6 miliard&oacute;w rekord&oacute;w w ostatnim roku. W Polsce phishing przez SMS i fa&lstrok;szywe e-maile to najcz&eogon;stsze wektory atak&oacute;w. Najcz&eogon;&sacute;ciej u&zdot;ywane has&lstrok;a to nadal &quot;123456&quot; i &quot;password&quot;.</p>
        <h2 style={s.h2}>Silne has&lstrok;a i ochrona kont</h2>
        <p style={s.p}>Silne has&lstrok;o ma minimum 16 znak&oacute;w, jest losowe i unikalne. <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Generator Hase&lstrok;</Link> tworzy takie has&lstrok;a natychmiast. U&zdot;ywaj mened&zdot;era hase&lstrok; (Bitwarden jest darmowy). W&lstrok;&aogon;cz 2FA na ka&zdot;dym koncie &mdash; zw&lstrok;aszcza email, bank i media spo&lstrok;eczno&sacute;ciowe.</p>
        <p style={s.p}>Po wycieku: zmie&nacute; has&lstrok;o natychmiast, w&lstrok;&aogon;cz 2FA, sprawd&zacute; haveibeenpwned.com. Szyfruj wra&zdot;liwe teksty z <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>Szyfrowaniem Tekstu</Link> &mdash; AES-256-GCM w przegl&aogon;darce.</p>
        <Link href="/tools/password-generator" style={s.cta}>Wygeneruj Silne Has&lstrok;o Za Darmo &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
