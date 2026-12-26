import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ghid de securitate a parolelor: Protejeaza-ti conturile in 2026",
  description: "Invata cum sa creezi parole puternice si sa-ti protejezi conturile. Generator de parole gratuit si sfaturi de securitate.",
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
        <h1 style={s.h1}>Ghid de securitate a parolelor: Protejeaza-ti conturile in 2026</h1>
        <p style={s.meta}>Decembrie 2026 · 7 min citire</p>

        <h2 style={s.h2}>De ce esueaza majoritatea parolelor</h2>
        <p style={s.p}>In 2026, persoana medie gestioneaza peste 100 de conturi online. Incalcarile de date au expus peste 6 miliarde de inregistrari anul trecut. Vectorul de atac cel mai comun ramane cel mai simplu: parolele slabe sau reutilizate.</p>
        <p style={s.p}>Parolele cele mai comune sunt inca &quot;123456&quot; si &quot;password&quot;. In Romania, DNSC (Directoratul National de Securitate Cibernetica) avertizeaza regulat despre riscurile reutilizarii parolelor.</p>

        <h2 style={s.h2}>Parole puternice si Manager de parole</h2>
        <p style={s.p}><Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Generatorul de parole</Link> creeaza parole cu trei proprietati: lungime (minimum 16 caractere), aleatoriu si unicitate.</p>
        <p style={s.p}>Nimeni nu poate memora 100 de parole aleatoare unice. Managerii de parole precum Bitwarden (gratuit) le stocheaza intr-un seif criptat. Autentificarea cu doi factori (2FA) adauga un al doilea strat de securitate.</p>

        <h2 style={s.h2}>Dupa o incalcare de date</h2>
        <p style={s.p}>Daca un serviciu pe care il folosesti anunta o incalcare, schimba-ti parola folosind <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Generatorul de parole</Link>. Passkey-urile sunt inlocuitorul emergent al parolelor — chei criptografice care autentifica prin biometrie. Pana atunci, parolele puternice unice plus 2FA raman standardul de aur.</p>

        <Link href="/tools/password-generator" style={s.cta}>Creeaza o parola puternica gratuit →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
