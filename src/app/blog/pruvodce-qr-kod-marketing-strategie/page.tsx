import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marketing s QR Kódy: Kompletní Strategický Průvodce 2026",
  description: "Naučte se používat QR kódy pro marketing. Restaurace, vizitky, balení, akce — s bezplatným QR generátorem.",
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
        <h1 style={s.h1}>Marketing s QR Kódy: Kompletní Strategický Průvodce 2026</h1>
        <p style={s.meta}>Prosinec 2026 · 8 min čtení</p>

        <p style={s.p}>QR kódy prošly od novinky k nezbytnosti během pandemie a v roce 2026 jsou standardní součástí marketingové sady. Každá kamera chytrého telefonu je čte nativně — není potřeba aplikace. Toto okamžité propojení fyzického a digitálního světa činí QR kódy jedinečně silnými pro firmy. V České republice se QR kódy rozšířily masivně — od restaurací v Praze po výrobní podniky v Brně.</p>
        <h2 style={s.h2}>Restaurace a kavárny</h2>
        <p style={s.p}>Digitální menu přes QR kódy snižují náklady na tisk, umožňují okamžité aktualizace a dávají přístup ve více jazycích pro turisty. Umístěte QR kód na každý stůl s odkazem na menu nebo Google recenze. Po jídle může druhý QR kód na účtence odkazovat na věrnostní program. Vytvořte je s <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Code Generator</Link> za 10 sekund. Pro české restaurace je to ideální řešení — zvláště v turistických oblastech jako Praha, Český Krumlov nebo Karlovy Vary.</p>
        <h2 style={s.h2}>Vizitky a networking</h2>
        <p style={s.p}>QR kód na vizitce eliminuje ruční zadávání kontaktů. Propojte ho s vCard, aby skener okamžitě uložil jméno, telefon, e-mail a web. Ještě lépe: propojte s portfoliem, LinkedIn profilem nebo Calendly stránkou pro rezervaci. Ten, kdo naskenuje, přejde od setkání k plánování follow-upu jedním tapnutím.</p>
        <h2 style={s.h2}>Balení produktů</h2>
        <p style={s.p}>E-commerce značky a spotřební produkty používají QR kódy na obalech pro post-nákupní hodnotu: návody k sestavení, how-to videa, registrace záruky, odkazy pro opětovnou objednávku nebo informace o recyklaci. Každé naskenování je kontaktní bod, který prohlubuje vztah se zákazníkem. Pro české výrobce je to jednoduchý způsob přidání digitální hodnoty k fyzickému produktu.</p>
        <h2 style={s.h2}>Akce a konference</h2>
        <p style={s.p}>Organizátoři akcí používají QR kódy pro check-in (sken vstupenky, přeskočení fronty), zpětnou vazbu (sken na konci přednášky), networking (sken badge řečníka pro bio a slajdy) a aktivace sponzorů. Pro veletržní stánky QR kód odkazující na formulář pro sběr kontaktů nahrazuje misku s vizitkami — a data jdou přímo do CRM.</p>
        <h2 style={s.h2}>Nemovitosti</h2>
        <p style={s.p}>QR kódy na cedulích Na Prodej, letácích a Open House materiálech odkazují na virtuální prohlídky, půdorysy, ceny a kontaktní formuláře. Kolemjdoucí skenují bez zastavení, prohlédnou si nabídku na telefonu a rezervují prohlídku — vše z chodníku. Pro realitní makléře v Čechách je každé naskenování kvalifikovaný kontakt.</p>
        <h2 style={s.h2}>Osvědčené postupy designu</h2>
        <p style={s.p}>Velikost je důležitá — minimálně 2×2 cm pro spolehlivé skenování. Přidejte krátkou výzvu k akci: &quot;Naskenujte pro menu&quot;, &quot;Naskenujte pro rezervaci&quot;, &quot;Naskenujte pro 10% slevu&quot;. Otestujte každý QR kód na více zařízeních před tiskem. Použijte URL zkracovač, pokud se cíl může změnit. A vždy odkazujte na mobilně optimalizovanou stránku.</p>
        <h2 style={s.h2}>Vytvořte QR kódy zdarma</h2>
        <p style={s.p}><Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Code Generator</Link> vytváří QR kódy ve vysokém rozlišení za sekundy. Stáhněte jako PNG pro digitální použití nebo SVG pro tisk — SVG se škáluje na jakoukoli velikost bez ztráty kvality. Bez účtu, bez vodoznaků. Doplňte o <Link href="/tools/barcode-generator" style={{ color: "#0D9488" }}>Barcode Generator</Link> pro produktový inventář.</p>

        <Link href="/tools/qr-code-generator" style={s.cta}>Vytvořte QR Kódy Zdarma →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
