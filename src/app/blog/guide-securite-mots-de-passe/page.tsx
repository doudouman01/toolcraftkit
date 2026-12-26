import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guide s\u00e9curit\u00e9 : comment prot\u00e9ger vos comptes en 2026",
  description: "Cr\u00e9ez des mots de passe solides et prot\u00e9gez vos comptes. G\u00e9n\u00e9rateur gratuit et bonnes pratiques de cyberhygi\u00e8ne.",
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
        <h1 style={s.h1}>Guide s\u00e9curit\u00e9 : comment prot\u00e9ger vos comptes en 2026</h1>
        <p style={s.meta}>D\u00e9cembre 2026 \u00b7 7 min de lecture</p>

        <h2 style={s.h2}>Pourquoi la plupart des mots de passe sont vuln\u00e9rables</h2>

        <p style={s.p}>En 2026, une personne g\u00e8re en moyenne plus de 100 comptes en ligne. Les mots de passe les plus courants restent \u00ab123456\u00bb, \u00abpassword\u00bb et \u00abqwerty\u00bb \u2014 crackables en moins d&apos;une seconde. M\u00eame les mots de passe apparemment astucieux comme \u00abP@ssw0rd!\u00bb tombent en quelques minutes face aux attaques par dictionnaire. Les fuites de donn\u00e9es ont expos\u00e9 plus de 6 milliards d&apos;enregistrements l&apos;ann\u00e9e derni\u00e8re.</p>

        <h2 style={s.h2}>Ce qui rend un mot de passe solide</h2>

        <p style={s.p}>Un mot de passe robuste a trois propri\u00e9t\u00e9s : longueur (au moins 16 caract\u00e8res), al\u00e9atoire (aucun mot du dictionnaire, nom ou motif), et unicit\u00e9 (jamais r\u00e9utilis\u00e9). Un mot de passe al\u00e9atoire de 16 caract\u00e8res avec majuscules, minuscules, chiffres et symboles offre environ 10^30 combinaisons possibles. Le <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>G\u00e9n\u00e9rateur de mots de passe</Link> cr\u00e9e instantan\u00e9ment des mots de passe r\u00e9pondant \u00e0 ces crit\u00e8res.</p>

        <h2 style={s.h2}>La solution du gestionnaire de mots de passe</h2>

        <p style={s.p}>Personne ne peut m\u00e9moriser 100 mots de passe al\u00e9atoires de 16 caract\u00e8res. C&apos;est pourquoi les gestionnaires de mots de passe existent. Des outils comme Bitwarden (gratuit), 1Password ou les gestionnaires int\u00e9gr\u00e9s de Chrome, Safari et Firefox stockent vos mots de passe dans un coffre-fort chiffr\u00e9 et les remplissent automatiquement. Vous ne m\u00e9morisez qu&apos;un seul mot de passe ma\u00eetre.</p>

        <h2 style={s.h2}>L&apos;authentification \u00e0 deux facteurs (2FA)</h2>

        <p style={s.p}>M\u00eame le mot de passe le plus solide peut \u00eatre compromis si le service est pirat\u00e9. La 2FA ajoute une couche suppl\u00e9mentaire : apr\u00e8s votre mot de passe, confirmez votre identit\u00e9 avec un code d&apos;application d&apos;authentification, une cl\u00e9 physique ou un SMS. Activez la 2FA sur tous vos comptes \u2014 surtout email, banque et r\u00e9seaux sociaux.</p>

        <h2 style={s.h2}>Que faire apr\u00e8s une fuite de donn\u00e9es</h2>

        <p style={s.p}>Changez imm\u00e9diatement votre mot de passe sur le service concern\u00e9 avec le <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>g\u00e9n\u00e9rateur</Link>. Si vous utilisiez le m\u00eame mot de passe ailleurs, changez-le partout. Activez la 2FA. V\u00e9rifiez haveibeenpwned.com. Et prot\u00e9gez vos textes sensibles avec le <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>chiffrement de texte</Link> AES-256 directement dans votre navigateur.</p>

        <Link href="/tools/password-generator" style={s.cta}>G\u00e9n\u00e9rer un mot de passe solide \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
