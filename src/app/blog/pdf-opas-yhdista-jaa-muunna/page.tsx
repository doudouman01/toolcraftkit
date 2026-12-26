import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF-opas: Yhdistä, jaa, muunna ja pakkaa PDF-tiedostoja ilmaiseksi",
  description: "Hallitse PDF-työnkulut ilmaisilla työkaluilla. Opi yhdistämään, jakamaan, pakkaamaan ja muuntamaan PDF-tiedostoja selaimessa.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← Takaisin blogiin</Link>
        <h1 style={s.h1}>PDF-opas: Yhdistä, jaa, muunna ja pakkaa</h1>
        <p style={s.meta}>Joulukuu 2026 · 7 min lukuaika</p>

        <h2 style={s.h2}>Miksi PDF-työkalut ovat välttämättömiä</h2>
        <p style={s.p}>PDF-tiedostot ovat universaali asiakirjamuoto — sopimukset, laskut, raportit ja lomakkeet elävät PDF-muodossa. Niiden kanssa työskentely voi kuitenkin olla turhauttavaa: niitä ei voi helposti muokata, ne ovat usein liian suuria sähköpostiin, ja sivujen yhdistäminen tai erottaminen vaatii yleensä kallista ohjelmistoa.</p>
        <p style={s.p}>Tämä opas näyttää, miten hoidat kaikki yleiset PDF-tehtävät ilmaisilla, selainpohjaisilla työkaluilla, jotka pitävät asiakirjasi yksityisinä.</p>

        <h2 style={s.h2}>Yhdistä ja jaa PDF-tiedostoja</h2>
        <p style={s.p}>Yleisin PDF-tehtävä on yhdistäminen. Olipa kyseessä raportin lukujen yhdistäminen, portfolion kokoaminen tai asiakastoimituksen paketointi, <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF-yhdistämistyökalu</Link> hoitaa sen välittömästi. Vedä ja pudota tiedostosi, järjestä ne vetämällä pikkukuvia ja lataa yhdistetty PDF.</p>
        <p style={s.p}>Joskus tarvitset vain muutaman sivun suuresta asiakirjasta. <Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>PDF-jakotyökalu</Link> antaa sinun poimia yksittäisiä sivuja tai sivualueita ja tallentaa ne erillisinä PDF-tiedostoina.</p>

        <h2 style={s.h2}>Pakkaa ja muunna</h2>
        <p style={s.p}>Suuret PDF-tiedostot ylittävät sähköpostin liiterajoitukset ja tuhlaavat tallennustilaa. <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>PDF-pakkaustyökalu</Link> pienentää tiedostokokoja optimoimalla upotettuja kuvia ja virtaviivaistamalla sisäistä rakennetta. 20 MB:n skannattu dokumentti voi kutistua 3 MB:iin ilman näkyvää laadun heikkenemistä.</p>
        <p style={s.p}>Tarvitsetko muokata PDF-tiedostoa? Muunna se ensin Word-muotoon. <Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF-Word-muunnin</Link> säilyttää muotoilun, taulukot ja kuvat tehden sisällöstä muokattavaa. Toiseen suuntaan <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word-PDF-muunnin</Link> luo yleisesti luettavia PDF-tiedostoja Word-dokumenteistasi.</p>

        <h2 style={s.h2}>Luo PDF-tiedostoja kuvista ja tekstistä</h2>
        <p style={s.p}>Tarvitsetko lähettää asiakirjan, joka on kuvamuodossa? <Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Kuva-PDF-muunnin</Link> muuttaa asiakirjavalokuvat, skannatut sivut ja kuvakaappaukset kunnollisiksi PDF-tiedostoiksi. <Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>Teksti-PDF-muunnin</Link> luo siistejä PDF-tiedostoja pelkästä tekstistä.</p>
        <p style={s.p}>Turvallisuus on tärkeää: useimmat online-PDF-työkalut lataavat tiedostosi palvelimilleen käsittelyä varten. Meidän PDF-työkalumme käsittelevät kaiken paikallisesti selaimessasi JavaScript-kirjastojen avulla. Tiedostosi eivät koskaan poistu laitteestasi.</p>

        <Link href="/tools/pdf-merge" style={s.cta}>Yhdistä PDF-tiedostosi ilmaiseksi →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
