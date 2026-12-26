import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "10 instrumente AI gratuite de care are nevoie fiecare freelancer in 2026",
  description: "Descopera 10 instrumente AI gratuite care economisesc ore freelancerilor. Scriere, facturare, editare imagini si multe altele.",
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
        <h1 style={s.h1}>10 instrumente AI gratuite de care are nevoie fiecare freelancer in 2026</h1>
        <p style={s.meta}>Decembrie 2026 · 8 min citire</p>

        <h2 style={s.h2}>De ce freelancerii au nevoie de instrumente AI</h2>
        <p style={s.p}>A fi freelancer in 2026 inseamna sa joci mai multe roluri simultan — scriitor, designer, contabil, marketer si manager de proiect. Instrumentele alimentate de AI se ocupa de partile repetitive ale fiecarui rol, eliberandu-te sa te concentrezi pe munca creativa pentru care clientii tai platesc efectiv.</p>
        <p style={s.p}>In Romania, economia gig creste rapid cu platforme precum Upwork, Freelancer.com si platforme locale. Instrumentele eficiente ofera un avantaj competitiv. Cel mai bine, aceste instrumente nu necesita abonamente lunare — fiecare leu economisit ramane in buzunarul tau.</p>

        <h2 style={s.h2}>1-5. Instrumente esentiale</h2>
        <p style={s.p}><Link href="/tools/ai-content-rewriter" style={{ color: "#0D9488" }}>Rescriitorul de continut AI</Link> ia ciorna ta si sugereaza formulari mai clare. <Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>Generatorul de prompturi AI</Link> te ajuta sa creezi prompturi detaliate.</p>
        <p style={s.p}><Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Generatorul de facturi</Link> creeaza facturi profesionale in cateva secunde. In Romania, facturarea corecta este esentiala pentru conformitatea fiscala cu ANAF.</p>
        <p style={s.p}><Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Compresorul de imagini</Link> reduce dimensiunea fisierelor cu pana la 80%. <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Generatorul de parole</Link> creeaza parole puternice si unice.</p>

        <h2 style={s.h2}>6-10. Instrumente suplimentare</h2>
        <p style={s.p}><Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Generatorul de coduri QR</Link> transforma orice URL intr-un cod scanabil. <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> combina mai multe documente intr-un singur PDF.</p>
        <p style={s.p}><Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Constructorul de CV</Link> creeaza CV-uri ATS-friendly. <Link href="/tools/text-compare" style={{ color: "#0D9488" }}>Compararea textelor</Link> evidentiaza fiecare diferenta intre doua versiuni. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>Generatorul de declaratii AI</Link> creeaza declaratii profesionale de transparenta.</p>

        <h2 style={s.h2}>De ce conteaza instrumentele gratuite</h2>
        <p style={s.p}>Abonamentele se aduna rapid. Un instrument de 50 lei/luna aici, un serviciu de 100 lei/luna acolo — inainte sa-ti dai seama, costurile fixe iti mananca marja. Instrumentele gratuite fara cont te lasa sa lucrezi eficient fara povara lunara. Aceste 10 instrumente acopera sarcinile de baza care consuma timpul freelancerilor.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>Incearca generatorul de facturi gratuit →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
