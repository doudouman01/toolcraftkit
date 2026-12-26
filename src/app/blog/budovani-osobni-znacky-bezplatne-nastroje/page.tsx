import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jak Budovat Osobní Značku Online s Bezplatnými Nástroji (2026)",
  description: "Budujte osobní značku zdarma — loga, QR kódy, e-mailové podpisy, životopisy a obsah sociálních médií.",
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
        <h1 style={s.h1}>Jak Budovat Osobní Značku Online s Bezplatnými Nástroji (2026)</h1>
        <p style={s.meta}>Prosinec 2026 · 8 min čtení</p>

        <p style={s.p}>Vaše osobní značka je to, co lidé najdou, když vyhledají vaše jméno. V roce 2026 to má větší význam než kdy dříve — personalisté, klienti a spolupracovníci vás hledají na Googlu, než se ozvou. Dobrou zprávou je, že budování profesionální online přítomnosti nevyžaduje designéra, vývojáře ani marketingový rozpočet. Zde je návod, jak to udělat s bezplatnými nástroji. V Čechách, kde roste počet freelancerů a podnikatelů, je osobní značka klíčem k získávání klientů.</p>
        <h2 style={s.h2}>Krok 1: Profesionální e-mailový podpis</h2>
        <p style={s.p}>Každý e-mail je příležitost pro branding. Profesionální e-mailový podpis obsahuje jméno, titul, telefon, web a odkazy na sociální sítě. <Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>Email Signature Generator</Link> vytváří HTML podpisy fungující v Gmailu, Outlooku a Apple Mail. Trvá 2 minuty a okamžitě vylepší každou zprávu.</p>
        <h2 style={s.h2}>Krok 2: Favicon pro web</h2>
        <p style={s.p}>Favicon — ta malá ikona v záložkách prohlížeče — je nejvíce podceňovaný branding prvek na webu. Bez ní váš web vypadá nedokončeně. <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>Favicon Generator</Link> vytvoří všechny velikosti ikon z jednoho obrázku.</p>
        <h2 style={s.h2}>Krok 3: Značkový vizuální obsah</h2>
        <p style={s.p}>Konzistentní vizuální identita buduje rozpoznatelnost. Použijte <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>Color Palette Generator</Link> pro stanovení firemních barev — vyberte 2-3 barvy a používejte je konzistentně. <Link href="/tools/css-gradient-generator" style={{ color: "#0D9488" }}>CSS Gradient Generator</Link> vytváří vlastní pozadí pro hlavičky. A <Link href="/tools/font-generator" style={{ color: "#0D9488" }}>Font Generator</Link> pomáhá vytvořit výrazné textové styly pro sociální sítě.</p>
        <h2 style={s.h2}>Krok 4: Optimalizace profilových fotek</h2>
        <p style={s.p}>Vaše profilová fotka se objevuje na každé platformě. Použijte <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link> pro specifické velikosti platforem (400×400 pro LinkedIn, 500×500 pro Twitter). <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Background Remover</Link> dá vaší fotce čisté, průhledné pozadí. A <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link> zajistí rychlé načítání.</p>
        <h2 style={s.h2}>Krok 5: Životopis a portfolio</h2>
        <p style={s.p}><Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Resume Builder</Link> vytváří profesionální, ATS-kompatibilní životopisy. Export jako PDF. Pro kreativní profese spojte nejlepší práce do portfolia pomocí <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> — sloučte case studies, screenshoty projektů a reference do jednoho dokumentu.</p>
        <h2 style={s.h2}>Krok 6: QR kódy na fyzických materiálech</h2>
        <p style={s.p}><Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR kód</Link> na vizitce odkazuje na portfolio, LinkedIn nebo rezervační stránku. Přemosťuje osobní setkání s online propojením. Přidejte na vizitky, prezentace a jmenovky na akcích. Zvláště užitečné na networkingových událostech jako jsou česká StartupGrind nebo WebExpo.</p>
        <h2 style={s.h2}>Krok 7: Obsah sociálních médií</h2>
        <p style={s.p}>Konzistentní publikování buduje autoritu. Použijte <Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Hashtag Generator</Link> pro relevantní hashtagy. <Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>AI Prompt Generator</Link> pomáhá s brainstormingem nápadů na obsah. A <Link href="/tools/meme-generator" style={{ color: "#0D9488" }}>Meme Generator</Link> vytváří sdílitelný vizuální obsah, který zvyšuje engagement.</p>
        <h2 style={s.h2}>Konzistence je strategie</h2>
        <p style={s.p}>Stejné barvy, stejná fotka, stejný formát jména, stejný profesionální tón — na každé platformě, v každém dokumentu, v každé interakci. Personal branding není o okázalosti — je o rozpoznatelnosti a spolehlivosti. Tyto bezplatné nástroje dělají tuto konzistenci dosažitelnou bez investic do designérů nebo brandingových agentur. Začněte krokem s největším okamžitým dopadem.</p>

        <Link href="/tools/email-signature-generator" style={s.cta}>Vytvořte E-mailový Podpis Zdarma →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
