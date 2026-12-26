import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF-Leitfaden: Zusammenf\u00fchren, Teilen, Konvertieren und Komprimieren",
  description: "PDFs meistern mit kostenlosen Tools. Zusammenf\u00fchren, teilen, komprimieren und konvertieren \u2014 alles im Browser.",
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
        <h1 style={s.h1}>PDF-Leitfaden: Zusammenf\u00fchren, Teilen, Konvertieren und Komprimieren</h1>
        <p style={s.meta}>Dezember 2026 \u00b7 7 Min. Lesezeit</p>

        <h2 style={s.h2}>Das universelle Dokumentenformat \u2014 und seine Frustration</h2>

        <p style={s.p}>PDFs sind das universelle Dokumentenformat \u2014 Vertr\u00e4ge, Rechnungen, Berichte, Pr\u00e4sentationen und Formulare existieren als PDF. Aber die Arbeit damit kann frustrierend sein: Man kann sie nicht einfach bearbeiten, sie sind oft zu gro\u00df f\u00fcr E-Mails, und das Kombinieren oder Extrahieren von Seiten erfordert normalerweise teure Software. Dieser Leitfaden zeigt, wie Sie jede g\u00e4ngige PDF-Aufgabe mit kostenlosen, browserbasierten Tools erledigen.</p>

        <h2 style={s.h2}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>Zusammenf\u00fchren</Link>: Mehrere PDFs in einer Datei</h2>

        <p style={s.p}>Ob Sie Kapitel eines Berichts, eine Bewerbungsmappe oder Projektlieferungen f\u00fcr einen Kunden zusammenstellen \u2014 das Tool erledigt es sofort. Dateien per Drag-and-Drop hinzuf\u00fcgen, per Ziehen umsortieren, und das kombinierte PDF herunterladen. Alles wird in Ihrem Browser verarbeitet \u2014 Ihre Dokumente verlassen nie Ihr Ger\u00e4t.</p>

        <h2 style={s.h2}><Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>Teilen</Link> und <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>Komprimieren</Link></h2>

        <p style={s.p}>Manchmal brauchen Sie nur ein paar Seiten aus einem langen Dokument. Das Split-Tool extrahiert einzelne Seiten oder Seitenbereiche. Gro\u00dfe PDFs sprengen E-Mail-Limits \u2014 der Kompressor reduziert Dateigr\u00f6\u00dfen durch Bildoptimierung. Ein 20-MB-Scan kann auf 3 MB schrumpfen ohne sichtbaren Qualit\u00e4tsverlust.</p>

        <h2 style={s.h2}><Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF zu Word</Link> und <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word zu PDF</Link></h2>

        <p style={s.p}>M\u00fcssen Sie ein PDF bearbeiten? Konvertieren Sie es zuerst in Word. Der Konverter beh\u00e4lt Formatierung, Tabellen und Bilder bei. In die andere Richtung erstellt der Word-zu-PDF-Konverter universell lesbare PDFs \u2014 unverzichtbar f\u00fcr Endlieferungen und offizielle Dokumente.</p>

        <h2 style={s.h2}>Sicherheit: Warum browserbasierte Verarbeitung z\u00e4hlt</h2>

        <p style={s.p}>Die meisten Online-PDF-Tools laden Ihre Dateien auf deren Server hoch. Das bedeutet, Ihre vertraulichen Vertr\u00e4ge und Finanzdokumente wandern \u00fcbers Internet und liegen auf fremden Servern. Unsere PDF-Tools verarbeiten alles lokal in Ihrem Browser mit der pdf-lib-Bibliothek. Ihre Dateien verlassen nie Ihr Ger\u00e4t \u2014 besonders wichtig angesichts der DSGVO-Anforderungen in der DACH-Region.</p>

        <Link href="/tools/pdf-merge" style={s.cta}>PDFs kostenlos zusammenf\u00fchren \u2192</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
