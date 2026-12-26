import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 plantillas de documentos legales gratuitas para empresas",
  description: "Genera documentos legales esenciales: pol\u00edtica de privacidad, t\u00e9rminos de servicio, NDA y avisos legales gratis.",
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
        <h1 style={s.h1}>7 plantillas de documentos legales gratuitas para empresas</h1>
        <p style={s.meta}>Diciembre 2026 \u00b7 7 min de lectura</p>

        <h2 style={s.h2}>\u00bfPor qu\u00e9 los documentos legales son imprescindibles?</h2>

        <p style={s.p}>Gestionar un negocio sin documentos legales es como conducir sin seguro. El RGPD en Europa impone multas de hasta el 4% de la facturaci\u00f3n anual por incumplimiento. En Latinoam\u00e9rica, leyes como la LFPDPPP en M\u00e9xico y la Ley de Protecci\u00f3n de Datos en Argentina exigen pol\u00edticas similares. Los generadores gratuitos crean plantillas profesionales y personalizables en minutos.</p>

        <h2 style={s.h2}>1. <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Pol\u00edtica de privacidad</Link> y 2. <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>T\u00e9rminos de servicio</Link></h2>

        <p style={s.p}>Si tu web recoge datos personales \u2014 emails, datos de pago, cookies \u2014 necesitas legalmente una pol\u00edtica de privacidad. El generador crea una pol\u00edtica completa basada en tus pr\u00e1cticas de datos. Los t\u00e9rminos de servicio definen las reglas entre tu negocio y tus usuarios: uso aceptable, limitaci\u00f3n de responsabilidad y protecci\u00f3n de propiedad intelectual.</p>

        <h2 style={s.h2}>3. <Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>Acuerdo de confidencialidad</Link> y 4. <Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Aviso legal</Link></h2>

        <p style={s.p}>Antes de compartir informaci\u00f3n sensible con socios o contratistas, un NDA protege tus datos propietarios. Los avisos legales te protegen de la responsabilidad cuando proporcionas informaci\u00f3n sobre la que alguien podr\u00eda actuar \u2014 esencial para bloggers, consultores y coaches.</p>

        <h2 style={s.h2}>5. <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>Solicitud RGPD</Link> y 6. <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Plantilla de contrato</Link></h2>

        <p style={s.p}>Si trabajas con clientes europeos, debes responder a solicitudes de acceso y eliminaci\u00f3n de datos en 30 d\u00edas. Cada relaci\u00f3n profesional deber\u00eda comenzar con un acuerdo escrito que defina alcance, condiciones de pago y propiedad intelectual.</p>

        <h2 style={s.h2}>7. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>Divulgaci\u00f3n IA</Link> y cu\u00e1ndo consultar un abogado</h2>

        <p style={s.p}>La transparencia sobre el uso de IA genera confianza. Para cuestiones complejas de propiedad intelectual, litigios laborales o contratos internacionales, consulta un abogado. Para todo lo dem\u00e1s, los generadores gratuitos cubren el 90% de las necesidades.</p>

        <Link href="/tools/privacy-policy-generator" style={s.cta}>Generar pol\u00edtica de privacidad \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
