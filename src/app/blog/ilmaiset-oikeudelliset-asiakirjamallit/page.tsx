import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 ilmaista oikeudellista asiakirjamallia jokaiselle pienyritykselle",
  description: "Luo tärkeät oikeudelliset asiakirjat yrityksellesi — tietosuojakäytännöt, käyttöehdot ja NDA:t — ilmaiseksi minuuteissa.",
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
        <h1 style={s.h1}>7 ilmaista oikeudellista asiakirjamallia jokaiselle pienyritykselle</h1>
        <p style={s.meta}>Joulukuu 2026 · 7 min lukuaika</p>

        <h2 style={s.h2}>Miksi oikeudelliset asiakirjat ovat tärkeitä</h2>
        <p style={s.p}>Pienyrityksen pyörittäminen ilman asianmukaisia oikeudellisia asiakirjoja on kuin ajamista ilman vakuutusta — kaikki on hyvin, kunnes ei ole. Asianajajan palkkaaminen räätälöityjen asiakirjojen laadintaan maksaa tuhansia euroja, ja useimmat pienyritykset ohittavat tämän vaiheen kokonaan.</p>
        <p style={s.p}>Ilmaiset asiakirjageneraattorit täyttävät tämän aukon: ne tuottavat ammattimaisia, mukautettavia malleja minuuteissa, kattaen olennaiset asiakirjat, jotka suojaavat liiketoimintaasi alusta alkaen. Suomessa ja EU:ssa GDPR asettaa erityisen tiukat vaatimukset tietosuojalle.</p>

        <h2 style={s.h2}>1. Tietosuojakäytäntö ja 2. Käyttöehdot</h2>
        <p style={s.p}>Jos verkkosivustosi kerää henkilötietoja — sähköpostiosoitteita, maksutietoja, analytiikkaevästeitä — tarvitset lain mukaan tietosuojakäytännön. GDPR asettaa sakkoja noudattamatta jättämisestä. <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Tietosuojakäytännön generaattori</Link> luo kattavan käytännön tietojenkäsittelykäytäntöjesi perusteella.</p>
        <p style={s.p}>Käyttöehdot määrittelevät pelisäännöt liiketoimintasi ja käyttäjien välillä. Ne rajoittavat vastuutasi, selittävät palautuskäytäntösi ja suojaavat henkistä omaisuuttasi. <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>Käyttöehtojen generaattori</Link> tuottaa selkeän dokumentin, joka on räätälöity yrityksesi tyypille.</p>

        <h2 style={s.h2}>3. Salassapitosopimus (NDA) ja 4. Vastuuvapauslauseke</h2>
        <p style={s.p}>Ennen arkaluontoisten liiketietojen jakamista kumppaneiden tai alihankkijoiden kanssa, NDA suojaa omistusoikeudellisia tietojasi. <Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>NDA-generaattori</Link> luo molemminpuolisia tai yksipuolisia salassapitosopimuksia mukautettavilla ehdoilla.</p>
        <p style={s.p}><Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Vastuuvapauslausekegeneraattori</Link> kattaa yleiset vastuuvapauslausekkeet, affiliate-vastuuvapauslausekkeet ja toimialakohtaiset vastuuvapauslausekkeet sisältötyyppisi perusteella.</p>

        <h2 style={s.h2}>5-7. GDPR, Sopimukset ja Tekoälyilmoitus</h2>
        <p style={s.p}>Jos teet liiketoimintaa eurooppalaisten asiakkaiden kanssa, sinun on kyettävä vastaamaan tiedonsaanti-, korjaus- ja poistopyyntöihin 30 päivän kuluessa. <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>GDPR-pyyntögeneraattori</Link> luo vastausmallit, jotka varmistavat asetuksen vaatimusten noudattamisen.</p>
        <p style={s.p}><Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Sopimusmalligenraattori</Link> luo freelance-sopimuksia ja palvelusopimuksia selkeästi määritellyillä laajuuksilla, maksuehdoilla ja immateriaalioikeuslausekkeilla.</p>
        <p style={s.p}>Tekoälytyökalujen yleistyessä läpinäkyvyys niiden käytöstä rakentaa asiakasluottamusta. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>Tekoälyilmoitusgeneraattori</Link> luo selkeät ilmoitukset, jotka selittävät miten yrityksesi käyttää tekoälyä.</p>

        <h2 style={s.h2}>Milloin konsultoida oikeaa asianajajaa</h2>
        <p style={s.p}>Ilmaiset asiakirjageneraattorit ovat erinomaisia lähtökohtia, mutta ne eivät korvaa oikeudellista neuvontaa kaikissa tilanteissa. Konsultoi asianajajaa, kun kyseessä on monimutkaisia immateriaalioikeuskysymyksiä, työsopimuskiistoja, merkittäviä vastuualtistuksia tai kansainvälisiä sopimuksia. Kaikessa muussa — perusasiakirjoissa, joita jokainen pienyritys tarvitsee — ilmaiset generaattorit vievät sinut 90 % matkasta ilman kustannuksia.</p>

        <Link href="/tools/privacy-policy-generator" style={s.cta}>Luo tietosuojakäytäntösi ilmaiseksi →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
