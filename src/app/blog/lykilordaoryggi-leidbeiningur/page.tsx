import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leiðbeiningar um Lykilorðaöryggi: Verndaðu Reikningana Þína 2026",
  description: "Lærðu að búa til sterk lykilorð og vernda reikninga gegn innbrotum. Ókeypis lykilorðagervi og öryggisráð.",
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
        <h1 style={s.h1}>Leiðbeiningar um Lykilorðaöryggi: Vernda Reikningana Þína 2026</h1>
        <p style={s.meta}>Desember 2026 · 7 mín lestur</p>

        <p style={s.p}>Árið 2026 stjórnar meðaleinstaklingur yfir 100 netreikningum. Tölvupóstur, bankaviðskipti, samfélagsmiðlar, verslanir, streymi, vinnuverkfæri — hver og einn er mögulegur aðgangsstaður fyrir tölvuþrjóta. Gagnaleki afhjúpaði yfir 6 milljarða gagna á síðasta ári og algengasta árásaraðferðin er enn sú einfaldasta: veik eða endurnýtt lykilorð. Þessar leiðbeiningar útskýra hvernig á að vernda sig. Á Íslandi hefur netöryggi fengið aukið vægi eftir nokkur áberandi tölvuárásartilvik.</p>
        <h2 style={s.h2}>Af Hverju Flest Lykilorð Bregðast</h2>
        <p style={s.p}>Algengustu lykilorðin 2026 eru enn &quot;123456&quot;, &quot;password&quot; og &quot;qwerty&quot;. Þau springa á innan við einni sekúndu. Jafnvel lykilorð sem virðast snjöll eins og &quot;Lykilord123!&quot; detta á nokkrum mínútum í orðabókarárás. Grundvallarvandamálið er að manneskjur eru fyrirsjáanlegar — við notum nöfn, dagsetningar og mynstur sem finnast okkur handahófskennd en eru léttvæg fyrir tölvur.</p>
        <h2 style={s.h2}>Hvað Gerir Lykilorð Sterkt</h2>
        <p style={s.p}>Sterkt lykilorð hefur þrjá eiginleika: lengd (a.m.k. 16 stafir), handahófskenningu (engin orðabókarorð, nöfn eða mynstur) og einstöku (aldrei endurnýtt). <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link> býr til lykilorð sem uppfylla þessi skilyrði samstundis. Búðu til einstakt fyrir hvern reikning.</p>
        <h2 style={s.h2}>Lykilorðastjóralausn</h2>
        <p style={s.p}>Enginn getur munað 100 einkvæm 16 stafa handahófskennd lykilorð. Þess vegna eru lykilorðastjórar til. Verkfæri eins og Bitwarden (ókeypis), 1Password eða innbyggðir stjórar í Chrome, Safari og Firefox geyma lykilorð í dulkóðuðum geymslum, fylla þau sjálfkrafa út á innskráningarsíðum og samstilla milli tækja. Þú leggur eitt sterkt aðallykilorð á minnið og stjórinn annast restina.</p>
        <h2 style={s.h2}>Tvíþátta Auðkenning (2FA)</h2>
        <p style={s.p}>Jafnvel sterkasta lykilorð getur fallið ef þjónustan sjálf verður fyrir gagnaleka. 2FA bætir við öðru lagi: eftir lykilorð staðfestir þú auðkenni með kóða frá auðkenniforrit (Google Authenticator, Authy), vélbúnaðarlykli (YubiKey) eða SMS. Virkjaðu 2FA á hverjum reikningi sem styður það — sérstaklega tölvupóst, banka og samfélagsmiðla.</p>
        <h2 style={s.h2}>Hvað á að Gera Eftir Leka</h2>
        <p style={s.p}>Ef þjónusta tilkynnir gagnaleka skaltu bregðast strax við: breyttu lykilorði með <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link> fyrir nýtt handahófskennt lykilorð. Ef þú notaðir sama lykilorð annars staðar skaltu breyta því alls staðar. Virkjaðu 2FA. Athugaðu haveibeenpwned.com. Og fylgstu með reikningum fyrir óvenjulega virkni.</p>
        <h2 style={s.h2}>Framtíð Passkeys</h2>
        <p style={s.p}>Passkeys eru ný leið sem kemur í stað lykilorða — dulkóðunarlyklar geymdir á tæki þínu sem auðkenna með lífkennum (fingraför, andlitsgreining). Google, Apple og Microsoft styðja nú passkeys. Ekki er hægt að stela þeim, endurnýta eða brjóta þau. Þar til full innleiðing á sér stað eru sterk einkvæm lykilorð + 2FA gullstaðallinn.</p>
        <h2 style={s.h2}>Öryggisverkfærasett</h2>
        <p style={s.p}>Dulkódaðu viðkvæman texta áður en þú deilir með <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>Text Encryption</Link> — notar AES-256-GCM dulkóðun beint í vafranum. Búðu til sterk lykilorð með <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link>. Og verndaðu gögn gesta með réttri <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>persónuverndarstefnu</Link>.</p>

        <Link href="/tools/password-generator" style={s.cta}>Búðu til Sterkt Lykilorð Ókeypis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
