import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Comment cr\u00e9er une facture professionnelle en 5 minutes (gratuit)",
  description: "Guide pour cr\u00e9er des factures professionnelles gratuitement. Ajoutez votre logo, d\u00e9taillez vos services et exportez en PDF.",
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
        <h1 style={s.h1}>Comment cr\u00e9er une facture professionnelle en 5 minutes (gratuit)</h1>
        <p style={s.meta}>D\u00e9cembre 2026 \u00b7 6 min de lecture</p>

        <h2 style={s.h2}>Pourquoi une bonne facture est essentielle</h2>

        <p style={s.p}>Une facture professionnelle fait bien plus que demander un paiement \u2014 elle communique le s\u00e9rieux de votre activit\u00e9. Les clients qui re\u00e7oivent des factures bien format\u00e9es paient plus vite et vous font davantage confiance. En France, la facturation est encadr\u00e9e par la loi : num\u00e9ro SIRET, mentions l\u00e9gales, TVA quand applicable. Ne pas respecter ces r\u00e8gles expose \u00e0 des amendes.</p>

        <p style={s.p}>Le probl\u00e8me est que la plupart des logiciels de facturation facturent des frais mensuels pour des fonctionnalit\u00e9s que peu de gens utilisent. Voici comment cr\u00e9er une facture professionnelle en moins de 5 minutes, enti\u00e8rement gratuitement.</p>

        <h2 style={s.h2}>Les \u00e9l\u00e9ments indispensables d&apos;une facture</h2>

        <p style={s.p}>Avant de commencer, v\u00e9rifiez que votre facture contient : votre raison sociale et coordonn\u00e9es, le nom et l&apos;adresse du client, un num\u00e9ro de facture unique, la date d&apos;\u00e9mission et la date d&apos;\u00e9ch\u00e9ance, le d\u00e9tail des prestations avec quantit\u00e9s et tarifs, le montant total TTC, et vos modes de paiement accept\u00e9s. En France, ajoutez votre num\u00e9ro SIRET et la mention de TVA non applicable si vous \u00eates en micro-entreprise.</p>

        <h2 style={s.h2}>\u00c9tape 1 : Ouvrez le <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>G\u00e9n\u00e9rateur de factures</Link></h2>

        <p style={s.p}>Aucun compte requis, aucun logiciel \u00e0 installer. L&apos;outil s&apos;ouvre dans votre navigateur et traite tout localement sur votre appareil. Vos donn\u00e9es financi\u00e8res ne transitent jamais par des serveurs externes.</p>

        <h2 style={s.h2}>\u00c9tapes 2 \u00e0 5 : Remplissez, d\u00e9taillez, exportez</h2>

        <p style={s.p}>Entrez vos informations d&apos;entreprise et t\u00e9l\u00e9chargez votre logo \u2014 c&apos;est la diff\u00e9rence majeure entre une facture amateur et une facture professionnelle. Ajoutez les coordonn\u00e9es de votre client. D\u00e9taillez chaque prestation sur une ligne s\u00e9par\u00e9e avec description, quantit\u00e9 et prix unitaire. Soyez pr\u00e9cis : \u00abDesign web\u00bb est moins clair que \u00abDesign page d&apos;accueil (desktop + responsive mobile)\u00bb.</p>

        <p style={s.p}>D\u00e9finissez vos conditions de paiement \u2014 30 jours est la norme en France. Ajoutez vos modes de paiement pr\u00e9f\u00e9r\u00e9s : virement bancaire, PayPal ou Stripe. Cliquez sur Exporter et t\u00e9l\u00e9chargez votre facture en PDF, pr\u00eate \u00e0 envoyer.</p>

        <h2 style={s.h2}>Astuces pour \u00eatre pay\u00e9 plus vite</h2>

        <p style={s.p}>Envoyez vos factures imm\u00e9diatement apr\u00e8s la livraison \u2014 plus vous attendez, plus la priorit\u00e9 baisse. Incluez un mot de remerciement avec la facture. Relancez poliment \u00e0 la date d&apos;\u00e9ch\u00e9ance, pas apr\u00e8s. Pour les clients r\u00e9guliers, \u00e9tablissez un calendrier de facturation fixe (le 1er ou le 15 de chaque mois).</p>

        <h2 style={s.h2}>Outils compl\u00e9mentaires</h2>

        <p style={s.p}>Associez vos factures \u00e0 un <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>g\u00e9n\u00e9rateur de contrats</Link> pour formaliser les accords avant le d\u00e9but du travail. Utilisez <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>Fusion PDF</Link> pour combiner facture et r\u00e9capitulatif de projet. Et g\u00e9n\u00e9rez un <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR code</Link> vers votre page de paiement \u2014 ajoutez-le \u00e0 vos factures imprim\u00e9es pour un paiement mobile instantan\u00e9.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>Cr\u00e9er votre facture gratuite \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
