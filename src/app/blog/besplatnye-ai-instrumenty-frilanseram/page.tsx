import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "10 бесплатных ИИ-инструментов для фрилансеров в 2026 году",
  description: "10 бесплатных ИИ-инструментов, экономящих фрилансерам часы еженедельно. Написание текстов, счета, редактирование изображений.",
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
        <h1 style={s.h1}>10 бесплатных ИИ-инструментов для фрилансеров в 2026 году</h1>
        <p style={s.meta}>Декабрь 2026 · 8 мин чтения</p>

        <h2 style={s.h2}>Почему фрилансерам нужен ИИ</h2>
        <p style={s.p}>Фриланс в 2026 году означает выполнение всех ролей одновременно — писатель, дизайнер, бухгалтер, маркетолог и менеджер проектов. Хорошая новость: инструменты на базе ИИ теперь справляются с рутинной частью каждой из этих ролей, освобождая вас для творческой работы, за которую клиенты платят. Вот 10 бесплатных инструментов, не требующих подписки.</p>

        <h2 style={s.h2}>1-3: Инструменты для контента и счетов</h2>
        <p style={s.p}><Link href="/tools/ai-content-rewriter" style={{ color: "#0D9488" }}>AI Content Rewriter</Link> берёт ваш черновик и предлагает более чистые формулировки, лаконичные предложения и удачные слова. Он не заменяет ваш стиль — он делает его острее. Используйте после первого черновика, чтобы сократить время редактирования вдвое.</p>

        <p style={s.p}><Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>AI Prompt Generator</Link> помогает создавать структурированные промпты для любой задачи. <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Invoice Generator</Link> создаёт профессиональные счета за секунды — добавьте логотип, распишите услуги и экспортируйте в PDF.</p>

        <h2 style={s.h2}>4-7: Изображения, безопасность, PDF и резюме</h2>
        <p style={s.p}><Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link> уменьшает размер файлов до 80% без видимой потери качества. <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link> создаёт надёжные уникальные пароли для каждого аккаунта. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Code Generator</Link> превращает любой URL в сканируемый код для визиток.</p>

        <p style={s.p}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> объединяет несколько документов в один PDF. <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Resume Builder</Link> создаёт профессиональные резюме, совместимые с ATS-системами.</p>

        <h2 style={s.h2}>8-10: Сравнение текстов и ИИ-раскрытие</h2>
        <p style={s.p}><Link href="/tools/text-compare" style={{ color: "#0D9488" }}>Text Compare</Link> выделяет каждое отличие между двумя версиями документа. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>AI Disclosure Generator</Link> создаёт прозрачные заявления об использовании ИИ в вашей работе.</p>

        <h2 style={s.h2}>Почему бесплатные инструменты важны</h2>
        <p style={s.p}>Подписки накапливаются быстро. Инструмент за 500 рублей в месяц тут, сервис за 1000 рублей там — и вот уже накладные расходы съедают вашу маржу. Бесплатные инструменты без регистрации позволяют работать эффективно без ежемесячного бремени. Каждый сэкономленный рубль остаётся в вашем кармане.</p>


        <Link href="/tools/invoice-generator" style={s.cta}>Создать счёт бесплатно →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
