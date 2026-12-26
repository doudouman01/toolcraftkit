import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cum sa-ti construiesti brandul personal online cu instrumente gratuite (2026)",
  description: "Construieste-ti brandul personal cu instrumente gratuite — logo-uri, coduri QR, semnaturi email, CV-uri si continut social.",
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
        <h1 style={s.h1}>Cum sa-ti construiesti brandul personal online cu instrumente gratuite (2026)</h1>
        <p style={s.meta}>Decembrie 2026 · 8 min citire</p>

        <h2 style={s.h2}>De ce conteaza brandul personal</h2>
        <p style={s.p}>Brandul tau personal este ceea ce gasesc oamenii cand iti cauta numele. In 2026, acest lucru conteaza mai mult ca niciodata. In Romania, LinkedIn este platforma principala pentru branding profesional.</p>
        <p style={s.p}>Prezenta online consistenta si profesionala te diferentiaza de competitie — si o poti construi fara designer sau buget de marketing.</p>

        <h2 style={s.h2}>Semnatura email, Favicon si Vizualuri</h2>
        <p style={s.p}><Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>Generatorul de semnaturi email</Link> creeaza semnaturi HTML care functioneaza in Gmail si Outlook. <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>Generatorul de favicon</Link> creeaza toate dimensiunile de pictograme necesare.</p>
        <p style={s.p}><Link href="/tools/color-palette" style={{ color: "#0D9488" }}>Generatorul de paleta de culori</Link> stabileste culorile brandului. <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Redimensionatorul de imagini</Link> creeaza dimensiuni specifice platformei. <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Eliminatorul de fundal</Link> ofera fotografiei tale un fundal curat.</p>

        <h2 style={s.h2}>CV, Coduri QR si Social Media</h2>
        <p style={s.p}><Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Constructorul de CV</Link> creeaza CV-uri profesionale. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Codul QR</Link> pe cartea de vizita conecteaza la portofoliu.</p>
        <p style={s.p}><Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Generatorul de hashtag-uri</Link> gaseste hashtag-uri relevante. <Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>Generatorul de semnaturi</Link> creeaza semnaturi digitale profesionale. Consistenta este strategia — aceleasi culori, aceeasi fotografie, acelasi ton profesional pe fiecare platforma.</p>

        <Link href="/tools/email-signature-generator" style={s.cta}>Creeaza-ti semnatura email gratuit →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
