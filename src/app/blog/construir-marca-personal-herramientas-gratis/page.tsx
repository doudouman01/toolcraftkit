import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "C\u00f3mo construir tu marca personal online con herramientas gratuitas (2026)",
  description: "Construye tu marca personal con herramientas gratis: firma de email, favicon, CV y contenidos para redes sociales.",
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
        <h1 style={s.h1}>C\u00f3mo construir tu marca personal online con herramientas gratuitas (2026)</h1>
        <p style={s.meta}>Diciembre 2026 \u00b7 8 min de lectura</p>

        <h2 style={s.h2}>Tu marca personal es lo que Google muestra</h2>

        <p style={s.p}>Tu marca personal es lo que las personas encuentran cuando buscan tu nombre. En 2026, reclutadores, clientes y colaboradores te buscan en Google antes de contactarte. La buena noticia: construir una presencia profesional online no requiere dise\u00f1ador, desarrollador ni presupuesto de marketing.</p>

        <h2 style={s.h2}>1. <Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>Firma de email</Link> y 2. <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>Favicon</Link></h2>

        <p style={s.p}>Cada email que env\u00edas es una oportunidad de branding. Una firma profesional incluye nombre, t\u00edtulo, tel\u00e9fono, web y redes sociales. El generador crea firmas HTML para Gmail, Outlook y Apple Mail en 2 minutos. El favicon \u2014 ese peque\u00f1o icono en las pesta\u00f1as \u2014 es el elemento de branding m\u00e1s subestimado. Sin \u00e9l, tu sitio parece inacabado.</p>

        <h2 style={s.h2}>3. <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>Paleta de colores</Link> y 4. <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Fotos de perfil</Link></h2>

        <p style={s.p}>Establece 2-3 colores de marca con el generador de paleta y \u00fasalos consistentemente. Tu foto de perfil aparece en cada plataforma \u2014 redim\u00e9nsionala para cada red. El <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>eliminador de fondo</Link> da a tu retrato un fondo limpio y transparente.</p>

        <h2 style={s.h2}>5. <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>CV</Link> y 6. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>C\u00f3digo QR</Link></h2>

        <p style={s.p}>El creador de CV genera curr\u00edculums limpios y compatibles con ATS. Un c\u00f3digo QR en tu tarjeta de visita conecta el encuentro f\u00edsico con tu presencia digital \u2014 portafolio, LinkedIn o p\u00e1gina de reservas accesible con un escaneo.</p>

        <h2 style={s.h2}>7. <Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Hashtags</Link> y 8. <Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>Firma digital</Link></h2>

        <p style={s.p}>El generador de hashtags encuentra los hashtags relevantes para tu nicho. Una firma digital profesional refuerza la imagen pulida que est\u00e1s construyendo en todos tus documentos.</p>

        <h2 style={s.h2}>La consistencia es la estrategia</h2>

        <p style={s.p}>El hilo conductor de estos ocho pasos es la consistencia. Mismos colores, misma foto, mismo formato de nombre, mismo tono profesional \u2014 en cada plataforma, cada documento y cada interacci\u00f3n. El personal branding no es ser llamativo sino ser reconocible y fiable. Estas herramientas gratuitas hacen esa consistencia accesible sin gastar un euro en agencias de branding.</p>

        <Link href="/tools/email-signature-generator" style={s.cta}>Crear tu firma de email \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
