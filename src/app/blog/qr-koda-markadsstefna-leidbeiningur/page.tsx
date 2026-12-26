import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QR Kóða Markaðssetning: Heildarleiðbeiningar um Stefnu 2026",
  description: "Lærðu að nota QR kóða í markaðssetningu. Veitingastaðir, nafnspjöld, umbúðir og viðburðir — ókeypis.",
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
        <h1 style={s.h1}>QR Kóða Markaðssetning: Heildarleiðbeiningar 2026</h1>
        <p style={s.meta}>Desember 2026 · 8 mín lestur</p>

        <p style={s.p}>QR kóðar fóru frá nýjung í nauðsyn í heimsfaraldrinum og árið 2026 eru þeir staðlað hluti af markaðssetningarverkfærasettinu. Sérhver snjallsímamyndavél les þá innbyggt — engin þörf á appi. Þessi augnablikstengill milli líkamlegs og stafræns heims gerir QR kóða einstaklega öfluga fyrir fyrirtæki. Á Íslandi hafa QR kóðar orðið algengt greiðsluform og markaðssetningarverkfæri, frá kaffihúsum í Reykjavík til verslunarmiðstöðva á landsbyggðinni.</p>
        <h2 style={s.h2}>Veitingastaðir og Kaffihús</h2>
        <p style={s.p}>Stafræn matseðlar í gegnum QR kóða draga úr prentkostnaði, leyfa tafarlausar uppfærslur og veita aðgang á mörgum tungumálum fyrir ferðamenn. Settu QR kóða á hvert borð sem tengir við matseðilinn eða Google umsagnarsíðu. Búðu til þá með <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Code Generator</Link> á 10 sekúndum. Á Íslandi, þar sem ferðamannastraumur vex, er þetta sérstaklega gagnlegt fyrir veitingastaði sem þjóna alþjóðlegum gestum.</p>
        <h2 style={s.h2}>Nafnspjöld og Tengslanet</h2>
        <p style={s.p}>QR kóði á nafnspjaldi útilokar handvirka tengiliðafærslu. Tengdu við vCard svo skannarinn vistar sjálfkrafa nafn, síma, tölvupóst og vefsíðu. Enn betra: tengdu við portfolio, LinkedIn eða Calendly bókunarsíðu. Sá sem skannar fer frá kynningu í tímasetningu eftirfylgni í einum smelli.</p>
        <h2 style={s.h2}>Umbúðir Vöru</h2>
        <p style={s.p}>Rafræn verslunarvörumerki nota QR kóða á umbúðum fyrir eftir-kaup gildi: samsetningarleiðbeiningar, kennsluefni, ábyrgðarskráningu, endurpöntunartengla eða endurvinnsluupplýsingar. Sérhver skönnun er snertipunktur sem dýpkar samband viðskiptavinar. Fyrir íslensk fyrirtæki sem selja á netinu er þetta einföld leið til að bæta stafrænu gildi við líkamlega vöru.</p>
        <h2 style={s.h2}>Viðburðir og Ráðstefnur</h2>
        <p style={s.p}>Viðburðaskipuleggjendur nota QR kóða fyrir innritun (skanna miða, sleppa biðröð), endurgjöf (skanna í lok erindis), tengslanet (skanna merki ræðumanns) og kostunaraðila. Fyrir sýningarsal er QR kóði sem tengir á sniðmat leiðaöflunar betri en skál með nafnspjöldum — og gögnin fara beint í CRM.</p>
        <h2 style={s.h2}>Fasteignir</h2>
        <p style={s.p}>QR kóðar á Til sölu skiltum, bæklingum og opnu húsi-efni tengja við sýndarferðir, gólfmyndir, verð og tengiliðaeyðublöð. Vegfarendur skanna án þess að staldra við, skoða skráninguna í símanum og panta skoðun — allt af gangstétt. Á litlum íslenskum fasteignamarkaði getur hvert skönn verið verðmætur viðskiptavinur.</p>
        <h2 style={s.h2}>Bestu Aðferðir við Hönnun QR Kóða</h2>
        <p style={s.p}>Stærð skiptir máli — a.m.k. 2×2 cm fyrir áreiðanlega skönnun. Bættu við stuttri áskorun: &quot;Skannaðu fyrir matseðil&quot;, &quot;Skannaðu til að bóka&quot;. Prófaðu hvern QR kóða á mörgum tækjum áður en þú prentar. Notaðu URL-styttingu ef áfangastaður gæti breyst. Og tengdu alltaf við farsímavæna síðu.</p>
        <h2 style={s.h2}>Búðu til QR Kóða Ókeypis</h2>
        <p style={s.p}><Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Code Generator</Link> býr til háupplausnir QR kóða á sekúndum. Hladdu niður sem PNG eða SVG. Engin reikningsskráning, engin vatnamerki. Paraðu við <Link href="/tools/barcode-generator" style={{ color: "#0D9488" }}>Barcode Generator</Link> fyrir vörubirgðir.</p>

        <Link href="/tools/qr-code-generator" style={s.cta}>Búðu til QR Kóða Ókeypis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
