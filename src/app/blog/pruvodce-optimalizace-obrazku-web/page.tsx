import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kompletní Průvodce Optimalizací Obrázků pro Web (2026)",
  description: "Naučte se optimalizovat obrázky pro rychlejší weby. Komprese, změna velikosti, konverze formátů zdarma.",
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
        <h1 style={s.h1}>Kompletní Průvodce Optimalizací Obrázků pro Web (2026)</h1>
        <p style={s.meta}>Prosinec 2026 · 7 min čtení</p>

        <p style={s.p}>Obrázky tvoří více než 50 % celkové velikosti průměrné webové stránky. Neoptimalizované obrázky jsou hlavní důvod, proč weby načítají pomalu, umísťují se níže na Googlu a ztrácejí návštěvníky kvůli bounce rate. Řešení je přímočaré: komprimujte, změňte velikost a převeďte obrázky před nahráním. Tento průvodce vás provede celým procesem pomocí bezplatných nástrojů — bez Photoshopu.</p>
        <h2 style={s.h2}>Proč na optimalizaci obrázků záleží</h2>
        <p style={s.p}>Google používá Core Web Vitals jako faktor řazení a Largest Contentful Paint (LCP) — čas potřebný k načtení největšího viditelného prvku (obvykle obrázku) — přímo ovlivňuje pozici ve vyhledávání. Stránka, která se načte za 2,5 sekundy nebo méně, získá hodnocení &quot;Good&quot;. Nad 4 sekundy jste penalizováni. Optimalizace obrázků je nejrychlejší cesta ke zlepšení bez úprav kódu. Pro české e-shopy je rychlost načítání klíčová pro konverze.</p>
        <h2 style={s.h2}>Krok 1: Komprimujte obrázky</h2>
        <p style={s.p}>Komprese snižuje velikost souboru bez viditelné změny kvality. <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link> používá chytré algoritmy k odstranění nepotřebných metadat a snížení barevných dat při zachování vizuálně identického obrazu. Většina fotografií může být komprimována o 60-80 % bez znatelné ztráty. Dávkové zpracování umožňuje komprimovat celé složky najednou.</p>
        <h2 style={s.h2}>Krok 2: Správná velikost</h2>
        <p style={s.p}>Nahrání 4000×3000 px fotky pro zobrazovací oblast 800×600 plýtvá šířkou pásma na pixelech, které uživatel nikdy neuvidí. <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link> škáluje obrázky na přesné rozměry při zachování poměru stran. Pro blogové obrázky je 1200px šířka dobrým maximem. Pro thumbnaily 400×400px pokryje většinu případů.</p>
        <h2 style={s.h2}>Krok 3: Správný formát</h2>
        <p style={s.p}>JPEG je nejlepší pro fotografie. PNG pro grafiku s průhledností — loga, ikony, screenshoty. WebP nabízí o 25-30 % menší soubory než JPEG a PNG s podobnou kvalitou a je podporován všemi moderními prohlížeči. Použijte <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Image Format Converter</Link> pro přepínání mezi formáty. Pro většinu českých webů v roce 2026 je WebP optimální volba.</p>
        <h2 style={s.h2}>Krok 4: Speciální případy</h2>
        <p style={s.p}>Fotky z iPhonu v HEIC formátu potřebují konverzi — <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>HEIC to JPG Converter</Link> to zvládne jedním klikem. SVG soubory pro ikony převeďte na PNG pomocí <Link href="/tools/svg-to-png" style={{ color: "#0D9488" }}>SVG to PNG Converter</Link> s 2x nebo 4x škálováním pro retina displeje. Pro obrázky s rušivým pozadím <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Background Remover</Link> vytvoří čisté, průhledné produktové fotky.</p>
        <h2 style={s.h2}>Kontrolní seznam optimalizace</h2>
        <p style={s.p}>Před nahráním jakéhokoli obrázku na web projděte rychlý checklist: Je komprimovaný? Má správnou velikost (ne větší než zobrazovací oblast)? Je v optimálním formátu? Má popisný název souboru? Má alt text pro přístupnost a SEO? Pokud ano na všechno, obrázek je připraven k publikaci.</p>
        <h2 style={s.h2}>Hromadný workflow</h2>
        <p style={s.p}>Pro velké weby s desítkami obrázků: shromážděte obrázky do složky, dávkově komprimujte pomocí <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link>, dávkově změňte velikost pomocí <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link>, převeďte na WebP, přejmenujte soubory s klíčovými slovy a nahrajte. Celý proces pro 50 obrázků trvá méně než 10 minut.</p>

        <Link href="/tools/image-compressor" style={s.cta}>Komprimujte Obrázky Zdarma →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
