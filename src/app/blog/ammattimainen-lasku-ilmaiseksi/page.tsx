import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ammattimaisen laskun luominen 5 minuutissa (ilmaiseksi)",
  description: "Vaihe vaiheelta -opas ammattimaisten laskujen luomiseen ilmaiseksi. Ei ohjelmistoa tarvita — lisää logo ja vie PDF.",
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
        <h1 style={s.h1}>Ammattimaisen laskun luominen 5 minuutissa (ilmaiseksi)</h1>
        <p style={s.meta}>Joulukuu 2026 · 6 min lukuaika</p>

        <h2 style={s.h2}>Miksi ammattimainen lasku on tärkeä</h2>
        <p style={s.p}>Ammattimainen lasku tekee muutakin kuin pyytää maksua — se viestii, että otat liiketoimintasi vakavasti. Asiakkaat, jotka saavat siistejä, hyvin muotoiltuja laskuja, maksavat nopeammin, luottavat sinuun enemmän ja palkkaavat sinut todennäköisemmin uudelleen. Suomessa kirjanpitolainsäädäntö edellyttää selkeitä laskumerkintöjä, joten ammattimainen lasku on myös lakisääteinen vaatimus.</p>
        <p style={s.p}>Ongelmana on, että useimmat laskutusohjelmistot veloittavat kuukausimaksuja ominaisuuksista, joita useimmat ihmiset eivät koskaan käytä. Tässä oppaassa näytämme, miten luot ammattimaisen laskun alle 5 minuutissa, täysin ilmaiseksi.</p>

        <h2 style={s.h2}>Mitä jokainen lasku tarvitsee</h2>
        <p style={s.p}>Ennen kuin aloitat rakentamisen, varmista että laskusi sisältää nämä olennaiset elementit: yrityksesi nimi ja yhteystiedot, asiakkaan nimi ja osoite, yksilöllinen laskunumero, laskun päivämäärä ja eräpäivä, eritelty luettelo palveluista tai tuotteista määrineen ja hintoineen, verot ja kokonaissumma sekä hyväksytyt maksutavat. Suomessa ALV-tiedot ovat pakollisia — muista merkitä verokanta selkeästi.</p>

        <h2 style={s.h2}>Vaiheet 1-3: Avaa työkalu ja lisää tiedot</h2>
        <p style={s.p}>Avaa <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>ilmainen laskugeneraattori</Link> — tiliä ei tarvita, ei ohjelmistoa asennettavaksi. Työkalu avautuu selaimessasi ja käsittelee kaiken paikallisesti laitteessasi. Taloustietosi eivät koskaan kosketa ulkoisia palvelimia.</p>
        <p style={s.p}>Syötä yrityksesi nimi, osoite, sähköposti ja puhelinnumero. Jos sinulla on logo, lataa se — tämä on suurin yksittäinen ero amatööri- ja ammattimaisen laskun välillä. Logo luo välittömästi uskottavuutta ja bränditunnistusta.</p>
        <p style={s.p}>Syötä asiakkaasi yrityksen nimi ja laskutusosoite. Oikeiden tietojen saaminen on tärkeää — jos asiakkaasi tarvitsee käsitellä laskun kirjanpito-osastonsa kautta, virheelliset tiedot aiheuttavat viivästyksiä.</p>

        <h2 style={s.h2}>Vaiheet 4-6: Erittele palvelut ja vie PDF</h2>
        <p style={s.p}>Luettele jokainen palvelu tai tuote erillisenä rivinä kuvauksen, määrän ja yksikköhinnan kanssa. Ole tarkka — &quot;Verkkosivuston suunnittelu&quot; on vähemmän selkeää kuin &quot;Etusivun suunnittelu (desktop + mobiiliresponsiivinen)&quot;. Tarkat rivierät vähentävät edestakaisin kyselyitä ja osoittavat toimittamasi arvon.</p>
        <p style={s.p}>Valitse maksun eräpäivä — 14 päivää tai 30 päivää ovat yleisimmät Suomessa. Lisää hyväksymäsi maksutavat: pankkisiirto, MobilePay tai muu hyväksymäsi tapa. Selkeät maksuohjeet vähentävät kitkaa laskun vastaanottamisen ja maksun saamisen välillä.</p>
        <p style={s.p}>Klikkaa vientipainiketta ja lataa laskusi ammattimaisena PDF-tiedostona. Tiedosto on valmis lähetettäväksi sähköpostilla, tulostettavaksi tai tallennettavaksi kirjanpitoosi.</p>

        <h2 style={s.h2}>Vinkit nopeampaan maksun saamiseen</h2>
        <p style={s.p}>Lähetä laskut heti työn toimittamisen jälkeen — mitä kauemmin odotat, sitä matalampi prioriteetti. Liitä laskuun lyhyt kiitosviesti. Seuraa kohteliaasti eräpäivänä, ei sen jälkeen. Toistuvien asiakkaiden kanssa harkitse johdonmukaisen laskutusaikataulun asettamista.</p>
        <p style={s.p}>Yhdistä laskuihisi <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>sopimusmalli</Link> sopimuksien virallistamiseksi ennen työn aloittamista. Käytä <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF-yhdistämistyökalua</Link> laskusi, projektiyhteenvedosi ja toimituslistan yhdistämiseen yhdeksi dokumentiksi.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>Luo ilmainen laskusi nyt →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
