import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marketing par QR Code : guide strat\u00e9gique complet (2026)",
  description: "Utilisez les QR codes pour votre marketing. Restaurants, cartes de visite, packaging et \u00e9v\u00e9nements avec g\u00e9n\u00e9rateur gratuit.",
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
        <h1 style={s.h1}>Marketing par QR Code : guide strat\u00e9gique complet (2026)</h1>
        <p style={s.meta}>D\u00e9cembre 2026 \u00b7 8 min de lecture</p>

        <h2 style={s.h2}>Pourquoi les QR codes fonctionnent en 2026</h2>

        <p style={s.p}>Les QR codes sont pass\u00e9s de curiosit\u00e9 \u00e0 n\u00e9cessit\u00e9 pendant la pand\u00e9mie, et en 2026 ils sont un \u00e9l\u00e9ment standard du marketing. Chaque appareil photo de smartphone les lit nativement \u2014 aucune application n\u00e9cessaire. Ce pont instantan\u00e9 entre physique et digital est unique. En France, les QR codes sont particuli\u00e8rement adopt\u00e9s dans la restauration, l&apos;\u00e9v\u00e9nementiel et l&apos;immobilier.</p>

        <h2 style={s.h2}>Restaurants et caf\u00e9s</h2>

        <p style={s.p}>Les menus digitaux via QR codes r\u00e9duisent les co\u00fbts d&apos;impression, permettent des mises \u00e0 jour instantan\u00e9es et offrent un acc\u00e8s multilingue pour les touristes. Placez un QR code sur chaque table vers votre menu, votre syst\u00e8me de commande ou votre page Google Avis. Apr\u00e8s le repas, un second QR code sur l&apos;addition peut renvoyer vers un programme de fid\u00e9lit\u00e9. Cr\u00e9ez le v\u00f4tre avec le <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>G\u00e9n\u00e9rateur QR Code</Link> en 10 secondes.</p>

        <h2 style={s.h2}>Cartes de visite et r\u00e9seautage</h2>

        <p style={s.p}>Un QR code sur votre carte de visite \u00e9limine la saisie manuelle des contacts. Liez-le \u00e0 votre vCard pour que le scanner enregistre instantan\u00e9ment vos coordonn\u00e9es. Mieux encore : liez-le \u00e0 votre portfolio, votre profil LinkedIn ou une page Calendly. La personne qui scanne passe de la rencontre au rendez-vous en un seul geste.</p>

        <h2 style={s.h2}>Packaging produit et \u00e9v\u00e9nements</h2>

        <p style={s.p}>Les marques e-commerce utilisent les QR codes sur les emballages pour d\u00e9livrer de la valeur post-achat : instructions de montage, vid\u00e9os tutoriels, inscription de garantie ou lien de recommande. Pour les \u00e9v\u00e9nements, les QR codes servent au check-in, aux retours de session, au r\u00e9seautage et aux activations sponsors.</p>

        <h2 style={s.h2}>Bonnes pratiques de design</h2>

        <p style={s.p}>Le QR code doit faire au moins 2\u00d72 cm pour un scan fiable. Ajoutez un appel \u00e0 l&apos;action court : \u00abScannez pour le menu\u00bb, \u00abScannez pour r\u00e9server\u00bb. Testez chaque QR code sur plusieurs appareils avant impression. Utilisez un raccourcisseur d&apos;URL si la destination peut changer. Et renvoyez toujours vers une page optimis\u00e9e mobile. Cr\u00e9ez vos QR codes avec le <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>g\u00e9n\u00e9rateur</Link> \u2014 t\u00e9l\u00e9chargez en PNG ou SVG, sans filigrane.</p>

        <Link href="/tools/qr-code-generator" style={s.cta}>G\u00e9n\u00e9rer vos QR codes gratuitement \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
