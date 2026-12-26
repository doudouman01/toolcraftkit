import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gu\u00eda completa de optimizaci\u00f3n de im\u00e1genes para la web (2026)",
  description: "Optimiza im\u00e1genes para webs m\u00e1s r\u00e1pidas. Comprimir, redimensionar y convertir formatos con herramientas gratuitas.",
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
        <h1 style={s.h1}>Gu\u00eda completa de optimizaci\u00f3n de im\u00e1genes para la web (2026)</h1>
        <p style={s.meta}>Diciembre 2026 \u00b7 7 min de lectura</p>

        <h2 style={s.h2}>\u00bfPor qu\u00e9 la optimizaci\u00f3n de im\u00e1genes es crucial?</h2>

        <p style={s.p}>Las im\u00e1genes representan m\u00e1s del 50% del peso total de una p\u00e1gina web promedio. Im\u00e1genes sin optimizar son la causa principal de sitios lentos, peores rankings en Google y altas tasas de rebote. Google usa los Core Web Vitals como factor de ranking \u2014 el Largest Contentful Paint (LCP) impacta directamente tu posici\u00f3n en los resultados.</p>

        <p style={s.p}>M\u00e1s all\u00e1 del SEO, cada segundo adicional de carga cuesta dinero. Los estudios muestran que un segundo de retraso reduce las conversiones un 7%. Para un e-commerce con 100.000\u20ac mensuales, eso son 7.000\u20ac de ingresos perdidos por im\u00e1genes pesadas.</p>

        <h2 style={s.h2}>Paso 1: Comprimir con el <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Compresor de im\u00e1genes</Link></h2>

        <p style={s.p}>La compresi\u00f3n reduce el tama\u00f1o de archivo sin alterar visualmente la calidad. El compresor elimina metadatos innecesarios y optimiza datos de color. La mayor\u00eda de fotograf\u00edas pueden comprimirse un 60-80% sin p\u00e9rdida visible. El procesamiento por lotes permite comprimir carpetas completas de una vez.</p>

        <h2 style={s.h2}>Paso 2: Redimensionar con el <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Redimensionador</Link></h2>

        <p style={s.p}>Subir una foto de 4000\u00d73000 p\u00edxeles para un espacio de 800\u00d7600 desperdicia ancho de banda en p\u00edxeles invisibles. Para im\u00e1genes de blog, 1200px de ancho es un m\u00e1ximo razonable. Para miniaturas, 400\u00d7400px cubre la mayor\u00eda de casos.</p>

        <h2 style={s.h2}>Paso 3: Elegir el formato correcto</h2>

        <p style={s.p}>JPEG para fotos, PNG para gr\u00e1ficos con transparencia, WebP para la mejor relaci\u00f3n calidad/tama\u00f1o. WebP ofrece 25-30% menos tama\u00f1o que JPEG con calidad similar. Usa el <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Convertidor de formato</Link> para cambiar entre formatos. Para fotos de iPhone en HEIC: el <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>convertidor HEIC a JPG</Link> lo resuelve en un clic.</p>

        <h2 style={s.h2}>La checklist de optimizaci\u00f3n</h2>

        <p style={s.p}>Antes de subir cualquier imagen: \u00bfEst\u00e1 comprimida? \u00bfEst\u00e1 dimensionada correctamente? \u00bfEst\u00e1 en el formato \u00f3ptimo? \u00bfTiene un nombre descriptivo? \u00bfTiene texto alternativo para accesibilidad y SEO? Cinco s\u00edes \u2014 la imagen est\u00e1 lista.</p>

        <Link href="/tools/image-compressor" style={s.cta}>Comprimir im\u00e1genes gratis \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
