import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 mod\u00e8les de documents juridiques gratuits pour les entreprises",
  description: "G\u00e9n\u00e9rez vos documents l\u00e9gaux essentiels : politique de confidentialit\u00e9, CGV, NDA et mentions l\u00e9gales en quelques minutes.",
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
        <h1 style={s.h1}>7 mod\u00e8les de documents juridiques gratuits pour les entreprises</h1>
        <p style={s.meta}>D\u00e9cembre 2026 \u00b7 7 min de lecture</p>

        <h2 style={s.h2}>Pourquoi les documents juridiques sont indispensables</h2>

        <p style={s.p}>G\u00e9rer une entreprise sans documents juridiques, c&apos;est comme conduire sans assurance. Le RGPD en Europe impose des amendes pouvant atteindre 4% du chiffre d&apos;affaires pour non-conformit\u00e9. Les g\u00e9n\u00e9rateurs gratuits de documents juridiques comblent le foss\u00e9 : ils produisent des mod\u00e8les professionnels et personnalisables en quelques minutes.</p>

        <h2 style={s.h2}>1. <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Politique de confidentialit\u00e9</Link></h2>

        <p style={s.p}>Si votre site collecte des donn\u00e9es personnelles \u2014 adresses email, informations de paiement, cookies analytiques \u2014 vous avez l\u00e9galement besoin d&apos;une politique de confidentialit\u00e9. Le RGPD l&apos;exige pour tout site accessible depuis l&apos;UE. L&apos;outil cr\u00e9e une politique compl\u00e8te bas\u00e9e sur vos pratiques de donn\u00e9es.</p>

        <h2 style={s.h2}>2. <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>Conditions G\u00e9n\u00e9rales</Link> et 3. <Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>Accord de confidentialit\u00e9 (NDA)</Link></h2>

        <p style={s.p}>Les CGV \u00e9tablissent les r\u00e8gles entre votre entreprise et vos utilisateurs : utilisation acceptable, limitation de responsabilit\u00e9, politique de remboursement et protection de la propri\u00e9t\u00e9 intellectuelle. L&apos;accord de confidentialit\u00e9 prot\u00e8ge vos informations sensibles avant tout partage avec des partenaires, sous-traitants ou investisseurs potentiels.</p>

        <h2 style={s.h2}>4. <Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Mentions l\u00e9gales</Link> et 5. <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>Demande RGPD</Link></h2>

        <p style={s.p}>Les mentions l\u00e9gales vous prot\u00e8gent de la responsabilit\u00e9 quand vous fournissez des informations sur lesquelles quelqu&apos;un pourrait agir. Si vous faites affaire avec des clients europ\u00e9ens, vous devez pouvoir r\u00e9pondre aux demandes d&apos;acc\u00e8s, de rectification et de suppression de donn\u00e9es dans les 30 jours.</p>

        <h2 style={s.h2}>6. <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Mod\u00e8le de contrat</Link> et 7. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>Divulgation IA</Link></h2>

        <p style={s.p}>Toute relation professionnelle devrait commencer par un accord \u00e9crit d\u00e9finissant clairement le p\u00e9rim\u00e8tre, les conditions de paiement, les d\u00e9lais et les clauses de propri\u00e9t\u00e9 intellectuelle. Et la transparence sur l&apos;utilisation de l&apos;IA dans votre activit\u00e9 est un avantage concurrentiel qui renforce la confiance de vos clients.</p>

        <h2 style={s.h2}>Quand consulter un vrai avocat</h2>

        <p style={s.p}>Les g\u00e9n\u00e9rateurs gratuits sont d&apos;excellents points de d\u00e9part, mais ne remplacent pas un conseil juridique pour les questions complexes de propri\u00e9t\u00e9 intellectuelle, les litiges salariaux, les contrats internationaux ou les situations \u00e0 fort enjeu financier. Pour tout le reste \u2014 les documents fondamentaux que chaque entreprise doit avoir sur son site \u2014 les g\u00e9n\u00e9rateurs gratuits couvrent 90% des besoins.</p>

        <Link href="/tools/privacy-policy-generator" style={s.cta}>G\u00e9n\u00e9rer votre politique de confidentialit\u00e9 \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
