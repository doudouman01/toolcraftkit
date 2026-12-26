import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Come creare una fattura professionale in 5 minuti (gratis)",
  description: "Guida per creare fatture professionali gratis. Aggiungi il logo, dettaglia i servizi ed esporta in PDF istantaneamente.",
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
        <h1 style={s.h1}>Come creare una fattura professionale in 5 minuti (gratis)</h1>
        <p style={s.meta}>Dicembre 2026 \u00b7 6 min di lettura</p>

        <h2 style={s.h2}>Perch\u00e9 una fattura professionale \u00e8 essenziale</h2>

        <p style={s.p}>Una fattura professionale fa molto pi\u00f9 che richiedere un pagamento \u2014 comunica la seriet\u00e0 della tua attivit\u00e0. I clienti che ricevono fatture ben formattate pagano pi\u00f9 velocemente e si fidano di pi\u00f9. In Italia, la fatturazione elettronica \u00e8 obbligatoria: formato XML tramite SDI, partita IVA, codice fiscale e bollo virtuale quando applicabile.</p>

        <p style={s.p}>Il problema \u00e8 che la maggior parte dei software di fatturazione ha costi mensili per funzionalit\u00e0 che pochi usano. Ecco come creare una fattura professionale in meno di 5 minuti, completamente gratis.</p>

        <h2 style={s.h2}>Elementi obbligatori</h2>

        <p style={s.p}>Ogni fattura deve contenere: ragione sociale e dati di contatto, nome e indirizzo del cliente, numero di fattura progressivo, data di emissione e scadenza, dettaglio delle prestazioni con quantit\u00e0 e prezzi unitari, importo totale con IVA, e modalit\u00e0 di pagamento accettate.</p>

        <h2 style={s.h2}>Passaggi 1-3: Apri, compila, esporta</h2>

        <p style={s.p}>Apri il <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Generatore di fatture gratuito</Link> \u2014 nessun account richiesto. Inserisci i dati della tua azienda e carica il logo. Aggiungi i dati del cliente. Dettaglia ogni servizio su una riga separata. Clicca su Esporta e scarica la fattura come PDF professionale.</p>

        <h2 style={s.h2}>Consigli per incassare pi\u00f9 velocemente</h2>

        <p style={s.p}>Invia le fatture immediatamente dopo la consegna del lavoro. Includi una nota di ringraziamento. Sollecita cortesemente alla scadenza. Per i clienti abituali, stabilisci un calendario di fatturazione fisso.</p>

        <h2 style={s.h2}>Strumenti complementari</h2>

        <p style={s.p}>Abbina le tue fatture al <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>generatore di contratti</Link> per formalizzare gli accordi. Usa <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>Unisci PDF</Link> per combinare fattura e riepilogo progetto. E genera un <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>codice QR</Link> verso la tua pagina di pagamento per incasso mobile istantaneo.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>Crea la tua fattura gratis \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
