import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Průvodce PDF: Jak Spojit, Rozdělit, Převést a Komprimovat PDF Zdarma",
  description: "Zvládněte práci s PDF pomocí bezplatných nástrojů. Spojování, rozdělování, komprese a konverze — vše v prohlížeči.",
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
        <h1 style={s.h1}>Průvodce PDF: Spojení, Rozdělení, Konverze a Komprese</h1>
        <p style={s.meta}>Prosinec 2026 · 7 min čtení</p>

        <p style={s.p}>PDF jsou univerzální formát dokumentů — smlouvy, faktury, zprávy, prezentace a formuláře žijí jako PDF. Ale práce s nimi může být frustrující: nelze je snadno upravovat, jsou často příliš velké na e-mail a kombinování nebo extrahování stránek obvykle vyžaduje drahý software. Tento průvodce ukazuje, jak zvládnout každý běžný PDF úkol pomocí bezplatných nástrojů v prohlížeči, které udržují vaše dokumenty v soukromí.</p>
        <h2 style={s.h2}>Spojení: Kombinace více PDF</h2>
        <p style={s.p}>Nejběžnější PDF úloha je spojování. Ať kombinujete kapitoly zprávy, sestavujete portfolio nebo balíte deliverables, <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> to zvládne okamžitě. Přetáhněte soubory, přeuspořádejte miniatury a stáhněte kombinované PDF. Vše se zpracovává v prohlížeči — dokumenty nikdy neopustí vaše zařízení, což je důležité pro soulad s GDPR.</p>
        <h2 style={s.h2}>Rozdělení: Extrakce stránek</h2>
        <p style={s.p}>Někdy potřebujete jen pár stránek z velkého dokumentu. <Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>PDF Split</Link> vám umožní extrahovat jednotlivé stránky nebo rozsahy. Vyberte vizuálně, rozdělte a stáhněte. Žádný tisk a skenování.</p>
        <h2 style={s.h2}>Komprese: Zmenšení velikosti</h2>
        <p style={s.p}>Velká PDF selhávají na e-mailových limitech a zpomalují systémy správy dokumentů. <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>PDF Compressor</Link> zmenšuje velikosti optimalizací vložených obrázků. Naskenovaný dokument 20 MB se může zmenšit na 3 MB bez viditelné ztráty kvality.</p>
        <h2 style={s.h2}>Konverze: PDF do Wordu a Word do PDF</h2>
        <p style={s.p}>Potřebujete upravit PDF? Nejprve ho převeďte na Word. <Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF to Word Converter</Link> zachovává formátování, tabulky a obrázky. Opačným směrem <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word to PDF Converter</Link> vytváří univerzálně čitelná PDF z dokumentů Word — nezbytné pro finální dodávky a oficiální dokumenty.</p>
        <h2 style={s.h2}>Vytvoření: Obrázky a text do PDF</h2>
        <p style={s.p}>Potřebujete poslat dokument v obrazovém formátu? <Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Image to PDF Converter</Link> promění fotky dokumentů a screenshoty ve správné PDF. Pro rychlé textové dokumenty <Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>Text to PDF Converter</Link> vytváří čistá PDF z prostého textu. A pro uživatele Markdown <Link href="/tools/markdown-to-pdf" style={{ color: "#0D9488" }}>Markdown to PDF Converter</Link> renderuje formátované dokumenty.</p>
        <h2 style={s.h2}>Bezpečnost: Proč na nástrojích v prohlížeči záleží</h2>
        <p style={s.p}>Většina online PDF nástrojů nahrává vaše soubory na své servery. To znamená, že vaše důvěrné smlouvy a finanční výkazy cestují po internetu. Naše PDF nástroje zpracovávají vše lokálně ve vašem prohlížeči pomocí JavaScript knihoven. Vaše soubory nikdy neopustí vaše zařízení — zvláště důležité pro soulad s GDPR a českým zákonem o ochraně osobních údajů.</p>
        <h2 style={s.h2}>Kompletní PDF sada</h2>
        <p style={s.p}>Uložte si tyto nástroje do záložek a nikdy nebudete potřebovat drahý PDF software. <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>Spojit PDF</Link> pro kombinaci dokumentů. <Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>Rozdělit PDF</Link> pro extrakci stránek. <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>Komprimovat PDF</Link> pro zmenšení velikosti. <Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF do Wordu</Link> pro úpravy. <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word do PDF</Link> pro finalizaci. Vše zdarma, vše v prohlížeči.</p>

        <Link href="/tools/pdf-merge" style={s.cta}>Spojte PDF Zdarma →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
