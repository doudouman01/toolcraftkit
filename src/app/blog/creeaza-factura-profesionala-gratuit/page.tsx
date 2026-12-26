import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cum sa creezi o factura profesionala in 5 minute (gratuit)",
  description: "Ghid pas cu pas pentru crearea facturilor profesionale gratuit. Fara software — adauga logo si exporta ca PDF instant.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← Inapoi la Blog</Link>
        <h1 style={s.h1}>Cum sa creezi o factura profesionala in 5 minute (gratuit)</h1>
        <p style={s.meta}>Decembrie 2026 · 6 min citire</p>

        <h2 style={s.h2}>De ce conteaza o factura profesionala</h2>
        <p style={s.p}>O factura profesionala face mai mult decat sa solicite plata — comunica faptul ca esti serios in legatura cu afacerea ta. Clientii care primesc facturi curate platesc mai repede si au mai multa incredere.</p>
        <p style={s.p}>In Romania, facturarea corecta este o cerinta legala — informatiile despre TVA, codul fiscal si detaliile companiei trebuie sa fie corecte. Majoritatea software-urilor de facturare percep taxe lunare. Acest ghid iti arata cum sa creezi o factura profesionala in sub 5 minute, complet gratuit.</p>

        <h2 style={s.h2}>Elemente esentiale si pasi</h2>
        <p style={s.p}>Asigura-te ca factura include: numele si datele de contact ale firmei, numele si adresa clientului, numarul facturii, data emiterii si scadenta, lista detaliata a serviciilor, totalul inclusiv TVA, si metodele de plata acceptate.</p>
        <p style={s.p}>Deschide <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Generatorul de facturi gratuit</Link> — nu necesita cont. Introdu detaliile firmei, informatiile clientului si detaliaza serviciile. Exporta ca PDF.</p>

        <h2 style={s.h2}>Sfaturi pentru plati mai rapide</h2>
        <p style={s.p}>Trimite facturile imediat dupa livrarea muncii. Include o nota scurta de multumire. Urmareste politicos la data scadentei. Asociaza facturile cu un <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Generator de sabloane de contract</Link>. Foloseste <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> pentru a combina factura cu un rezumat al proiectului.</p>
        <p style={s.p}>In Romania, accepta plata prin transfer bancar, Revolut sau alte metode populare pentru comoditatea clientilor.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>Creeaza factura gratuita acum →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
