import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gu\u00eda de seguridad: c\u00f3mo proteger tus cuentas en 2026",
  description: "Crea contrase\u00f1as fuertes y protege tus cuentas. Generador gratuito y mejores pr\u00e1cticas de ciberhigiene.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>\u2190 Volver al Blog</Link>
        <h1 style={s.h1}>Gu\u00eda de seguridad: c\u00f3mo proteger tus cuentas en 2026</h1>
        <p style={s.meta}>Diciembre 2026 \u00b7 7 min de lectura</p>

        <h2 style={s.h2}>\u00bfPor qu\u00e9 fallan la mayor\u00eda de contrase\u00f1as?</h2>

        <p style={s.p}>En 2026, una persona promedio gestiona m\u00e1s de 100 cuentas online. Las contrase\u00f1as m\u00e1s comunes siguen siendo \u00ab123456\u00bb, \u00abpassword\u00bb y \u00abqwerty\u00bb \u2014 descifrables en menos de un segundo. Las filtraciones de datos expusieron m\u00e1s de 6 mil millones de registros el a\u00f1o pasado.</p>

        <h2 style={s.h2}>Qu\u00e9 hace fuerte a una contrase\u00f1a</h2>

        <p style={s.p}>Una contrase\u00f1a robusta tiene tres propiedades: longitud (al menos 16 caracteres), aleatoriedad (sin palabras de diccionario ni patrones) y unicidad (nunca reutilizada). El <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Generador de contrase\u00f1as</Link> crea instant\u00e1neamente contrase\u00f1as que cumplen estos criterios.</p>

        <h2 style={s.h2}>Gestores de contrase\u00f1as y autenticaci\u00f3n en dos pasos</h2>

        <p style={s.p}>Nadie puede memorizar 100 contrase\u00f1as aleatorias de 16 caracteres. Los gestores como Bitwarden (gratuito), 1Password o los integrados en Chrome y Safari almacenan tus contrase\u00f1as cifradas. La 2FA a\u00f1ade una capa extra: tras tu contrase\u00f1a, confirmas tu identidad con un c\u00f3digo de autenticador. Act\u00edvala en todas partes \u2014 especialmente email, banca y redes sociales.</p>

        <h2 style={s.h2}>Qu\u00e9 hacer tras una filtraci\u00f3n</h2>

        <p style={s.p}>Cambia tu contrase\u00f1a inmediatamente con el <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>generador</Link>. Si usabas la misma en otros sitios, c\u00e1mbiala en todos. Revisa haveibeenpwned.com. Protege textos sensibles con el <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>cifrado de texto</Link> AES-256 en tu navegador.</p>

        <h2 style={s.h2}>El futuro: Passkeys</h2>

        <p style={s.p}>Los passkeys son el reemplazo emergente de las contrase\u00f1as \u2014 claves criptogr\u00e1ficas que se autentican con biometr\u00eda. Google, Apple y Microsoft ya los soportan. No pueden ser robados por phishing ni fuerza bruta. Hasta su adopci\u00f3n masiva, contrase\u00f1as fuertes + 2FA siguen siendo el est\u00e1ndar de oro.</p>

        <Link href="/tools/password-generator" style={s.cta}>Generar contrase\u00f1a segura \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
