import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marketing con codici QR: guida strategica completa (2026)",
  description: "Usa i codici QR per il marketing. Ristoranti, biglietti da visita, packaging ed eventi con generatore gratuito.",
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
        <h1 style={s.h1}>Marketing con codici QR: guida strategica completa (2026)</h1>
        <p style={s.meta}>Dicembre 2026 \u00b7 8 min di lettura</p>

        <h2 style={s.h2}>Perch\u00e9 i codici QR funzionano nel 2026</h2>

        <p style={s.p}>I codici QR sono passati da curiosit\u00e0 a necessit\u00e0 durante la pandemia. Nel 2026 sono un elemento standard del marketing. Ogni fotocamera smartphone li legge nativamente \u2014 nessuna app necessaria. In Italia, i QR sono particolarmente diffusi nella ristorazione, negli eventi e nel commercio al dettaglio.</p>

        <h2 style={s.h2}>Ristoranti e bar</h2>

        <p style={s.p}>I men\u00f9 digitali tramite QR riducono i costi di stampa, permettono aggiornamenti istantanei e offrono accesso multilingue per i turisti. Posiziona un QR su ogni tavolo verso il men\u00f9, il sistema di ordinazione o la pagina Google Recensioni. Crea il tuo con il <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Generatore QR</Link> in 10 secondi.</p>

        <h2 style={s.h2}>Biglietti da visita e networking</h2>

        <p style={s.p}>Un codice QR sul biglietto da visita elimina l&apos;inserimento manuale dei contatti. Collegalo alla tua vCard per il salvataggio istantaneo. Meglio ancora: collegalo al tuo portfolio, al profilo LinkedIn o a una pagina di prenotazione Calendly.</p>

        <h2 style={s.h2}>Packaging e eventi</h2>

        <p style={s.p}>I brand e-commerce usano QR sulle confezioni per valore post-acquisto: istruzioni di montaggio, video tutorial, registrazione garanzia. Per gli eventi, i QR servono per il check-in, feedback e networking.</p>

        <h2 style={s.h2}>Best practice di design</h2>

        <p style={s.p}>Il QR deve misurare almeno 2\u00d72 cm. Aggiungi una call-to-action: \u00abScansiona per il men\u00f9\u00bb, \u00abScansiona per prenotare\u00bb. Testa ogni QR su pi\u00f9 dispositivi prima della stampa. Collega sempre a una pagina ottimizzata per mobile. Crea i tuoi QR con il <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>generatore</Link> \u2014 download in PNG o SVG senza watermark.</p>

        <Link href="/tools/qr-code-generator" style={s.cta}>Genera codici QR gratis \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
