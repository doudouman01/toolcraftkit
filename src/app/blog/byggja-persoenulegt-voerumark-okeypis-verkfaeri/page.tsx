import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hvernig á að Byggja Persónulegt Vörumerki á Netinu með Ókeypis Verkfærum (2026)",
  description: "Byggðu persónulegt vörumerki ókeypis — merki, QR kóðar, undirskriftir, ferilskrár og samfélagsmiðlaefni.",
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
        <h1 style={s.h1}>Hvernig á að Byggja Persónulegt Vörumerki á Netinu með Ókeypis Verkfærum (2026)</h1>
        <p style={s.meta}>Desember 2026 · 8 mín lestur</p>

        <p style={s.p}>Persónulegt vörumerki þitt er það sem fólk finnur þegar það leitar að nafninu þínu. Árið 2026 skiptir þetta meira máli en nokkru sinni — ráðningarstjórar, viðskiptavinir og samstarfsaðilar leita allir á Google áður en þau hafa samband. Góðu fréttirnar eru þær að bygging faglegrar netviðveru krefst ekki hönnuðar, forritara eða markaðssetningaráætlunar. Hér er hvernig á að gera það með ókeypis verkfærum. Á Íslandi, þar sem samfélagið er lítið og persónuleg tengsl skipta miklu, getur sterkt stafrænt vörumerki opnað dyr sem hefðbundið tengslanet nær ekki.</p>
        <h2 style={s.h2}>Skref 1: Fagleg Undirskrift í Tölvupósti</h2>
        <p style={s.p}>Sérhver tölvupóstur er tækifæri til vörumerkis. Fagleg undirskrift inniheldur nafn, titil, síma, vefsíðu og samfélagsmiðlatengla. <Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>Email Signature Generator</Link> býr til HTML undirskriftir sem virka í Gmail, Outlook og Apple Mail. Tekur 2 mínútur og uppfærir samstundis hvern póst sem þú sendir.</p>
        <h2 style={s.h2}>Skref 2: Favicon fyrir Vefsíðu</h2>
        <p style={s.p}>Favicon — litla táknið í vafratlipum — er vanmetnaðasta vörumerkiseiningin á vefnum. Án þess lítur vefsíðan ókláruð út. <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>Favicon Generator</Link> býr til allar táknstærðir sem vefsíðan þín þarf úr einni mynd.</p>
        <h2 style={s.h2}>Skref 3: Vörumerki Sjónrænt Efni</h2>
        <p style={s.p}>Samræmd sjónræn auðkenning byggir þekkjanleika. Notaðu <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>Color Palette Generator</Link> til að koma á litum vörumerkis — veldu 2-3 liti og notaðu stöðugt. <Link href="/tools/css-gradient-generator" style={{ color: "#0D9488" }}>CSS Gradient Generator</Link> býr til sérsniðna bakgrunna. Og <Link href="/tools/font-generator" style={{ color: "#0D9488" }}>Font Generator</Link> hjálpar til við að búa til áberandi textastíla.</p>
        <h2 style={s.h2}>Skref 4: Bestu Prófílmyndir</h2>
        <p style={s.p}>Prófílmyndin þín birtist á sérhverjum vettvangi. Notaðu <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link> fyrir sérstakar stærðir (400×400 fyrir LinkedIn, 500×500 fyrir Twitter). <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Background Remover</Link> gefur höfuðmyndinni hreinn, gagnsæjan bakgrunn. Og <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link> tryggir hraðvirkt hleðslu.</p>
        <h2 style={s.h2}>Skref 5: Ferilskrá og Söfn</h2>
        <p style={s.p}><Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Resume Builder</Link> býr til fágaðar, ATS-vænlegar ferilskrár. Flytja út sem PDF. Fyrir skapandi fagfólk, sameinaðu bestu verkin í söfnun með <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> — sameinaðu dæmisögur, skjámyndir verkefna og meðmæli í eitt skjal.</p>
        <h2 style={s.h2}>Skref 6: QR Kóðar á Efnislegu Efni</h2>
        <p style={s.p}>Nafnspjöld, ráðstefnumerki, prentuð söfn — efnislegt efni skiptir enn máli. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR kóði</Link> á nafnspjaldi tengir við söfn, LinkedIn eða bókunarsíðu. Brúar persónulega kynningu og stafræna tengingu. Sérstaklega gagnlegt á atburðum á Íslandi þar sem tengslanet er lítið og persónulegt.</p>
        <h2 style={s.h2}>Skref 7: Efni á Samfélagsmiðlum</h2>
        <p style={s.p}>Stöðug birtingar byggja trúverðugleika. Notaðu <Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Hashtag Generator</Link> fyrir viðeigandi myllumerki. <Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>AI Prompt Generator</Link> hjálpar við hugmyndavinnu. Og <Link href="/tools/meme-generator" style={{ color: "#0D9488" }}>Meme Generator</Link> býr til deilanleg sjónræn efni sem auka þátttöku.</p>
        <h2 style={s.h2}>Samræmi er Stefnan</h2>
        <p style={s.p}>Sömu litir, sama mynd, sama nafnasnið, sami faglegur tónn — á sérhverjum vettvangi, hverju skjali, hverri samskiptum. Persónuleg vörumerkjagerð snýst ekki um glæsileika — heldur um þekkjanleika og áreiðanleika. Þessi ókeypis verkfæri gera samræmið mögulegt án fjárfestingar í hönnuðum eða vörumerkisstofum. Byrjaðu á skrefinu sem hefur mest bein áhrif.</p>

        <Link href="/tools/email-signature-generator" style={s.cta}>Búðu til Undirskrift Ókeypis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
