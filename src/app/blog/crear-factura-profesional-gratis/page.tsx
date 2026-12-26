import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "C\u00f3mo crear una factura profesional en 5 minutos (gratis)",
  description: "Gu\u00eda para crear facturas profesionales gratis. A\u00f1ade tu logo, desglosa servicios y exporta como PDF al instante.",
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
        <h1 style={s.h1}>C\u00f3mo crear una factura profesional en 5 minutos (gratis)</h1>
        <p style={s.meta}>Diciembre 2026 \u00b7 6 min de lectura</p>

        <h2 style={s.h2}>\u00bfPor qu\u00e9 una buena factura es esencial?</h2>

        <p style={s.p}>Una factura profesional hace mucho m\u00e1s que solicitar un pago \u2014 comunica la seriedad de tu negocio. Los clientes que reciben facturas bien formateadas pagan m\u00e1s r\u00e1pido y conf\u00edan m\u00e1s en ti. En Espa\u00f1a y Latinoam\u00e9rica, la facturaci\u00f3n est\u00e1 regulada: n\u00famero fiscal (NIF/RFC/CUIT), datos del emisor y receptor, y desglose de IVA/IVA cuando aplique.</p>

        <p style={s.p}>El problema es que la mayor\u00eda del software de facturaci\u00f3n cobra tarifas mensuales por funciones que pocos utilizan. As\u00ed es c\u00f3mo crear una factura profesional en menos de 5 minutos, completamente gratis.</p>

        <h2 style={s.h2}>Elementos obligatorios de una factura</h2>

        <p style={s.p}>Toda factura debe incluir: raz\u00f3n social y datos de contacto del emisor, nombre y direcci\u00f3n del cliente, n\u00famero de factura \u00fanico, fecha de emisi\u00f3n y fecha de vencimiento, desglose de servicios con cantidades y precios unitarios, importe total con impuestos, y m\u00e9todos de pago aceptados.</p>

        <h2 style={s.h2}>Pasos 1 a 3: Abre, completa, exporta</h2>

        <p style={s.p}>Abre el <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Generador de facturas gratuito</Link> \u2014 sin cuenta, sin instalaci\u00f3n. Ingresa tus datos de empresa y sube tu logo. A\u00f1ade los datos del cliente. Detalla cada servicio en una l\u00ednea separada. Haz clic en Exportar y descarga tu factura como PDF profesional.</p>

        <h2 style={s.h2}>Consejos para cobrar m\u00e1s r\u00e1pido</h2>

        <p style={s.p}>Env\u00eda facturas inmediatamente despu\u00e9s de entregar el trabajo. Incluye una nota de agradecimiento. Haz seguimiento cortes en la fecha de vencimiento. Para clientes recurrentes, establece un calendario de facturaci\u00f3n fijo.</p>

        <h2 style={s.h2}>Herramientas complementarias</h2>

        <p style={s.p}>Combina tus facturas con el <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>generador de contratos</Link> para formalizar acuerdos. Usa <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>Fusionar PDF</Link> para combinar factura y resumen del proyecto. Y genera un <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>c\u00f3digo QR</Link> hacia tu p\u00e1gina de pago para cobro m\u00f3vil instant\u00e1neo.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>Crear tu factura gratis \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
