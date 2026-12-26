import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marketing cu coduri QR: Ghid complet de strategie 2026",
  description: "Invata cum sa folosesti coduri QR pentru marketing. Restaurante, carti de vizita, ambalaje si evenimente — cu generator gratuit.",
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
        <h1 style={s.h1}>Marketing cu coduri QR: Ghid complet de strategie 2026</h1>
        <p style={s.meta}>Decembrie 2026 · 8 min citire</p>

        <h2 style={s.h2}>De ce codurile QR functioneaza in 2026</h2>
        <p style={s.p}>Codurile QR au trecut de la noutate la necesitate. Fiecare camera de smartphone le citeste nativ — nu este nevoie de aplicatie. In Romania, adoptarea platilor mobile si a portofelelor digitale a facut codurile QR familiare pentru toti consumatorii.</p>
        <p style={s.p}>Puntea instantanee intre fizic si digital face codurile QR puternice pentru afaceri care opereaza in ambele lumi.</p>

        <h2 style={s.h2}>Restaurante, Carti de vizita si Ambalaje</h2>
        <p style={s.p}>Meniurile digitale prin coduri QR reduc costurile de tiparire. Creeaza-ti codul cu <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Generatorul de coduri QR</Link>. Un cod QR pe cartea de vizita elimina introducerea manuala a contactelor.</p>
        <p style={s.p}>Brandurile e-commerce folosesc coduri QR pe ambalaje pentru valoare post-achizitie. Organizatorii de evenimente le folosesc pentru check-in si networking.</p>

        <h2 style={s.h2}>Cele mai bune practici</h2>
        <p style={s.p}>Dimensiune minima 2×2 cm. Adauga un indemn la actiune: &quot;Scaneaza pentru meniu&quot;. Leaga intotdeauna catre o pagina optimizata pentru mobil.</p>
        <p style={s.p}><Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Generatorul de coduri QR</Link> creeaza coduri de inalta rezolutie. Descarca PNG pentru digital sau SVG pentru tipar.</p>

        <Link href="/tools/qr-code-generator" style={s.cta}>Creeaza coduri QR gratuit →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
