import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guide PDF : fusionner, diviser, convertir et compresser gratuitement",
  description: "Ma\u00eetrisez le travail sur PDF avec des outils gratuits. Fusionnez, divisez, compressez et convertissez vos PDF dans votre navigateur.",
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
        <h1 style={s.h1}>Guide PDF : fusionner, diviser, convertir et compresser gratuitement</h1>
        <p style={s.meta}>D\u00e9cembre 2026 \u00b7 7 min de lecture</p>

        <h2 style={s.h2}>Le PDF, format universel \u2014 et ses frustrations</h2>

        <p style={s.p}>Les PDF sont le format documentaire universel \u2014 contrats, factures, rapports, pr\u00e9sentations et formulaires vivent tous en PDF. Mais travailler avec eux peut \u00eatre frustrant : on ne peut pas les \u00e9diter facilement, ils sont souvent trop lourds pour les emails, et combiner ou extraire des pages n\u00e9cessite g\u00e9n\u00e9ralement un logiciel co\u00fbteux. Ce guide vous montre comment g\u00e9rer chaque t\u00e2che PDF courante avec des outils gratuits et s\u00e9curis\u00e9s.</p>

        <h2 style={s.h2}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>Fusionner</Link> : combiner plusieurs PDF en un seul</h2>

        <p style={s.p}>Que vous assembliez les chapitres d&apos;un rapport, un dossier de candidature ou les livrables d&apos;un projet pour un client, l&apos;outil de fusion g\u00e8re cela instantan\u00e9ment. Glissez-d\u00e9posez vos fichiers, r\u00e9ordonnez-les par glisser, et t\u00e9l\u00e9chargez le PDF combin\u00e9. Tout est trait\u00e9 dans votre navigateur \u2014 vos documents ne quittent jamais votre appareil.</p>

        <h2 style={s.h2}><Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>Diviser</Link> : extraire des pages d&apos;un PDF</h2>

        <p style={s.p}>Parfois vous n&apos;avez besoin que de quelques pages d&apos;un long document \u2014 une section sp\u00e9cifique d&apos;un manuel, certaines pages d&apos;un contrat ou un graphique d&apos;un rapport. L&apos;outil de division vous permet d&apos;extraire des pages individuelles ou des plages de pages et de les sauvegarder comme PDF s\u00e9par\u00e9s.</p>

        <h2 style={s.h2}><Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>Compresser</Link> et <Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>Convertir</Link></h2>

        <p style={s.p}>Les gros PDF d\u00e9passent les limites des pi\u00e8ces jointes email et encombrent les syst\u00e8mes de gestion documentaire. Le compresseur r\u00e9duit la taille en optimisant les images int\u00e9gr\u00e9es. Un scan de 20 Mo peut descendre \u00e0 3 Mo sans perte visible. Pour \u00e9diter un PDF, convertissez-le d&apos;abord en Word. Dans l&apos;autre sens, le convertisseur Word vers PDF cr\u00e9e des documents universellement lisibles.</p>

        <h2 style={s.h2}>Cr\u00e9er des PDF : <Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Image vers PDF</Link> et <Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>Texte vers PDF</Link></h2>

        <p style={s.p}>Besoin d&apos;envoyer un document actuellement en image ? Le convertisseur Image vers PDF transforme photos de documents, pages scann\u00e9es et captures d&apos;\u00e9cran en fichiers PDF propres. Pour les documents texte rapides, le convertisseur Texte vers PDF cr\u00e9e des PDF \u00e0 partir de texte brut avec polices et mise en page personnalisables.</p>

        <h2 style={s.h2}>S\u00e9curit\u00e9 : pourquoi le traitement navigateur compte</h2>

        <p style={s.p}>La plupart des outils PDF en ligne envoient vos fichiers sur leurs serveurs pour traitement. Cela signifie que vos contrats confidentiels et documents financiers transitent par internet et restent sur un serveur tiers. Nos outils PDF traitent tout localement dans votre navigateur avec la biblioth\u00e8que pdf-lib. Vos fichiers ne quittent jamais votre appareil \u2014 essentiel pour les documents sensibles.</p>

        <Link href="/tools/pdf-merge" style={s.cta}>Fusionner vos PDF gratuitement \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
