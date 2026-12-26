import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leitfaden: Bildoptimierung f\u00fcr das Web (2026)",
  description: "Bilder f\u00fcr schnellere Websites optimieren. Komprimieren, skalieren und Formate konvertieren mit kostenlosen Tools.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>\u2190 Zur\u00fcck zum Blog</Link>
        <h1 style={s.h1}>Leitfaden: Bildoptimierung f\u00fcr das Web (2026)</h1>
        <p style={s.meta}>Dezember 2026 \u00b7 7 Min. Lesezeit</p>

        <h2 style={s.h2}>Warum Bildoptimierung entscheidend ist</h2>

        <p style={s.p}>Bilder machen \u00fcber 50% des Gesamtgewichts einer durchschnittlichen Webseite aus. Nicht optimierte Bilder sind die Hauptursache f\u00fcr langsame Websites, schlechtere Google-Rankings und hohe Absprungraten. Google nutzt die Core Web Vitals als Rankingfaktor \u2014 der Largest Contentful Paint (LCP) beeinflusst direkt Ihre Suchposition.</p>

        <p style={s.p}>Jede Sekunde l\u00e4ngere Ladezeit kostet Sie Geld. Studien zeigen, dass eine Sekunde Verz\u00f6gerung die Konversionsrate um 7% senkt. F\u00fcr einen Online-Shop mit 100.000\u20ac Monatsumsatz sind das 7.000\u20ac entgangener Umsatz durch langsame Bilder.</p>

        <h2 style={s.h2}>Schritt 1: Komprimieren mit dem <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Bildkompressor</Link></h2>

        <p style={s.p}>Komprimierung reduziert die Dateigr\u00f6\u00dfe ohne sichtbare Qualit\u00e4tseinbu\u00dfen. Der Kompressor entfernt unn\u00f6tige Metadaten und optimiert Farbdaten. Die meisten Fotos k\u00f6nnen um 60-80% komprimiert werden, ohne dass ein Unterschied erkennbar ist. Stapelverarbeitung erm\u00f6glicht das Komprimieren ganzer Ordner auf einmal.</p>

        <h2 style={s.h2}>Schritt 2: Skalieren mit dem <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Bildskalierung</Link></h2>

        <p style={s.p}>Ein 4000\u00d73000-Pixel-Foto f\u00fcr einen 800\u00d7600-Anzeigebereich hochzuladen verschwendet Bandbreite. F\u00fcr Blog-Bilder sind 1200px Breite ein gutes Maximum. F\u00fcr Thumbnails reichen 400\u00d7400px.</p>

        <h2 style={s.h2}>Schritt 3: Das richtige Format w\u00e4hlen</h2>

        <p style={s.p}>JPEG f\u00fcr Fotos, PNG f\u00fcr Grafiken mit Transparenz, WebP f\u00fcr das beste Gr\u00f6\u00dfen-Qualit\u00e4ts-Verh\u00e4ltnis. WebP bietet 25-30% kleinere Dateien als JPEG bei \u00e4hnlicher Qualit\u00e4t. Nutzen Sie den <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Formatkonverter</Link> zum Wechsel zwischen Formaten. F\u00fcr iPhone-Fotos im HEIC-Format: der <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>HEIC-zu-JPG-Konverter</Link> erledigt dies mit einem Klick.</p>

        <h2 style={s.h2}>Die Optimierungs-Checkliste</h2>

        <p style={s.p}>Vor dem Upload jedes Bildes: Ist es komprimiert? Ist es auf die tats\u00e4chlichen Anzeigema\u00dfe skaliert? Ist es im optimalen Format? Hat es einen beschreibenden Dateinamen? Hat es Alt-Text f\u00fcr Barrierefreiheit und SEO? F\u00fcnfmal Ja \u2014 das Bild ist bereit.</p>

        <Link href="/tools/image-compressor" style={s.cta}>Bilder kostenlos komprimieren \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
