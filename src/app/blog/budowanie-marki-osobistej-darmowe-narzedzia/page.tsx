import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jak Zbudować Markę Osobistą Online Darmowymi Narzędziami (2026)",
  description: "Zbuduj markę osobistą darmowymi narzędziami — logo, kody QR, podpisy email, CV i treści social media.",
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
        <h1 style={s.h1}>Budowanie Marki Osobistej Darmowymi Narz&eogon;dziami (2026)</h1>
        <p style={s.meta}>Grudzie&nacute; 2026 &middot; 7 min czytania</p>

        <h2 style={s.h2}>Dlaczego marka osobista ma znaczenie</h2>
        <p style={s.p}>Twoja marka osobista to to, co ludzie znajduj&aogon;, gdy szukaj&aogon; Twojego nazwiska. W 2026 roku to wa&zdot;niejsze ni&zdot; kiedykolwiek &mdash; rekruterzy, klienci i wsp&oacute;&lstrok;pracownicy googluj&aogon; Ci&eogon; przed kontaktem. Na polskim rynku pracy, z rosn&aogon;c&aogon; konkurencj&aogon; i popularno&sacute;ci&aogon; pracy zdalnej, profesjonalna obecno&sacute;&cacute; online jest Twoim wyr&oacute;&zdot;nikiem.</p>
        <h2 style={s.h2}>Narz&eogon;dzia do budowy marki</h2>
        <p style={s.p}>Zacznij od <Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>podpisu email</Link> &mdash; ka&zdot;da wiadomo&sacute;&cacute; to szansa brandingowa. Stw&oacute;rz <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>favicon</Link> dla strony. Ustal kolory marki z <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>Generatorem Palety Kolor&oacute;w</Link>. Zoptymalizuj zdj&eogon;cie profilowe z <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Zmieniarki Rozmiaru</Link> i <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Usuwania T&lstrok;a</Link>.</p>
        <p style={s.p}>Stw&oacute;rz CV z <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Kreatorem CV</Link>. Dodaj <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>kod QR</Link> do wizyt&oacute;wki. Znajd&zacute; hashtagi z <Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Generatorem Hashtag&oacute;w</Link>. Stw&oacute;rz podpis cyfrowy z <Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>Generatorem Podpis&oacute;w</Link>. Konsekwencja to strategia &mdash; te same kolory, zdj&eogon;cie i ton na ka&zdot;dej platformie.</p>
        <Link href="/tools/email-signature-generator" style={s.cta}>Stw&oacute;rz Podpis Email Za Darmo &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
