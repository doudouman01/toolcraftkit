import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Täydellinen opas kuvien optimointiin verkossa (2026)",
  description: "Opi optimoimaan kuvat nopeampiin verkkosivuihin. Pakkaa, muuta kokoa ja muunna formaatteja ilmaisilla työkaluilla.",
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
        <h1 style={s.h1}>Täydellinen opas kuvien optimointiin verkossa (2026)</h1>
        <p style={s.meta}>Joulukuu 2026 · 7 min lukuaika</p>

        <h2 style={s.h2}>Miksi kuvien optimointi on tärkeää</h2>
        <p style={s.p}>Kuvat muodostavat yli 50 % keskimääräisen verkkosivun kokonaispainosta. Optimoimattomat kuvat ovat suurin syy, miksi verkkosivut latautuvat hitaasti, sijoittuvat heikommin Googlessa ja menettävät kävijöitä korkeisiin poistumisprosentteihin.</p>
        <p style={s.p}>Google käyttää Core Web Vitals -mittareita sijoitustekijänä, ja Largest Contentful Paint (LCP) — aika, joka kuluu suurimman näkyvän elementin lataamiseen — vaikuttaa suoraan hakusijoitukseesi. Alle 2,5 sekunnin LCP-aika saa &quot;Hyvä&quot;-arvosanan. Yli 4 sekuntia ja sijoituksesi kärsii. Suomessa verkkokaupat menettävät arvion mukaan 7 % liikevaihdostaan jokaista sekuntia kohden, jonka sivu latautuu hitaammin.</p>

        <h2 style={s.h2}>Vaihe 1: Pakkaa kuvasi</h2>
        <p style={s.p}>Pakkaaminen pienentää tiedostokokoa muuttamatta näkyvästi kuvan laatua. <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Kuvien pakkaustyökalu</Link> käyttää älykkäitä algoritmeja poistaakseen tarpeettoman metadatan ja vähentääkseen väridataa säilyttäen kuvan ulkoasun identtisenä ihmissilmälle. Useimmat valokuvat voidaan pakata 60-80 % ilman näkyvää laadun heikkenemistä. Erätoiminto mahdollistaa kokonaisten kansioiden pakkaamisen kerralla.</p>

        <h2 style={s.h2}>Vaihe 2: Muuta kokoa oikeisiin mittoihin</h2>
        <p style={s.p}>Kuvan lataaminen 4000×3000 pikselin koossa 800×600 näyttöalueelle tuhlaa kaistanleveyttä pikseleihin, joita käyttäjä ei koskaan näe. <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Kuvan koon muuttaja</Link> skaalaa kuvat tarkoille mitoille säilyttäen kuvasuhteen. Blogikuville 1200px leveä on hyvä maksimi. Pikkukuville 400×400px kattaa useimmat käyttötapaukset.</p>

        <h2 style={s.h2}>Vaihe 3: Valitse oikea formaatti</h2>
        <p style={s.p}>JPEG on paras valokuville — se käsittelee liukuvärejä ja monimutkaisia värejä hyvin pienillä tiedostoko'oilla. PNG on paras läpinäkyville grafiikoille — logoille, kuvakkeille ja kuvakaappauksille. WebP tarjoaa 25-30 % pienemmät tiedostot kuin JPEG ja PNG vastaavalla laadulla, ja sitä tukevat kaikki modernit selaimet. Käytä <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>kuvaformaatin muuntajaa</Link> vaihtamiseen formaattien välillä. Vuonna 2026 WebP on optimaalinen oletusvalinta useimmille verkkosisällöille.</p>

        <h2 style={s.h2}>Erityistapaukset ja optimointitarkistuslista</h2>
        <p style={s.p}>iPhonen HEIC-kuvat tarvitsevat muunnoksen ennen web-käyttöä — <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>HEIC-JPG-muuntaja</Link> hoitaa tämän yhdellä klikkauksella. SVG-tiedostot kuvakkeiden ja logojen osalta tulisi muuntaa PNG-muotoon yleisen yhteensopivuuden varmistamiseksi käyttäen <Link href="/tools/svg-to-png" style={{ color: "#0D9488" }}>SVG-PNG-muuntajaa</Link> 2x tai 4x skaalauksella retina-näytöille.</p>
        <p style={s.p}>Ennen kuvan lataamista verkkosivullesi, käy läpi tämä pikinen tarkistuslista: Onko kuva pakattu? Onko se oikean kokoinen? Onko se optimaalisessa formaatissa? Onko tiedostolla kuvaava nimi? Onko sillä alt-teksti? Jos voit vastata kyllä kaikkiin viiteen, kuva on valmis julkaistavaksi.</p>

        <Link href="/tools/image-compressor" style={s.cta}>Pakkaa kuvasi ilmaiseksi →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
