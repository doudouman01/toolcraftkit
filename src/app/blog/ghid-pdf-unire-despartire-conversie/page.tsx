import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ghid PDF: Cum sa unesti, desparti, convertesti si comprimi PDF-uri gratuit",
  description: "Stapaneste fluxurile de lucru PDF cu instrumente gratuite. Uneste, desparte, comprima si converteste PDF-uri in browser.",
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
        <h1 style={s.h1}>Ghid PDF: Uneste, desparte, converteste si comprima</h1>
        <p style={s.meta}>Decembrie 2026 · 7 min citire</p>

        <h2 style={s.h2}>De ce ai nevoie de instrumente PDF</h2>
        <p style={s.p}>PDF-urile sunt formatul universal de documente. Lucrul cu ele poate fi frustrant — sunt greu de editat, adesea prea mari pentru email si combinarea paginilor necesita software scump.</p>
        <p style={s.p}>Acest ghid iti arata cum sa gestionezi fiecare sarcina PDF obisnuita folosind instrumente gratuite bazate pe browser care iti pastreaza documentele private.</p>

        <h2 style={s.h2}>Uneste si desparte PDF-uri</h2>
        <p style={s.p}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> combina mai multe documente intr-un singur PDF. Totul se proceseaza in browser — documentele nu parasesc dispozitivul.</p>
        <p style={s.p}><Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>PDF Split</Link> iti permite sa extragi pagini individuale. <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>Compresorul PDF</Link> reduce dimensiunea fisierelor.</p>

        <h2 style={s.h2}>Converteste si creeaza PDF-uri</h2>
        <p style={s.p}><Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>Convertorul PDF la Word</Link> pastreaza formatarea. <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Convertorul Word la PDF</Link> creeaza PDF-uri universale.</p>
        <p style={s.p}><Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Convertorul Imagine la PDF</Link> transforma fotografiile de documente in fisiere PDF. <Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>Convertorul Text la PDF</Link> creeaza PDF-uri din text simplu. Securitate: instrumentele noastre proceseaza totul local in browserul tau.</p>

        <Link href="/tools/pdf-merge" style={s.cta}>Uneste PDF-urile tale gratuit →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
