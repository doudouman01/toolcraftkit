import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gu\u00eda PDF: fusionar, dividir, convertir y comprimir gratis",
  description: "Domina los PDFs con herramientas gratuitas. Fusiona, divide, comprime y convierte PDF en tu navegador de forma segura.",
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
        <h1 style={s.h1}>Gu\u00eda PDF: fusionar, dividir, convertir y comprimir gratis</h1>
        <p style={s.meta}>Diciembre 2026 \u00b7 7 min de lectura</p>

        <h2 style={s.h2}>El formato universal y sus frustraciones</h2>

        <p style={s.p}>Los PDF son el formato de documento universal \u2014 contratos, facturas, informes y formularios viven como PDF. Pero trabajar con ellos puede ser frustrante: no se pueden editar f\u00e1cilmente, suelen ser demasiado pesados para email, y combinar o extraer p\u00e1ginas normalmente requiere software caro. Esta gu\u00eda muestra c\u00f3mo manejar cada tarea com\u00fan con herramientas gratuitas y seguras.</p>

        <h2 style={s.h2}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>Fusionar</Link>: combinar varios PDF en uno</h2>

        <p style={s.p}>Ya sea que est\u00e9s armando los cap\u00edtulos de un informe, un expediente de solicitud o los entregables de un proyecto, la herramienta lo resuelve al instante. Arrastra y suelta archivos, re\u00f3rdenatos, y descarga el PDF combinado. Todo se procesa en tu navegador \u2014 tus documentos nunca salen de tu dispositivo.</p>

        <h2 style={s.h2}><Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>Dividir</Link> y <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>Comprimir</Link></h2>

        <p style={s.p}>A veces solo necesitas algunas p\u00e1ginas de un documento largo. La herramienta de divisi\u00f3n extrae p\u00e1ginas individuales o rangos. Los PDFs pesados superan los l\u00edmites de adjuntos de email \u2014 el compresor reduce tama\u00f1os optimizando im\u00e1genes incrustadas. Un escaneo de 20 MB puede bajar a 3 MB sin p\u00e9rdida visible.</p>

        <h2 style={s.h2}><Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF a Word</Link> y <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word a PDF</Link></h2>

        <p style={s.p}>\u00bfNecesitas editar un PDF? Conv\u00edertelo primero a Word. El convertidor preserva formato, tablas e im\u00e1genes. En la otra direcci\u00f3n, el convertidor Word a PDF crea documentos universalmente legibles \u2014 esencial para entregas finales y documentos oficiales.</p>

        <h2 style={s.h2}>Seguridad: por qu\u00e9 importa el procesamiento en el navegador</h2>

        <p style={s.p}>La mayor\u00eda de herramientas PDF online suben tus archivos a sus servidores. Eso significa que tus contratos confidenciales y documentos financieros viajan por internet. Nuestras herramientas procesan todo localmente en tu navegador con la biblioteca pdf-lib. Tus archivos nunca salen de tu dispositivo \u2014 fundamental para documentos sensibles y cumplimiento del RGPD.</p>

        <Link href="/tools/pdf-merge" style={s.cta}>Fusionar PDFs gratis \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
