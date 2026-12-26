import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guide complet d&apos;optimisation des images pour le web (2026)",
  description: "Apprenez \u00e0 optimiser vos images pour un site web rapide. Compression, redimensionnement et conversion avec des outils gratuits.",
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
        <h1 style={s.h1}>Guide complet d&apos;optimisation des images pour le web (2026)</h1>
        <p style={s.meta}>D\u00e9cembre 2026 \u00b7 7 min de lecture</p>

        <h2 style={s.h2}>Pourquoi l&apos;optimisation des images est cruciale</h2>

        <p style={s.p}>Les images repr\u00e9sentent plus de 50% du poids total d&apos;une page web moyenne. Des images non optimis\u00e9es sont la premi\u00e8re cause de lenteur des sites, de mauvais classements Google et de taux de rebond \u00e9lev\u00e9s. Google utilise les Core Web Vitals comme facteur de classement, et le Largest Contentful Paint (LCP) \u2014 le temps de chargement du plus grand \u00e9l\u00e9ment visible \u2014 impacte directement votre position dans les r\u00e9sultats de recherche.</p>

        <p style={s.p}>Au-del\u00e0 du SEO, chaque seconde de chargement suppl\u00e9mentaire co\u00fbte de l&apos;argent. Les \u00e9tudes montrent qu&apos;un d\u00e9lai d&apos;une seconde r\u00e9duit les conversions de 7%. Pour un e-commerce r\u00e9alisant 100 000\u20ac par mois, c&apos;est 7 000\u20ac de revenus perdus \u00e0 cause d&apos;images trop lourdes.</p>

        <h2 style={s.h2}>\u00c9tape 1 : Compressez avec le <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Compresseur d&apos;images</Link></h2>

        <p style={s.p}>La compression r\u00e9duit la taille des fichiers sans alt\u00e9rer visuellement la qualit\u00e9. L&apos;outil utilise des algorithmes intelligents pour supprimer les m\u00e9tadonn\u00e9es inutiles et optimiser les donn\u00e9es de couleur. La plupart des photographies peuvent \u00eatre compress\u00e9es de 60 \u00e0 80% sans perte visible. Le traitement par lot permet de compresser des dossiers entiers en une seule op\u00e9ration.</p>

        <h2 style={s.h2}>\u00c9tape 2 : Redimensionnez avec le <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Redimensionneur</Link></h2>

        <p style={s.p}>T\u00e9l\u00e9charger une photo de 4000\u00d73000 pixels pour un espace d&apos;affichage de 800\u00d7600 gaspille de la bande passante sur des pixels que l&apos;utilisateur ne voit jamais. Pour les images de blog, 1200px de large est un maximum raisonnable. Pour les miniatures, 400\u00d7400px couvre la plupart des cas.</p>

        <h2 style={s.h2}>\u00c9tape 3 : Choisissez le bon format avec le <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Convertisseur de format</Link></h2>

        <p style={s.p}>JPEG pour les photos, PNG pour les graphiques avec transparence, WebP pour le meilleur rapport qualit\u00e9/taille. WebP offre 25-30% de r\u00e9duction par rapport au JPEG avec une qualit\u00e9 similaire, support\u00e9 par tous les navigateurs modernes. Pour la plupart du contenu web en 2026, WebP est le format par d\u00e9faut optimal.</p>

        <h2 style={s.h2}>Cas sp\u00e9ciaux : HEIC, SVG et arri\u00e8re-plans</h2>

        <p style={s.p}>Les photos iPhone au format HEIC doivent \u00eatre converties avant utilisation web \u2014 le <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>Convertisseur HEIC vers JPG</Link> s&apos;en charge en un clic. Les fichiers SVG pour ic\u00f4nes et logos peuvent \u00eatre convertis en PNG avec le <Link href="/tools/svg-to-png" style={{ color: "#0D9488" }}>Convertisseur SVG vers PNG</Link> avec une mise \u00e0 l&apos;\u00e9chelle 2x ou 4x pour les \u00e9crans Retina. Pour les images avec des arri\u00e8re-plans g\u00eanants, le <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Suppresseur d&apos;arri\u00e8re-plan</Link> cr\u00e9e des images produit transparentes et professionnelles.</p>

        <h2 style={s.h2}>La checklist d&apos;optimisation</h2>

        <p style={s.p}>Avant de t\u00e9l\u00e9charger une image sur votre site, v\u00e9rifiez : Est-elle compress\u00e9e ? Est-elle redimensionn\u00e9e aux bonnes dimensions ? Est-elle dans le format optimal ? A-t-elle un nom de fichier descriptif ? A-t-elle un texte alternatif pour l&apos;accessibilit\u00e9 et le SEO ? Si vous r\u00e9pondez oui aux cinq questions, l&apos;image est pr\u00eate.</p>

        <Link href="/tools/image-compressor" style={s.cta}>Compresser vos images gratuitement \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
