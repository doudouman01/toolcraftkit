import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Construire sa marque personnelle en ligne avec des outils gratuits (2026)",
  description: "Cr\u00e9ez votre marque personnelle avec des outils gratuits : signatures email, favicons, CV et contenus r\u00e9seaux sociaux.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>\u2190 Retour au Blog</Link>
        <h1 style={s.h1}>Construire sa marque personnelle en ligne avec des outils gratuits (2026)</h1>
        <p style={s.meta}>D\u00e9cembre 2026 \u00b7 8 min de lecture</p>

        <h2 style={s.h2}>Votre marque personnelle, c&apos;est ce que Google affiche</h2>

        <p style={s.p}>Votre marque personnelle est ce que les gens trouvent quand ils cherchent votre nom. En 2026, recruteurs, clients et collaborateurs vous googlent syst\u00e9matiquement. La bonne nouvelle : construire une pr\u00e9sence professionnelle en ligne ne n\u00e9cessite ni designer, ni d\u00e9veloppeur, ni budget marketing.</p>

        <h2 style={s.h2}>1. <Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>Signature email professionnelle</Link></h2>

        <p style={s.p}>Chaque email que vous envoyez est une opportunit\u00e9 de branding. Une signature professionnelle comprend votre nom, titre, t\u00e9l\u00e9phone, site web et liens sociaux \u2014 format\u00e9s de mani\u00e8re coh\u00e9rente \u00e0 chaque envoi. L&apos;outil cr\u00e9e des signatures HTML compatibles avec Gmail, Outlook et Apple Mail en 2 minutes.</p>

        <h2 style={s.h2}>2. <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>Favicon</Link> et 3. <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>Palette de couleurs</Link></h2>

        <p style={s.p}>Le favicon \u2014 cette petite ic\u00f4ne dans les onglets \u2014 est l&apos;\u00e9l\u00e9ment de branding le plus sous-estim\u00e9. Sans lui, votre site a l&apos;air inachev\u00e9. Utilisez le g\u00e9n\u00e9rateur de palette pour \u00e9tablir 2-3 couleurs de marque et utilisez-les syst\u00e9matiquement sur votre site, r\u00e9seaux sociaux et documents.</p>

        <h2 style={s.h2}>4. <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Photos de profil</Link> et 5. <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>CV</Link></h2>

        <p style={s.p}>Votre photo de profil appara\u00eet sur toutes les plateformes. Redimensionnez-la aux tailles sp\u00e9cifiques de chaque r\u00e9seau. Le <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>suppresseur d&apos;arri\u00e8re-plan</Link> donne \u00e0 votre portrait un fond propre et transparent. Et votre CV reste indispensable m\u00eame en freelance \u2014 cr\u00e9ez-en un professionnel et ATS-compatible.</p>

        <h2 style={s.h2}>6. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Code</Link>, 7. <Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Hashtags</Link> et 8. <Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>Signature</Link></h2>

        <p style={s.p}>Un QR code sur votre carte de visite cr\u00e9e le lien entre la rencontre physique et votre pr\u00e9sence digitale. Le g\u00e9n\u00e9rateur de hashtags trouve les hashtags pertinents pour votre niche. Et une signature digitale professionnelle renforce l&apos;image polie que vous construisez sur tous vos documents.</p>

        <h2 style={s.h2}>La coh\u00e9rence est la strat\u00e9gie</h2>

        <p style={s.p}>Le fil conducteur de ces huit \u00e9tapes est la coh\u00e9rence. M\u00eames couleurs, m\u00eame photo, m\u00eame format de nom, m\u00eame ton professionnel \u2014 sur chaque plateforme, chaque document et chaque interaction. Le personal branding ne consiste pas \u00e0 \u00eatre tape-\u00e0-l&apos;\u0153il mais \u00e0 \u00eatre reconnaissable et fiable. Ces outils gratuits rendent cette coh\u00e9rence accessible sans d\u00e9penser un euro en agences de branding.</p>

        <Link href="/tools/email-signature-generator" style={s.cta}>Cr\u00e9er votre signature email \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
