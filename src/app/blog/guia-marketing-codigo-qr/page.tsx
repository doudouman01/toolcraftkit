import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marketing con c\u00f3digos QR: gu\u00eda estrat\u00e9gica completa (2026)",
  description: "Usa c\u00f3digos QR para tu marketing. Restaurantes, tarjetas de visita, packaging y eventos con generador gratuito.",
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
        <h1 style={s.h1}>Marketing con c\u00f3digos QR: gu\u00eda estrat\u00e9gica completa (2026)</h1>
        <p style={s.meta}>Diciembre 2026 \u00b7 8 min de lectura</p>

        <h2 style={s.h2}>\u00bfPor qu\u00e9 los c\u00f3digos QR funcionan en 2026?</h2>

        <p style={s.p}>Los c\u00f3digos QR pasaron de curiosidad a necesidad durante la pandemia. En 2026 son un elemento est\u00e1ndar del marketing. Cada c\u00e1mara de smartphone los lee nativamente \u2014 sin app. En Espa\u00f1a y Latinoam\u00e9rica, los QR est\u00e1n especialmente adoptados en hosteler\u00eda, eventos y comercio minorista.</p>

        <h2 style={s.h2}>Restaurantes y hosteler\u00eda</h2>

        <p style={s.p}>Los men\u00fas digitales v\u00eda QR reducen costos de impresi\u00f3n, permiten actualizaciones instant\u00e1neas y ofrecen acceso multiling\u00fce para turistas. Coloca un QR en cada mesa enlazando a tu carta, tu sistema de pedidos o tu p\u00e1gina de Google Rese\u00f1as. Crea el tuyo con el <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Generador QR</Link> en 10 segundos.</p>

        <h2 style={s.h2}>Tarjetas de visita y networking</h2>

        <p style={s.p}>Un c\u00f3digo QR en tu tarjeta elimina la entrada manual de contactos. Enl\u00e1zalo a tu vCard para guardar tus datos instant\u00e1neamente. Mejor a\u00fan: enl\u00e1zalo a tu portafolio, LinkedIn o Calendly.</p>

        <h2 style={s.h2}>Packaging y eventos</h2>

        <p style={s.p}>Las marcas e-commerce usan QR en embalajes para valor post-compra: instrucciones, v\u00eddeos tutoriales, registro de garant\u00eda. Para eventos, sirven para check-in, feedback y networking.</p>

        <h2 style={s.h2}>Buenas pr\u00e1cticas de dise\u00f1o</h2>

        <p style={s.p}>El QR debe medir al menos 2\u00d72 cm. A\u00f1ade un llamado a la acci\u00f3n: \u00abEscanea para ver el men\u00fa\u00bb, \u00abEscanea para reservar\u00bb. Prueba cada QR en varios dispositivos antes de imprimir. Enlaza siempre a una p\u00e1gina optimizada para m\u00f3vil. Crea tus QR con el <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>generador</Link> \u2014 descarga en PNG o SVG sin marca de agua.</p>

        <Link href="/tools/qr-code-generator" style={s.cta}>Generar c\u00f3digos QR gratis \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
