import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Salasanaturvallisuusopas: Suojaa tilisi vuonna 2026",
  description: "Opi luomaan vahvoja salasanoja ja suojaamaan tilisi tietomurroilta. Ilmainen salasanageneraattori ja turvallisuusvinkit.",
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
        <h1 style={s.h1}>Salasanaturvallisuusopas: Suojaa tilisi vuonna 2026</h1>
        <p style={s.meta}>Joulukuu 2026 · 7 min lukuaika</p>

        <h2 style={s.h2}>Miksi useimmat salasanat pettävät</h2>
        <p style={s.p}>Vuonna 2026 keskivertoihminen hallinnoi yli 100 verkkotiliä. Sähköposti, pankkipalvelut, sosiaalinen media, verkkokauppa — jokainen on potentiaalinen pääsypiste hakkereille. Tietomurrot paljastivat yli 6 miljardia tietuetta pelkästään viime vuonna, ja yleisin hyökkäysvektori on edelleen yksinkertaisin: heikot tai uudelleenkäytetyt salasanat.</p>
        <p style={s.p}>Yleisimmät salasanat vuonna 2026 ovat edelleen &quot;123456&quot;, &quot;password&quot; ja &quot;qwerty&quot;. Nämä voidaan murtaa alle sekunnissa. Suomessa Traficomin Kyberturvallisuuskeskus varoittaa säännöllisesti salasanojen uudelleenkäytön riskeistä.</p>

        <h2 style={s.h2}>Mikä tekee salasanasta vahvan</h2>
        <p style={s.p}>Vahvalla salasanalla on kolme ominaisuutta: pituus (vähintään 16 merkkiä), satunnaisuus (ei sanakirjan sanoja, nimiä tai kaavoja) ja ainutlaatuisuus (ei koskaan uudelleenkäytetty tileillä). 16-merkkinen satunnainen salasana käyttäen isoja, pieniä kirjaimia, numeroita ja erikoismerkkejä tarjoaa noin 10^30 mahdollista yhdistelmää. <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Salasanageneraattori</Link> luo näiden kriteerien mukaisia salasanoja välittömästi.</p>

        <h2 style={s.h2}>Salasanojen hallintaohjelma ja kaksivaiheinen tunnistus</h2>
        <p style={s.p}>Kukaan ei voi muistaa 100 ainutlaatuista 16-merkkistä satunnaista salasanaa. Siksi salasanojen hallintaohjelmat ovat olemassa. Työkalut kuten Bitwarden (ilmainen), 1Password tai selainten sisäänrakennetut hallintaohjelmat tallentavat salasanasi salattuun holviin ja täyttävät ne automaattisesti. Muistat yhden vahvan pääsalasanan, ja hallintaohjelma hoitaa kaiken muun.</p>
        <p style={s.p}>Vahvinkaan salasana voi vaarantua, jos palvelu itse kokee tietomurron. Kaksivaiheinen tunnistus (2FA) lisää toisen kerroksen: salasanan syöttämisen jälkeen vahvistat henkilöllisyytesi todennussovelluksen koodilla tai fyysisellä avaimella. Ota 2FA käyttöön jokaisella tilillä, joka tukee sitä.</p>

        <h2 style={s.h2}>Mitä tehdä tietomurron jälkeen ja salakoodien tulevaisuus</h2>
        <p style={s.p}>Jos käyttämäsi palvelu ilmoittaa tietomurrosta, toimi välittömästi: vaihda salasanasi käyttäen <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>salasanageneraattoria</Link> uuden satunnaisen salasanan luomiseen. Jos käytit samaa salasanaa muualla, vaihda se kaikilla muillakin sivustoilla. Ota 2FA käyttöön, jos et ole jo.</p>
        <p style={s.p}>Passkeys-tunnisteet ovat tulossa korvaamaan salasanoja — kryptografiset avaimet, jotka tallentuvat laitteeseesi ja tunnistautuvat biometriikalla. Google, Apple ja Microsoft tukevat jo passkeys-tunnisteita. Niitä ei voi kalastella, uudelleenkäyttää eikä murtaa raa&apos;alla voimalla. Siihen asti vahvat ainutlaatuiset salasanat ja 2FA ovat kultastandardi.</p>

        <Link href="/tools/password-generator" style={s.cta}>Luo vahva salasana ilmaiseksi →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
