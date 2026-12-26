import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 modelli di documenti legali gratuiti per le aziende",
  description: "Genera documenti legali essenziali: privacy policy, termini di servizio, NDA e disclaimer gratuitamente in pochi minuti.",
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
        <h1 style={s.h1}>7 modelli di documenti legali gratuiti per le aziende</h1>
        <p style={s.meta}>Dicembre 2026 \u00b7 7 min di lettura</p>

        <h2 style={s.h2}>Perch\u00e9 i documenti legali sono indispensabili</h2>

        <p style={s.p}>Gestire un&apos;azienda senza documenti legali \u00e8 come guidare senza assicurazione. Il GDPR in Europa impone sanzioni fino al 4% del fatturato annuo per non conformit\u00e0. In Italia, il Garante per la Privacy \u00e8 particolarmente attivo nel monitorare la conformit\u00e0 dei siti web. I generatori gratuiti creano modelli professionali e personalizzabili in pochi minuti.</p>

        <h2 style={s.h2}>1. <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Privacy Policy</Link> e 2. <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>Termini di Servizio</Link></h2>

        <p style={s.p}>Se il tuo sito raccoglie dati personali \u2014 indirizzi email, dati di pagamento, cookie \u2014 hai legalmente bisogno di una privacy policy. Il generatore crea una policy completa basata sulle tue pratiche. I termini di servizio definiscono le regole tra la tua azienda e gli utenti: uso accettabile, limitazione di responsabilit\u00e0 e protezione della propriet\u00e0 intellettuale.</p>

        <h2 style={s.h2}>3. <Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>NDA</Link> e 4. <Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Disclaimer legale</Link></h2>

        <p style={s.p}>Prima di condividere informazioni sensibili con potenziali partner o collaboratori, un NDA protegge i tuoi dati proprietari. Per consulenti, coach e blogger, un disclaimer protegge dalla responsabilit\u00e0 per informazioni su cui qualcuno potrebbe agire.</p>

        <h2 style={s.h2}>5. <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>Richiesta GDPR</Link> e 6. <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Modello di contratto</Link></h2>

        <p style={s.p}>Se lavori con clienti europei, devi rispondere a richieste di accesso e cancellazione dati entro 30 giorni. Ogni rapporto professionale dovrebbe iniziare con un accordo scritto che definisca ambito, condizioni di pagamento e propriet\u00e0 intellettuale.</p>

        <h2 style={s.h2}>7. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>Dichiarazione IA</Link> e quando consultare un avvocato</h2>

        <p style={s.p}>La trasparenza sull&apos;uso dell&apos;IA genera fiducia, e con l&apos;EU AI Act diventer\u00e0 sempre pi\u00f9 regolamentata. Per questioni complesse di propriet\u00e0 intellettuale o contratti internazionali, consulta un avvocato. Per tutto il resto, i generatori gratuiti coprono il 90% delle esigenze.</p>

        <Link href="/tools/privacy-policy-generator" style={s.cta}>Genera la tua privacy policy \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
