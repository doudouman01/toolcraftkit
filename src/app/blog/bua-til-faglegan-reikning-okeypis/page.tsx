import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hvernig á að Búa til Faglegan Reikning á 5 Mínútum (Ókeypis)",
  description: "Skref-fyrir-skref leiðbeiningar um að búa til faglega reikninga ókeypis. Merki, þjónusta, PDF útflutningur.",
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
        <h1 style={s.h1}>Hvernig á að Búa til Faglegan Reikning á 5 Mínútum (Ókeypis)</h1>
        <p style={s.meta}>Desember 2026 · 6 mín lestur</p>

        <p style={s.p}>Faglegur reikningur gerir miklu meira en að biðja um greiðslu — hann miðlar því að þú tekur viðskiptin þín alvarlega. Viðskiptavinir sem fá hreina, vel sniðna reikninga borga hraðar, treysta þér meira og eru líklegri til að ráða þig aftur. Vandamálið er að flest reikningahugbúnaður rukkar mánaðarleg gjöld fyrir eiginleika sem flestir nota aldrei. Hér er hvernig á að búa til faglegan reikning á innan við 5 mínútum, alveg ókeypis.</p>
        <h2 style={s.h2}>Hvað Þarf Sérhver Reikningur</h2>
        <p style={s.p}>Áður en þú byrjar skaltu ganga úr skugga um að reikningurinn innihaldi: nafn fyrirtækis og tengiliðaupplýsingar, nafn og heimilisfang viðskiptavinar, einkvæmt reikningsnúmer, útgáfudag og gjalddaga, sundurliðaða þjónustu eða vörur með magni og verðum, heildarupphæð með sköttum og viðurkennda greiðslumáta. Á Íslandi er rafræn reikningsgerð orðin staðall í viðskiptum.</p>
        <h2 style={s.h2}>Skref 1: Opnaðu Invoice Generator</h2>
        <p style={s.p}>Farðu á <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>ókeypis Invoice Generator</Link> — enginn reikningur krafist, ekkert hugbúnaður til að setja upp. Verkfærið opnast í vafranum og vinnur allt staðbundið á tæki þínu. Fjárhagsupplýsingar þínar snerta aldrei utanaðkomandi þjóna.</p>
        <h2 style={s.h2}>Skref 2: Bættu við Fyrirtækisupplýsingum</h2>
        <p style={s.p}>Sláðu inn nafn fyrirtækis, heimilisfang, tölvupóst og símanúmer. Ef þú ert með merki, hladdu því upp — þetta er stærsti munurinn á áhugamannalegum og faglegum reikningi. Merki staðfestir strax trúverðugleika og vörumerkjaaðgreiningu.</p>
        <h2 style={s.h2}>Skref 3: Sundurliðaðu Þjónustu</h2>
        <p style={s.p}>Skráðu hverja þjónustu sem sérstaka línu með lýsingu, magni og einingaverði. Vertu nákvæm/ur — &quot;Vefsíðuhönnun&quot; er óljósara en &quot;Hönnun forsíðu (desktop + mobile responsive)&quot;. Sérstakar línur draga úr spurningum og sýna gildi sem þú afhentir.</p>
        <h2 style={s.h2}>Skref 4: Settu Greiðsluskilmála</h2>
        <p style={s.p}>Veldu gjalddaga — 15 dagar eða 30 dagar eru algengust hjá sjálfstætt starfandi á Íslandi. Bættu við viðurkenndum greiðslumátum: bankamillifærsla (algengast á Íslandi), greiðslukort eða rafræn greiðsla. Skýrar greiðsluleiðbeiningar draga úr núningi milli þess að fá reikning og borga hann.</p>
        <h2 style={s.h2}>Skref 5: Flytja út sem PDF</h2>
        <p style={s.p}>Smelltu á útflutning og hladdu niður reikningnum sem faglegu PDF. Skráin er tilbúin til tölvupóstsendingar, prentunar eða geymslu í bókhaldinu. Vistaðu afrit — samkvæm reikningsnúmerun auðveldar skattframtalstímabil verulega.</p>
        <h2 style={s.h2}>Ráð fyrir Hraðari Greiðslur</h2>
        <p style={s.p}>Sendu reikninga strax eftir afhendingu vinnu — því lengur sem þú bíður, því lægri forgangsröðun. Sendu með stuttri þakkaráðu. Minntu kurteislega á gjalddaga, ekki eftir hann. Fyrir fasta viðskiptavini skaltu íhuga fast greiðsluáætlun (1. eða 15. hvers mánaðar). Og haltu alltaf samræmdri hönnun reikninga — það byggir traust.</p>
        <h2 style={s.h2}>Önnur Verkfæri sem Bæta við Reikningsgerð</h2>
        <p style={s.p}>Paraðu reikninga við <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Contract Template Generator</Link> til að formfesta samninga áður en vinna hefst. Notaðu <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> til að sameina reikning og verkefnayfirlit. Og búðu til <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR kóða</Link> sem tengir á greiðslusíðu — bættu á prentaða reikninga fyrir greiðslu í snertingu á farsíma.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>Búðu til Reikning Ókeypis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
