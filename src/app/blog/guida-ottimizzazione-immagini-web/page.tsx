import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guida completa all&apos;ottimizzazione delle immagini per il web (2026)",
  description: "Ottimizza le immagini per siti pi\u00f9 veloci. Comprimi, ridimensiona e converti i formati con strumenti gratuiti.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>\u2190 Torna al Blog</Link>
        <h1 style={s.h1}>Guida completa all&apos;ottimizzazione delle immagini per il web (2026)</h1>
        <p style={s.meta}>Dicembre 2026 \u00b7 7 min di lettura</p>

        <h2 style={s.h2}>Perch\u00e9 l&apos;ottimizzazione delle immagini \u00e8 cruciale</h2>

        <p style={s.p}>Le immagini rappresentano oltre il 50% del peso totale di una pagina web media. Immagini non ottimizzate sono la causa principale di siti lenti, ranking Google peggiori e tassi di rimbalzo elevati. Google usa i Core Web Vitals come fattore di ranking \u2014 il Largest Contentful Paint (LCP) impatta direttamente la tua posizione nei risultati di ricerca.</p>

        <p style={s.p}>Oltre al SEO, ogni secondo di caricamento aggiuntivo costa denaro. Gli studi mostrano che un secondo di ritardo riduce le conversioni del 7%. Per un e-commerce con 100.000\u20ac mensili, sono 7.000\u20ac di ricavi persi per immagini troppo pesanti.</p>

        <h2 style={s.h2}>Passo 1: Comprimi con il <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Compressore immagini</Link></h2>

        <p style={s.p}>La compressione riduce la dimensione dei file senza alterare visivamente la qualit\u00e0. L&apos;algoritmo elimina metadati inutili e ottimizza i dati colore. La maggior parte delle fotografie pu\u00f2 essere compressa del 60-80% senza perdita visibile. L&apos;elaborazione in batch permette di comprimere intere cartelle in un&apos;unica operazione.</p>

        <h2 style={s.h2}>Passo 2: Ridimensiona con il <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Ridimensionatore</Link></h2>

        <p style={s.p}>Caricare una foto da 4000\u00d73000 pixel per uno spazio di 800\u00d7600 spreca banda su pixel che l&apos;utente non vede mai. Per immagini da blog, 1200px di larghezza \u00e8 un massimo ragionevole. Per miniature, 400\u00d7400px copre la maggior parte dei casi.</p>

        <h2 style={s.h2}>Passo 3: Scegli il formato giusto</h2>

        <p style={s.p}>JPEG per le foto, PNG per grafiche con trasparenza, WebP per il miglior rapporto qualit\u00e0/dimensione. WebP offre il 25-30% in meno rispetto al JPEG con qualit\u00e0 simile. Usa il <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Convertitore di formato</Link> per passare da un formato all&apos;altro. Per foto iPhone in HEIC: il <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>convertitore HEIC a JPG</Link> risolve in un clic.</p>

        <h2 style={s.h2}>La checklist di ottimizzazione</h2>

        <p style={s.p}>Prima di caricare qualsiasi immagine: \u00c8 compressa? \u00c8 ridimensionata correttamente? \u00c8 nel formato ottimale? Ha un nome file descrittivo? Ha un testo alternativo per accessibilit\u00e0 e SEO? Cinque s\u00ec \u2014 l&apos;immagine \u00e8 pronta.</p>

        <Link href="/tools/image-compressor" style={s.cta}>Comprimi le tue immagini gratis \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
