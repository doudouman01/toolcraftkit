import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 Ókeypis Lögfræðileg Skjalasniðmát fyrir Lítil Fyrirtæki",
  description: "Búðu til nauðsynleg lögfræðiskjöl ókeypis — persónuverndarstefnu, skilmála, NDA og fyrirvara — á mínútum.",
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
        <h1 style={s.h1}>7 Ókeypis Lögfræðileg Skjalasniðmát sem Sérhvert Lítið Fyrirtæki Þarf</h1>
        <p style={s.meta}>Desember 2026 · 7 mín lestur</p>

        <p style={s.p}>Að reka lítið fyrirtæki án viðeigandi lögfræðiskjala er eins og að keyra án trygginga — allt gengur vel þar til það gerir það ekki. Áskorunin er sú að ráða lögfræðing til að semja sérsniðin skjöl kostar hundruð þúsunda króna og flest lítil fyrirtæki sleppa þessu skrefi algjörlega. Ókeypis lögfræðiskjalagervlar brúa bilið: þeir framleiða fagleg, sérsniðanleg sniðmát á mínútum. Á Íslandi, þar sem persónuverndarlög og GDPR leggja auknar skyldur á fyrirtæki, eru þessi skjöl mikilvægari en nokkru sinni.</p>
        <h2 style={s.h2}>1. Persónuverndarstefna</h2>
        <p style={s.p}>Ef vefsíðan þín safnar persónuupplýsingum — tölvupóstföngum, greiðsluupplýsingum, kökum — þarftu löglega persónuverndarstefnu. GDPR leggur sektir á vanefndir. <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Privacy Policy Generator</Link> býr til heildstæða stefnu sem byggir á gagnaaðferðum þínum. Búðu til þína á innan við 2 mínútum og bættu við vefsíðufót.</p>
        <h2 style={s.h2}>2. Skilmálar og Notkun</h2>
        <p style={s.p}>Skilmálar setja reglur milli fyrirtækis og notenda. Þeir skilgreina leyfilega notkun, takmarka ábyrgð, útskýra endurgreiðslustefnu og vernda hugverkarétt. <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>Terms of Service Generator</Link> framleiðir skýrt, læsilegt skjal sem er sérsniðið að tegund fyrirtækis — SaaS, rafræn verslun, ráðgjöf eða sjálfstætt starfandi.</p>
        <h2 style={s.h2}>3. Þagnarskyldusamningur (NDA)</h2>
        <p style={s.p}>Áður en þú deilir viðkvæmum upplýsingum með mögulegum samstarfsaðilum verndar NDA eignarupplýsingar þínar. <Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>NDA Generator</Link> býr til gagnkvæma eða einhliða NDA með sérsniðanlegum skilmálum, tímalengd og lögsögu.</p>
        <h2 style={s.h2}>4. Lagalegur Fyrirvari</h2>
        <p style={s.p}>Fyrirvarar vernda gegn ábyrgð þegar þú veitir upplýsingar eða efni. Bloggerar, ráðgjafar, þjálfarar og markaðsráðgjafar þurfa fyrirvara. <Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Legal Disclaimer Generator</Link> nær yfir almenna, aðild, heilbrigðis- og fjármálafyrirvara.</p>
        <h2 style={s.h2}>5. GDPR Sniðmát</h2>
        <p style={s.p}>Ef þú stundar viðskipti við evrópska viðskiptavini verður þú að geta svarað beiðnum um aðgang, leiðréttingu og eyðingu gagna innan 30 daga. <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>GDPR Request Generator</Link> býr til svarsniðmát sem tryggja samræmi. Á Íslandi, sem hluti af EES, gildir GDPR beint og þessi sniðmát eru nauðsynleg.</p>
        <h2 style={s.h2}>6. Samningssniðmát</h2>
        <p style={s.p}>Hvert viðskiptasamband ætti að byrja á skriflegum samningi. <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Contract Template Generator</Link> býr til frílanssamninga, þjónustusamninga og verkefnatillögur með skýrt skilgreindum umfangi, greiðsluskilmálum, tímamörkum og hugverkaréttarákvæðum.</p>
        <h2 style={s.h2}>7. Gervigreindaryfirlýsing</h2>
        <p style={s.p}>Þegar gervigreindarverkfæri verða staðall skapar gagnsæi um notkun þeirra traust viðskiptavina. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>AI Disclosure Generator</Link> býr til skýrar yfirlýsingar sem útskýra hvernig fyrirtæki þitt notar gervigreind — í efnissköpun, þjónustu við viðskiptavini eða þróun vara. Snemm innleiðing AI gagnsæis staðsetur fyrirtækið sem traustvekjandi.</p>
        <h2 style={s.h2}>Hvenær á að Leita til Raunverulegs Lögfræðings</h2>
        <p style={s.p}>Ókeypis lögfræðiskjalagervlar eru frábær byrjunarstaður en koma ekki í stað lögfræðiráðgjafar í hverri stöðu. Leitaðu til lögfræðings varðandi flókin hugverkaréttarmál, vinnudeilur, verulega ábyrgðaráhættu eða alþjóðlega samninga. Fyrir grunnvarpaskjöl sem sérhvert lítið fyrirtæki þarf ná ókeypis gervlar þér á 90% án kostnaðar.</p>

        <Link href="/tools/privacy-policy-generator" style={s.cta}>Búðu til Persónuverndarstefnu Ókeypis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
