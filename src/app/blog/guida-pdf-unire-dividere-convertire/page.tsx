import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guida PDF: unire, dividere, convertire e comprimere gratis",
  description: "Gestisci i PDF con strumenti gratuiti. Unisci, dividi, comprimi e converti PDF nel browser in totale sicurezza.",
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
        <h1 style={s.h1}>Guida PDF: unire, dividere, convertire e comprimere gratis</h1>
        <p style={s.meta}>Dicembre 2026 \u00b7 7 min di lettura</p>

        <h2 style={s.h2}>Il formato universale e le sue frustrazioni</h2>

        <p style={s.p}>I PDF sono il formato documentale universale \u2014 contratti, fatture, report e moduli vivono come PDF. Ma lavorarci pu\u00f2 essere frustrante: non si possono modificare facilmente, sono spesso troppo pesanti per le email, e combinare o estrarre pagine richiede normalmente software costoso. Questa guida mostra come gestire ogni operazione PDF comune con strumenti gratuiti e sicuri.</p>

        <h2 style={s.h2}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>Unire</Link>: combinare pi\u00f9 PDF in uno</h2>

        <p style={s.p}>Che tu stia assemblando i capitoli di un report, un fascicolo di candidatura o i deliverable di un progetto, lo strumento gestisce tutto istantaneamente. Trascina i file, riordinali, e scarica il PDF combinato. Tutto viene elaborato nel browser \u2014 i tuoi documenti non lasciano mai il tuo dispositivo.</p>

        <h2 style={s.h2}><Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>Dividere</Link> e <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>Comprimere</Link></h2>

        <p style={s.p}>A volte serve solo qualche pagina da un lungo documento. Lo strumento di divisione estrae pagine singole o intervalli. I PDF pesanti superano i limiti degli allegati email \u2014 il compressore riduce le dimensioni ottimizzando le immagini incorporate. Una scansione da 20 MB pu\u00f2 scendere a 3 MB senza perdita visibile.</p>

        <h2 style={s.h2}><Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF a Word</Link> e <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word a PDF</Link></h2>

        <p style={s.p}>Devi modificare un PDF? Convertilo prima in Word. Il convertitore preserva formattazione, tabelle e immagini. Nella direzione opposta, il convertitore Word a PDF crea documenti universalmente leggibili \u2014 essenziale per consegne finali e documenti ufficiali.</p>

        <h2 style={s.h2}>Sicurezza: perch\u00e9 l&apos;elaborazione nel browser conta</h2>

        <p style={s.p}>La maggior parte degli strumenti PDF online carica i tuoi file sui loro server. I nostri strumenti PDF elaborano tutto localmente nel browser con la libreria pdf-lib. I tuoi file non lasciano mai il dispositivo \u2014 particolarmente importante per la conformit\u00e0 GDPR e per documenti aziendali riservati.</p>

        <Link href="/tools/pdf-merge" style={s.cta}>Unisci i tuoi PDF gratis \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
