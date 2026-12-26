import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF Leiðbeiningar: Sameina, Skipta, Umbreyta og Þjappa Ókeypis",
  description: "Lærðu PDF-verkflæði með ókeypis verkfærum. Sameining, skipting, þjöppun og umbreyting — allt í vafranum.",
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
        <h1 style={s.h1}>PDF Leiðbeiningar: Sameina, Skipta, Umbreyta og Þjappa</h1>
        <p style={s.meta}>Desember 2026 · 7 mín lestur</p>

        <p style={s.p}>PDF er alþjóðlegt skjalform — samningar, reikningar, skýrslur, kynningar og eyðublöð lifa sem PDF. En vinna með þau getur verið pirrandi: þau má ekki auðveldlega breyta, þau eru oft of stór til tölvupósts og sameining eða útdráttur síðna krefst venjulega dýrs hugbúnaðar. Þessar leiðbeiningar sýna hvernig á að meðhöndla hvert algengt PDF-verkefni með ókeypis verkfærum í vafranum sem halda skjölum þínum einkalegum.</p>
        <h2 style={s.h2}>Sameining: Sameina Mörg PDF</h2>
        <p style={s.p}>Algengasta PDF-verkefnið er sameining. <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> annast það samstundis. Dragðu og slepptu skrám, endurraðaðu smámyndum og hladdu niður sameinuðu PDF. Öll vinnsla fer fram í vafranum — skjölin þín yfirgefa aldrei tæki þitt.</p>
        <h2 style={s.h2}>Skipting: Dragðu Út Síður</h2>
        <p style={s.p}>Stundum þarftu bara nokkrar síður úr stóru skjali. <Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>PDF Split</Link> leyfir þér að draga út einstakar síður eða síðusvið. Veldu sjónrænt, skiptu og hladdu niður. Engin prentun og skönnun.</p>
        <h2 style={s.h2}>Þjöppun: Minnka Stærð</h2>
        <p style={s.p}>Stór PDF skjöl bregðast á tölvupóstmörkum og hægja á skjalastjórnunarkerfum. <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>PDF Compressor</Link> minnkar stærðir með bestun á innfelldum myndum. Skannað skjal úr 20 MB getur minnkað í 3 MB án sýnilegrar gæðataps.</p>
        <h2 style={s.h2}>Umbreyting: PDF í Word og Word í PDF</h2>
        <p style={s.p}>Þarftu að breyta PDF? Umbreyttu fyrst í Word. <Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF to Word Converter</Link> varðveitir snið, töflur og myndir á meðan efnið verður breytanlegt. Á hinn veginn býr <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word to PDF Converter</Link> til almennt lesanleg PDF úr Word skjölum — nauðsynlegt fyrir lokaafhendingar og opinber skjöl.</p>
        <h2 style={s.h2}>Sköpun: Myndir og Texti í PDF</h2>
        <p style={s.p}><Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Image to PDF Converter</Link> breytir myndum af skjölum og skjámyndum í réttar PDF skrár. Fyrir hraðtextaskjöl býr <Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>Text to PDF Converter</Link> til hrein PDF úr hreinum texta. Og fyrir Markdown notendur umbreytir <Link href="/tools/markdown-to-pdf" style={{ color: "#0D9488" }}>Markdown to PDF Converter</Link> sniðin skjöl.</p>
        <h2 style={s.h2}>Öryggi: Af Hverju Vafraverkfæri Skipta Máli</h2>
        <p style={s.p}>Flest PDF-verkfæri á netinu hlaða skrám þínum á þjóna sína. Þetta þýðir að trúnaðarsamningar þínir og fjárhagsskjöl ferðast um internetið. Okkar PDF-verkfæri vinna allt staðbundið í vafranum þínum með JavaScript-söfnum. Skrárnar þínar yfirgefa aldrei tæki þitt — sérstaklega mikilvægt fyrir persónuvernd samkvæmt GDPR sem gildir á Íslandi sem hluta EES.</p>
        <h2 style={s.h2}>Heildar PDF Verkfærasettið</h2>
        <p style={s.p}>Vistaðu þessi verkfæri í bókamerki og þú þarft aldrei dýran PDF hugbúnað aftur. <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>Sameina PDF</Link> til að sameina skjöl. <Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>Skipta PDF</Link> til að draga út síður. <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>Þjappa PDF</Link> til að minnka stærð. <Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF í Word</Link> til að breyta. <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word í PDF</Link> til að ljúka. Allt ókeypis, allt í vafranum.</p>

        <Link href="/tools/pdf-merge" style={s.cta}>Sameinaðu PDF Ókeypis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
