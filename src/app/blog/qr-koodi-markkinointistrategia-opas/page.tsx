import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QR-koodimarkkinointi: Täydellinen strategiaopas vuodelle 2026",
  description: "Opi käyttämään QR-koodeja markkinoinnissa. Ravintolat, käyntikortit, pakkaukset ja tapahtumat — ilmaisella generaattorilla.",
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
        <h1 style={s.h1}>QR-koodimarkkinointi: Täydellinen strategiaopas vuodelle 2026</h1>
        <p style={s.meta}>Joulukuu 2026 · 8 min lukuaika</p>

        <h2 style={s.h2}>Miksi QR-koodit toimivat vuonna 2026</h2>
        <p style={s.p}>QR-koodit muuttuivat uutuudesta välttämättömyydeksi pandemian aikana, ja vuonna 2026 ne ovat vakiintunut osa markkinointityökalupakkia. Jokainen älypuhelimen kamera lukee ne natiivisti — sovellusta ei tarvita. Se välitön skannaa-toimintoon -silta fyysisen ja digitaalisen välillä tekee QR-koodeista ainutlaatuisen tehokkaita yrityksille, jotka toimivat molemmissa maailmoissa.</p>
        <p style={s.p}>Suomessa QR-koodeja käytetään laajasti ravintoloissa, joukkoliikenteessä ja vähittäiskaupassa. MobilePay ja muut mobiilimaksuratkaisut ovat tehneet QR-koodeista tutun konseptin jokaiselle suomalaiselle.</p>

        <h2 style={s.h2}>Ravintolat, käyntikortit ja pakkaukset</h2>
        <p style={s.p}>QR-koodein kautta toimivat digitaaliset ruokalistat vähentävät painokustannuksia ja mahdollistavat välittömät päivitykset. Luo omasi <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR-koodigeneraattorilla</Link> — se kestää 10 sekuntia.</p>
        <p style={s.p}>QR-koodi käyntikortissasi poistaa manuaalisen yhteystietojen syöttämisen. Linkitä se vCard-korttiin, portfolioosi tai ajanvaraussivullesi. Skannaaja siirtyy tapaamisesta seurannan aikatauluttamiseen yhdellä napautuksella.</p>
        <p style={s.p}>Verkkokauppabrändit käyttävät QR-koodeja pakkauksissa tarjotakseen ostonjälkeistä arvoa: kokoamisohjeet, opetusvideot, takuurekisteröinti tai uudelleentilauslinkit.</p>

        <h2 style={s.h2}>Tapahtumat ja kiinteistöt</h2>
        <p style={s.p}>Tapahtumajärjestäjät käyttävät QR-koodeja sisäänkirjautumiseen, palautekyselyihin, verkostoitumiseen ja sponsoriaktivointeihin. Messuosastoille QR-koodi, joka johtaa liidien keräyslomakkeeseen, korvaa käyntikorttien keräämisen — ja data menee suoraan CRM:ään.</p>
        <p style={s.p}>Kiinteistönvälittäjät käyttävät QR-koodeja Myydään-kylteissä, esitteissä ja avoimien ovien materiaaleissa linkittäen virtuaalikierroksiin, pohjapiirustuksiin ja yhteydenottolomakkeisiin. Ohikulkijat skannaavat pysähtymättä ja selaavat kohdetta puhelimellaan.</p>

        <h2 style={s.h2}>Parhaat käytännöt QR-koodien suunnitteluun</h2>
        <p style={s.p}>Koko on tärkeä — QR-koodisi tulisi olla vähintään 2×2 cm luotettavan skannauksen varmistamiseksi. Lisää lyhyt toimintakehotus sen viereen: &quot;Skannaa ruokalista&quot;, &quot;Skannaa varataksesi&quot;. Testaa jokainen QR-koodi useilla laitteilla ennen painamista. Linkitä aina mobiilioptimoituun sivuun — jos laskeutumissivu ei ole mobiiliystävällinen, koko vaivannäkö menee hukkaan.</p>
        <p style={s.p}>Luo korkearesoluutioisia QR-koodeja <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR-koodigeneraattorilla</Link> sekunneissa. Lataa PNG digitaaliseen käyttöön tai SVG painamiseen — SVG skaalautuu mihin tahansa kokoon ilman laadun heikkenemistä.</p>

        <Link href="/tools/qr-code-generator" style={s.cta}>Luo QR-koodeja ilmaiseksi →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
