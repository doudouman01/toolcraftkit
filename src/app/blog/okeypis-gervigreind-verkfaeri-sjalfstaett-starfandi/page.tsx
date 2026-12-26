import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "10 Ókeypis Gervigreind Verkfæri fyrir Sjálfstætt Starfandi 2026",
  description: "Uppgötvaðu 10 ókeypis AI verkfæri sem spara sjálfstætt starfandi klukkustundir á viku. Ritun, reikningar og meira.",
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
        <h1 style={s.h1}>10 Ókeypis Gervigreind Verkfæri sem Sérhver Sjálfstætt Starfandi Þarf 2026</h1>
        <p style={s.meta}>Desember 2026 · 8 mín lestur</p>

        <p style={s.p}>Að starfa sjálfstætt árið 2026 þýðir að vera allt í senn — rithöfundur, hönnuður, bókhaldari, markaðsráðgjafi og verkefnastjóri á sama tíma. Góðu fréttirnar eru þær að gervigreindartól sjá nú um endurtekna hluti hvers hlutverks og leyfa þér að einbeita þér að skapandi starfi sem viðskiptavinir borga raunverulega fyrir. Hér eru 10 ókeypis verkfæri sem spara sjálfstætt starfandi klukkustundir á hverri viku án nokkurs áskriftar. Á Íslandi, þar sem hlutfall sjálfstætt starfandi er meðal þeirra hæstu í Evrópu, eru þessi verkfæri sérstaklega gagnleg.</p>
        <h2 style={s.h2}>1. AI Content Rewriter — Bættu Fyrstu Drög</h2>
        <p style={s.p}>Sérhver sjálfstætt starfandi rithöfundur þekkir þá kvöl að horfa á drög sem eru ekki alveg rétt. <Link href="/tools/ai-content-rewriter" style={{ color: "#0D9488" }}>AI Content Rewriter</Link> tekur drögin þín og leggur til hreinna orðalag, styttri setningar og betri orðaval. Það kemur ekki í stað röddarinnar þinnar — það skerpar hana. Notaðu eftir fyrstu drög til að minnka endurskoðunartíma um helming.</p>
        <h2 style={s.h2}>2. AI Prompt Generator — Betri Niðurstöður úr ChatGPT</h2>
        <p style={s.p}>Gæði gervigreindarúttaks ráðast alfarið af gæðum leiðbeininga þinna. <Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>AI Prompt Generator</Link> hjálpar þér að búa til skipulagðar, ítarlegar leiðbeiningar fyrir hvert verkefni — bloggfærslur, tölvupóstherferðir, samfélagsmiðlaefni eða tillögur til viðskiptavina. Betri leiðbeiningar þýða færri endurtekningar og hraðari afhendingu.</p>
        <h2 style={s.h2}>3. Invoice Generator — Fáðu Greitt á Fagmannlegan Hátt</h2>
        <p style={s.p}>Ekkert eyðileggur faglega ímynd eins og sóðalegur reikningur. <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Invoice Generator</Link> býr til hreina, vörumerki reikninga á sekúndum — bættu við merki þínu, sundurliðaðu þjónustu, settu greiðsluskilmála og fluttu út sem PDF. Engin bókhaldsforrit þörf. Fyrir íslenska sjálfstætt starfandi er þetta fullkominn viðbót við rafræna reikninga.</p>
        <h2 style={s.h2}>4. Image Compressor — Hraðari Afhendingar</h2>
        <p style={s.p}>Stórar myndaskrár hægja á vefsíðum, stífla tölvupóstviðhengi og pirra viðskiptavini. <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link> minnkar skráarstærð um allt að 80% án sýnilegrar gæðataps. Hópvinnsla leyfir þér að þjappa heilum möppum í einu — dragðu, slepptu, hladdu niður.</p>
        <h2 style={s.h2}>5. Password Generator — Tryggðu Reikninga Viðskiptavina</h2>
        <p style={s.p}>Sjálfstætt starfandi stjórna tugum viðskiptavinareikninga og endurnotkun lykilorða er gagnaleki sem bíður þess eins að gerast. <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link> býr til sterk, einstök lykilorð fyrir hvern reikning. Sameina með lykilorðastjóra og þú þarft aldrei að hafa áhyggjur af öryggi innskráningar aftur.</p>
        <h2 style={s.h2}>6. QR Code Generator — Brúaðu Líkamlegt og Stafrænt</h2>
        <p style={s.p}>Nafnspjöld, prentuð söfn, viðburðaefni — <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Code Generator</Link> breytir hvaða vefslóð sem er í skannanlegum kóða. Bættu tengil á safnið þitt á nafnspjöld, Calendly á bæklinga eða greiðslutengil á tilboð. Þetta er fljótlegasta leiðin til að færa einhvern frá pappír á skjá.</p>
        <h2 style={s.h2}>7. PDF Merge — Sameina Afhendingar</h2>
        <p style={s.p}>Viðskiptavinir vilja eina hreina skrá, ekki fimm viðhengi. <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> sameinar mörg skjöl í eitt faglegt PDF. Sameinaðu tillögu, samning og söfn í eina afhendingu. Öll vinnsla fer fram í vafranum — engar skrár eru hlaðnar á utanaðkomandi þjóna, sem er sérstaklega mikilvægt fyrir persónuvernd.</p>
        <h2 style={s.h2}>8. Resume Builder — Fáðu Betri Samninga</h2>
        <p style={s.p}>Jafnvel sjálfstætt starfandi þurfa ferilskrá — fyrir samstarf við stofnanir, vettvanga og fyrirtækjaviðskiptavini. <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Resume Builder</Link> býr til fágaða, ATS-vænlega ferilskrá. Flytja út sem PDF og hafðu hana alltaf tilbúna.</p>
        <h2 style={s.h2}>9. Text Compare — Finndu Hverja Breytingu</h2>
        <p style={s.p}>Þegar viðskiptavinur sendir til baka leiðréttingar þarftu að vita nákvæmlega hvað breyttist. <Link href="/tools/text-compare" style={{ color: "#0D9488" }}>Text Compare</Link> dregur fram hvern mun milli tveggja útgáfa skjals. Límdu báðar útgáfur og sjáðu breytingarnar samstundis.</p>
        <h2 style={s.h2}>10. AI Disclosure Generator — Vertu Gagnsær</h2>
        <p style={s.p}>Ef þú notar gervigreind í vinnuflæðinu þínu — og árið 2026 gera flestir sjálfstætt starfandi það — gætu viðskiptavinir krafist gagnsæis um það. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>AI Disclosure Generator</Link> býr til faglegar yfirlýsingar sem útskýra hvernig gervigreind var notuð. Gagnsæi byggir traust og traust skilar endurteknum viðskiptavinum.</p>
        <h2 style={s.h2}>Af Hverju Ókeypis Verkfæri Skipta Máli</h2>
        <p style={s.p}>Áskriftir safnast fljótt upp. Verkfæri fyrir 1.500 kr./mánuð hér, þjónusta fyrir 3.000 kr./mánuð þar — áður en þú veist af því éta yfirkostnaður framlegðina. Ókeypis verkfæri án nauðsynlegrar skráningar leyfa þér að vinna skilvirkt án mánaðarlegrar tæmingar. Hver króna sem þú sparar á verkfærum helst í vasanum. Þessi 10 verkfæri ná yfir grundvallarverkefni: ritun, hönnun, skjöl, öryggi og samskipti við viðskiptavini.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>Prófaðu Invoice Generator Ókeypis →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
