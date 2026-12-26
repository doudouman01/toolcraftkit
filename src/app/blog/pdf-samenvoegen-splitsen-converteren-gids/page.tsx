import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF-gids: Samenvoegen, Splitsen, Converteren en Comprimeren (Gratis)",
  description: "Beheers PDF-workflows met gratis tools. Voeg samen, splits, comprimeer en converteer PDF’s — alles in je browser.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>&larr; Terug naar Blog</Link>
        <h1 style={s.h1}>PDF-gids: Samenvoegen, Splitsen, Converteren en Comprimeren</h1>
        <p style={s.meta}>December 2026 &middot; 7 min leestijd</p>

        <h2 style={s.h2}>Alles over PDF-workflows</h2>
        <p style={s.p}>PDF&apos;s zijn het universele documentformaat &mdash; contracten, facturen, rapporten en formulieren leven allemaal als PDF. Maar ermee werken kan frustrerend zijn: je kunt ze niet makkelijk bewerken, ze zijn vaak te groot voor e-mail, en pagina&apos;s combineren of extraheren vereist normaal dure software. Deze gids toont hoe je elke veelvoorkomende PDF-taak afhandelt met gratis browsertools.</p>
        <h2 style={s.h2}>De vier kernhandelingen</h2>
        <p style={s.p}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>Samenvoegen</Link>: combineer meerdere PDF&apos;s tot &eacute;&eacute;n document. Sleep bestanden, herordenen via thumbnails, download. <Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>Splitsen</Link>: extraheer individuele pagina&apos;s of bereiken. <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>Comprimeren</Link>: verklein bestandsgrootte met 70-80% &mdash; ideaal voor e-mailbijlagen. <Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>Converteren naar Word</Link>: maak de inhoud bewerkbaar in Microsoft Word.</p>
        <h2 style={s.h2}>Beveiliging en privacy</h2>
        <p style={s.p}>De meeste online PDF-tools uploaden je bestanden naar hun servers. Onze tools verwerken alles lokaal in je browser met JavaScript-bibliotheken zoals pdf-lib. Je documenten verlaten nooit je apparaat &mdash; belangrijk voor gevoelige zakelijke documenten en AVG-compliant. Combineer met <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word naar PDF</Link>, <Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Afbeelding naar PDF</Link> en <Link href="/tools/markdown-to-pdf" style={{ color: "#0D9488" }}>Markdown naar PDF</Link> voor een complete documenttoolkit.</p>
        <Link href="/tools/pdf-merge" style={s.cta}>Voeg je PDF&apos;s Samen Gratis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
