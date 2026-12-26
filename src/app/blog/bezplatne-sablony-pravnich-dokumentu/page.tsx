import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 Bezplatných Šablon Právních Dokumentů pro Malé Firmy",
  description: "Vytvořte základní právní dokumenty zdarma — zásady ochrany údajů, obchodní podmínky, NDA a prohlášení.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← Zpět na Blog</Link>
        <h1 style={s.h1}>7 Bezplatných Šablon Právních Dokumentů pro Malé Firmy</h1>
        <p style={s.meta}>Prosinec 2026 · 7 min čtení</p>

        <p style={s.p}>Provozování malé firmy bez řádných právních dokumentů je jako jízda bez pojištění — vše je v pořádku, dokud není. Výzva spočívá v tom, že najmutí právníka na vypracování dokumentů stojí tisíce korun a většina malých firem tento krok zcela vynechá. Bezplatné generátory právních dokumentů překlenují propast: produkují profesionální, přizpůsobitelné šablony během minut. V České republice, kde GDPR a zákon o ochraně spotřebitele kladou na firmy stále větší požadavky, jsou tyto dokumenty důležitější než kdy dříve.</p>
        <h2 style={s.h2}>1. Zásady ochrany osobních údajů</h2>
        <p style={s.p}>Pokud váš web sbírá jakákoli osobní data — e-mailové adresy, platební údaje, analytické cookies — právně potřebujete zásady ochrany údajů. GDPR ukládá pokuty za nedodržení. <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Privacy Policy Generator</Link> vytvoří komplexní zásady na základě vašich datových praktik. Vytvořte své za méně než 2 minuty a přidejte je do patičky webu.</p>
        <h2 style={s.h2}>2. Obchodní podmínky</h2>
        <p style={s.p}>Obchodní podmínky stanovují pravidla mezi vaší firmou a uživateli. Definují přijatelné použití, omezují odpovědnost, vysvětlují reklamační politiku a chrání duševní vlastnictví. <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>Terms of Service Generator</Link> produkuje jasný, čitelný dokument přizpůsobený vašemu typu podnikání — SaaS, e-commerce, agentura nebo na volné noze.</p>
        <h2 style={s.h2}>3. Dohoda o mlčenlivosti (NDA)</h2>
        <p style={s.p}>Před sdílením citlivých informací s potenciálními partnery nebo dodavateli NDA chrání vaše proprietární údaje. <Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>NDA Generator</Link> vytváří vzájemné nebo jednostranné NDA s přizpůsobitelnými podmínkami, dobou trvání a jurisdikcí. Zvláště důležité pro české startupy sdílející informace s investory.</p>
        <h2 style={s.h2}>4. Právní prohlášení</h2>
        <p style={s.p}>Prohlášení chrání před odpovědností při poskytování informací nebo obsahu. Blogeři, konzultanti, koučové a affiliate marketéři potřebují prohlášení. <Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Legal Disclaimer Generator</Link> pokrývá obecná, affiliate, zdravotní a finanční prohlášení podle typu vašeho obsahu.</p>
        <h2 style={s.h2}>5. GDPR šablona</h2>
        <p style={s.p}>Pokud podnikáte s evropskými zákazníky, musíte být schopni odpovědět na žádosti o přístup, opravu a smazání dat do 30 dnů. <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>GDPR Request Generator</Link> vytváří šablony odpovědí zajišťující soulad s nařízením. Mít tyto šablony připravené předem není jen chytré — je to právně vyžadovaná připravenost.</p>
        <h2 style={s.h2}>6. Šablona smlouvy</h2>
        <p style={s.p}>Každý obchodní vztah by měl začínat písemnou dohodou. <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Contract Template Generator</Link> vytváří freelance smlouvy, servisní dohody a projektové návrhy s jasně definovaným rozsahem, platebními podmínkami, termíny a klauzulemi o duševním vlastnictví.</p>
        <h2 style={s.h2}>7. Prohlášení o AI</h2>
        <p style={s.p}>S tím, jak se nástroje AI stávají standardem, transparentnost o jejich použití buduje důvěru klientů a může být brzy právně vyžadována v určitých jurisdikcích EU. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>AI Disclosure Generator</Link> vytváří jasná prohlášení vysvětlující, jak vaše firma používá AI — v tvorbě obsahu, zákaznickém servisu nebo vývoji produktů.</p>
        <h2 style={s.h2}>Kdy konzultovat skutečného právníka</h2>
        <p style={s.p}>Bezplatné generátory právních dokumentů jsou vynikajícím výchozím bodem, ale nenahrazují právní poradenství v každé situaci. Konzultujte právníka při složitých otázkách duševního vlastnictví, pracovních sporech, významné odpovědnosti nebo mezinárodních smlouvách. Pro základní dokumenty, které každá malá firma potřebuje, vás bezplatné generátory dostanou na 90 % bez nákladů.</p>

        <Link href="/tools/privacy-policy-generator" style={s.cta}>Vytvořte Zásady Ochrany Údajů Zdarma →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
