import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jak Vytvořit Profesionální Fakturu za 5 Minut (Zdarma)",
  description: "Návod krok za krokem na tvorbu profesionálních faktur zdarma. Logo, služby, export PDF — bez softwaru.",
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
        <h1 style={s.h1}>Jak Vytvořit Profesionální Fakturu za 5 Minut (Zdarma)</h1>
        <p style={s.meta}>Prosinec 2026 · 6 min čtení</p>

        <p style={s.p}>Profesionální faktura dělá mnohem víc než jen žádá o platbu — komunikuje, že berete své podnikání vážně. Klienti, kteří dostávají čisté, dobře formátované faktury, platí rychleji, více vám důvěřují a s větší pravděpodobností si vás najdou znovu. Problém je, že většina fakturačního softwaru účtuje měsíční poplatky za funkce, které většina lidí nikdy nepoužije. Zde je návod, jak vytvořit profesionální fakturu za méně než 5 minut, zcela zdarma.</p>
        <h2 style={s.h2}>Co potřebuje každá faktura</h2>
        <p style={s.p}>Než začnete, ujistěte se, že vaše faktura obsahuje základní prvky: název firmy a kontaktní údaje, jméno a adresu klienta, unikátní číslo faktury, datum vystavení a splatnosti, rozpis služeb nebo produktů s množstvím a cenami, celkovou částku včetně DPH a přijímané způsoby platby. V České republice nezapomeňte na IČO, DIČ (pokud jste plátce DPH) a číslo bankovního účtu.</p>
        <h2 style={s.h2}>Krok 1: Otevřete Invoice Generator</h2>
        <p style={s.p}>Přejděte na <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>bezplatný Invoice Generator</Link> — není vyžadován účet ani instalace softwaru. Nástroj se otevře v prohlížeči a vše zpracovává lokálně na vašem zařízení. Vaše finanční údaje se nikdy nedostanou na externí servery.</p>
        <h2 style={s.h2}>Krok 2: Přidejte firemní údaje</h2>
        <p style={s.p}>Zadejte název firmy, adresu, e-mail a telefonní číslo. Pokud máte logo, nahrajte ho — to je jediný největší rozdíl mezi amatérskou a profesionální fakturou. Logo okamžitě vytváří důvěryhodnost a rozpoznatelnost značky.</p>
        <h2 style={s.h2}>Krok 3: Rozpište služby</h2>
        <p style={s.p}>Uveďte každou službu jako samostatnou položku s popisem, množstvím a jednotkovou cenou. Buďte konkrétní — &quot;Tvorba webu&quot; je méně jasné než &quot;Design hlavní stránky (desktop + mobilní responsivní)&quot;. Konkrétní položky snižují zpětné dotazy a demonstrují hodnotu, kterou jste dodali.</p>
        <h2 style={s.h2}>Krok 4: Nastavte platební podmínky</h2>
        <p style={s.p}>Zvolte datum splatnosti — 14 dní nebo 30 dní jsou nejběžnější pro české freelancery a malé firmy. Přidejte přijímané platební metody: bankovní převod (v Čechách nejčastější), PayPal nebo kartou. Jasné platební pokyny snižují tření mezi přijetím faktury a skutečným zaplacením.</p>
        <h2 style={s.h2}>Krok 5: Export jako PDF</h2>
        <p style={s.p}>Klikněte na export a stáhněte fakturu jako profesionální PDF. Soubor je připraven k odeslání e-mailem, tisku nebo uložení do účetnictví. Uložte kopii — konzistentní číslování faktur výrazně usnadňuje daňové přiznání.</p>
        <h2 style={s.h2}>Tipy pro rychlejší platby</h2>
        <p style={s.p}>Odesílejte faktury okamžitě po dodání práce — čím déle čekáte, tím nižší priorita. Přiložte krátké poděkování. Připomeňte zdvořile v den splatnosti, ne až po něm. Pro pravidelné klienty zvažte fixní fakturační rozvrh (1. nebo 15. každého měsíce). A vždy udržujte konzistentní design faktur — buduje důvěru prostřednictvím profesionality.</p>
        <h2 style={s.h2}>Další doplňující nástroje</h2>
        <p style={s.p}>Doplňte faktury o <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Contract Template Generator</Link> pro formalizaci dohod před zahájením práce. Použijte <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> pro spojení faktury se shrnutím projektu. A vygenerujte <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR kód</Link> s odkazem na platební stránku — přidejte ho na tištěné faktury pro okamžitou mobilní platbu. Pro české podnikatele je ideální kombinace s QR platbou přes bankovní aplikaci.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>Vytvořte Fakturu Zdarma →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
