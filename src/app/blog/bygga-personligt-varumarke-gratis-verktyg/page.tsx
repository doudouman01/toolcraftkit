import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hur du Bygger ett Personligt Varumärke Online med Gratisverktyg (2026)",
  description: "Bygg ditt personliga varumärke med gratisverktyg — logotyper, QR-koder, e-postsignaturer, CV och innehåll.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>&larr; Tillbaka till Bloggen</Link>
        <h1 style={s.h1}>Bygg ditt Personliga Varum&auml;rke med Gratisverktyg (2026)</h1>
        <p style={s.meta}>December 2026 &middot; 7 min l&auml;sning</p>

        <h2 style={s.h2}>Varf&ouml;r personligt varum&auml;rke spelar roll</h2>
        <p style={s.p}>Ditt personliga varum&auml;rke &auml;r vad folk hittar n&auml;r de s&ouml;ker p&aring; ditt namn. 2026 &auml;r det viktigare &auml;n n&aring;gonsin &mdash; rekryterare, kunder och samarbetspartners googlar dig innan de h&ouml;r av sig. P&aring; den svenska arbetsmarknaden, med konkurrens och &ouml;kande distansarbete, &auml;r professionell onlinen&auml;rvaro din konkurrensf&ouml;rdel.</p>
        <h2 style={s.h2}>Verktyg f&ouml;r varum&auml;rkesbyggande</h2>
        <p style={s.p}>B&ouml;rja med en <Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>e-postsignatur</Link>. Skapa en <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>favicon</Link> f&ouml;r din webbplats. Fastst&auml;ll varum&auml;rkesfargf&auml;rger med <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>F&auml;rgpalettgeneratorn</Link>. Optimera profilbilder med <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Bildstorleks&auml;ndraren</Link> och <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Bakgrundsborttagaren</Link>.</p>
        <p style={s.p}>Skapa CV med <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>CV-verktyget</Link>. L&auml;gg till <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR-kod</Link> p&aring; visitkortet. Hitta hashtags med <Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Hashtaggeneratorn</Link>. Skapa digital signatur med <Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>Signaturgeneratorn</Link>. Konsekvens &auml;r strategin &mdash; samma f&auml;rger, foto och ton p&aring; varje plattform.</p>
        <Link href="/tools/email-signature-generator" style={s.cta}>Skapa din E-postsignatur Gratis &rarr;</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
