import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Henkilöbrändin rakentaminen verkossa ilmaisilla työkaluilla (2026)",
  description: "Rakenna henkilöbrändisi ilmaisilla työkaluilla — logot, QR-koodit, sähköpostiallekirjoitukset ja sosiaalisen median sisältö.",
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
        <h1 style={s.h1}>Henkilöbrändin rakentaminen verkossa ilmaisilla työkaluilla (2026)</h1>
        <p style={s.meta}>Joulukuu 2026 · 8 min lukuaika</p>

        <h2 style={s.h2}>Miksi henkilöbrändi on tärkeä</h2>
        <p style={s.p}>Henkilöbrändisi on se, mitä ihmiset löytävät, kun he hakevat nimeäsi. Vuonna 2026 se on tärkeämpää kuin koskaan — rekrytointipäälliköt, asiakkaat ja yhteistyökumppanit googlaavat sinut ennen yhteydenottoa. Hyvä uutinen on, että ammattimaisen verkkonäkyvyyden rakentaminen ei vaadi suunnittelijaa, kehittäjää tai markkinointibudjettia.</p>
        <p style={s.p}>Suomessa LinkedIn on erityisen tärkeä ammatillinen verkosto, ja johdonmukainen brändi kaikilla alustoilla erottaa sinut kilpailijoista.</p>

        <h2 style={s.h2}>Sähköpostiallekirjoitus ja favicon</h2>
        <p style={s.p}>Jokainen lähettämäsi sähköposti on brändäysmahdollisuus. <Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>Sähköpostiallekirjoitusgeneraattori</Link> luo HTML-allekirjoituksia, jotka toimivat Gmailissa, Outlookissa ja kaikissa suurissa sähköpostiohjelmissa. Se kestää 2 minuuttia ja nostaa välittömästi jokaisen viestisi tasoa.</p>
        <p style={s.p}>Favicon — se pieni kuvake selaimen välilehdissä — on verkon aliarvostetuimpia brändäyselementtejä. <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>Favicon-generaattori</Link> luo kaikki tarvitsemasi kuvakekoot yhdestä kuvasta.</p>

        <h2 style={s.h2}>Visuaalinen sisältö ja profiilikuvat</h2>
        <p style={s.p}>Johdonmukainen visuaalinen identiteetti rakentaa tunnistettavuutta. Käytä <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>väripalettityökalua</Link> brändiväreihin. <Link href="/tools/font-generator" style={{ color: "#0D9488" }}>Kirjasintyyligeneraattori</Link> auttaa luomaan erottuvia tekstejä sosiaalisen median julkaisuihin.</p>
        <p style={s.p}>Profiilikuvasi näkyy jokaisella alustalla. Käytä <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>kuvan koon muuttajaa</Link> alustakohtaisiin kokoihin. <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Taustan poistaja</Link> antaa kuvallesi puhtaan, läpinäkyvän taustan.</p>

        <h2 style={s.h2}>Ansioluettelo, QR-koodit ja sosiaalinen media</h2>
        <p style={s.p}><Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Ansioluettelon rakentaja</Link> luo ammattimaisia ansioluetteloita. Yhdistä parhaat työsi portfolioksi käyttäen <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF-yhdistämistyökalua</Link>.</p>
        <p style={s.p}><Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR-koodi</Link> käyntikortissasi linkittää portfolioosi tai ajanvaraussivullesi. Lisää yksi myös esityksiin ja nimitarriin tapahtumissa.</p>
        <p style={s.p}>Johdonmukainen julkaiseminen rakentaa auktoriteettia. Käytä <Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>hashtaggenraattoria</Link> relevanttien hashtagien löytämiseen. <Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>Allekirjoitusgeneraattori</Link> luo ammattimaisia digitaalisia allekirjoituksia sopimuksiin ja virallisiin asiakirjoihin.</p>

        <h2 style={s.h2}>Johdonmukaisuus on strategia</h2>
        <p style={s.p}>Kaikkien kahdeksan vaiheen yhteinen lanka on johdonmukaisuus. Samat värit, sama kuva, sama nimiformaatti, sama ammattimainen sävy — jokaisella alustalla, jokaisessa asiakirjassa ja jokaisessa vuorovaikutuksessa. Henkilöbrändäys ei ole näyttävyyttä vaan tunnistettavuutta ja luotettavuutta. Nämä ilmaiset työkalut tekevät johdonmukaisuudesta saavutettavaa ilman rahaa suunnittelijoille tai brändäystoimistoille.</p>

        <Link href="/tools/email-signature-generator" style={s.cta}>Luo sähköpostiallekirjoituksesi ilmaiseksi →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
