import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QR-код маркетинг: полное руководство по стратегии на 2026 год",
  description: "Как использовать QR-коды для маркетинга. Рестораны, визитки, упаковка, мероприятия — с бесплатным генератором QR-кодов.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← Вернуться в Блог</Link>
        <h1 style={s.h1}>QR-код маркетинг: полное руководство по стратегии на 2026 год</h1>
        <p style={s.meta}>Декабрь 2026 · 8 мин чтения</p>

        <h2 style={s.h2}>Почему QR-коды работают в 2026 году</h2>
        <p style={s.p}>Барьер принятия исчез. Все знают, как сканировать QR-код. В России QR-коды стали привычными через СБП, электронные чеки и меню ресторанов. Мгновенный переход от физического к цифровому делает QR-коды уникально мощным маркетинговым инструментом.</p>

        <h2 style={s.h2}>Кейсы: рестораны, визитки, упаковка</h2>
        <p style={s.p}>Цифровые меню через QR-коды снижают расходы на печать и позволяют мгновенно обновлять блюда и цены. Создайте QR-код с помощью <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Code Generator</Link> за 10 секунд.</p>

        <p style={s.p}>QR-код на визитке избавляет от ручного ввода контактов. QR-коды на упаковке предоставляют инструкции, видео, гарантийную регистрацию или ссылки для повторного заказа.</p>

        <h2 style={s.h2}>Кейсы: мероприятия и недвижимость</h2>
        <p style={s.p}>Организаторы используют QR-коды для регистрации, обратной связи и нетворкинга. QR-коды на вывесках недвижимости ведут к виртуальным турам, планировкам и формам заявок.</p>

        <h2 style={s.h2}>Лучшие практики дизайна QR-кодов</h2>
        <p style={s.p}>Размер не менее 2×2 см. Добавьте призыв к действию: &quot;Сканируйте для меню&quot;. Тестируйте на нескольких устройствах перед печатью. Создавайте QR-коды высокого разрешения — PNG для цифры, SVG для печати. <Link href="/tools/barcode-generator" style={{ color: "#0D9488" }}>Barcode Generator</Link> дополнит систему для учёта товаров.</p>


        <Link href="/tools/qr-code-generator" style={s.cta}>Создать QR-код бесплатно →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
