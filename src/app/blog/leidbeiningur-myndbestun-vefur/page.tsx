import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leiðbeiningar um Myndbestun fyrir Vefinn (2026)",
  description: "Lærðu að bestla myndir fyrir hraðari vefsíður. Þjöppun, stærðarbreyting, sniðbreyting með ókeypis verkfærum.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← Til baka á Blogg</Link>
        <h1 style={s.h1}>Heildarleiðbeiningar um Myndbestun fyrir Vefinn (2026)</h1>
        <p style={s.meta}>Desember 2026 · 7 mín lestur</p>

        <p style={s.p}>Myndir eru meira en 50% af heildarþyngd meðalvefsíðu. Óbestuðu myndir eru aðalástæðan fyrir hægum vefsíðum, lægri röðun á Google og glataðri gestum vegna hárrar útskothlutfalls. Lausnin er einföld: þjappaðu, breyttu stærð og umbreyttu myndum áður en þú hleður upp. Þessar leiðbeiningar fara yfir alla ferlið með ókeypis verkfærum — engin þörf á Photoshop.</p>
        <h2 style={s.h2}>Af Hverju Myndbestun Skiptir Máli</h2>
        <p style={s.p}>Google notar Core Web Vitals sem röðunarstuðul og Largest Contentful Paint (LCP) — tíminn sem stærsta sjáanlega einingin (venjulega mynd) þarf til að hlaðast — hefur bein áhrif á leitarstöðu þína. Síða sem hleðst á 2,5 sekúndum eða minna fær &quot;Good&quot; LCP einkunn. Yfir 4 sekúndum ert þú refsað/ur. Myndbestun er fljótlegasta leiðin til að bæta LCP án þess að snerta kóða. Fyrir íslenskar netverslanir og þjónustuvefir skiptir hraði miklu máli.</p>
        <h2 style={s.h2}>Skref 1: Þjappaðu Myndum</h2>
        <p style={s.p}>Þjöppun minnkar skráarstærð án sýnilegra gæðabreytinga. <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link> notar snjallar reikniritraðir til að fjarlægja óþarfa lýsigögn og draga úr litagögnum á meðan myndin lítur eins út. Flestar ljósmyndir þjappast um 60-80% án merkjanlegs gæðataps. Hópvinnsla leyfir þér að þjappa heilum möppum.</p>
        <h2 style={s.h2}>Skref 2: Rétt Stærð</h2>
        <p style={s.p}>Að hlaða upp 4000×3000 díla mynd fyrir 800×600 birtingarsvæði sóar bandbreidd á díla sem notandinn sér aldrei. <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link> skalar myndir á nákvæmar stærðir með viðhaldi á hlutfallsmálum. Fyrir bloggmyndir er 1200px breidd gott hámark. Fyrir smámyndir nær 400×400px yfir flest.</p>
        <h2 style={s.h2}>Skref 3: Rétt Snið</h2>
        <p style={s.p}>JPEG hentar best fyrir ljósmyndir. PNG hentar best fyrir grafík með gegnsæi — merki, tákn og skjámyndir. WebP býður 25-30% minni skrár en JPEG og PNG með sambærilegum gæðum og er stutt af öllum nútímavöfrum. Notaðu <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Image Format Converter</Link> til að skipta milli sniða. Fyrir flestar íslenskar vefsíður árið 2026 er WebP besta sjálfgefna valið.</p>
        <h2 style={s.h2}>Skref 4: Sértilfelli</h2>
        <p style={s.p}>iPhone myndir á HEIC sniði þurfa umbreytingu — <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>HEIC to JPG Converter</Link> annast það í einum smelli. SVG skrár fyrir tákn og merki þurfa umbreytingu í PNG með <Link href="/tools/svg-to-png" style={{ color: "#0D9488" }}>SVG to PNG Converter</Link> með 2x eða 4x skalun fyrir retina skjái. Fyrir myndir með truflandi bakgrunn býr <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Background Remover</Link> til hreinar, gagnsæjar vörumyndir.</p>
        <h2 style={s.h2}>Gátlisti Bestlunar</h2>
        <p style={s.p}>Áður en þú hleður upp mynd: Er hún þjöppuð? Er hún rétt stærð? Er hún á besta sniði (WebP, PNG eða SVG)? Er skráarnafn lýsandi? Er alt texti til staðar? Ef já við öllu er myndin tilbúin.</p>
        <h2 style={s.h2}>Fjöldivinnsla</h2>
        <p style={s.p}>Fyrir stórar vefsíður: safnaðu myndum í eina möppu, þjappaðu í fjölda með <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link>, breyttu stærð í fjölda með <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link>, umbreyttu í WebP þar sem við á, endurnefndu skrár með leitarorðum og hladdu upp. Allt ferlið fyrir 50 myndir tekur innan við 10 mínútur.</p>

        <Link href="/tools/image-compressor" style={s.cta}>Þjappaðu Myndum Ókeypis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
