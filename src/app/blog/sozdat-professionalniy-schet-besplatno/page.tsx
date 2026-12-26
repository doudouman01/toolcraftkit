import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Как создать профессиональный счёт за 5 минут (бесплатно)",
  description: "Пошаговое руководство по созданию профессиональных счетов бесплатно. Добавьте логотип, распишите услуги и экспортируйте в PDF.",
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
        <h1 style={s.h1}>Как создать профессиональный счёт за 5 минут (бесплатно)</h1>
        <p style={s.meta}>Декабрь 2026 · 6 мин чтения</p>

        <h2 style={s.h2}>Зачем нужен профессиональный счёт</h2>
        <p style={s.p}>Профессиональный счёт — это не просто запрос на оплату, это демонстрация серьёзного отношения к бизнесу. Клиенты, получающие аккуратные счета, платят быстрее и больше доверяют. Для российских фрилансеров и самозанятых правильно оформленный счёт упрощает работу с налоговой отчётностью.</p>

        <h2 style={s.h2}>Что должно быть в каждом счёте</h2>
        <p style={s.p}>Обязательные элементы: название компании и контакты, имя и адрес клиента, уникальный номер счёта, дата выставления и срок оплаты, детализированный список услуг с количеством и расценками, итоговая сумма с учётом налогов, способы оплаты.</p>

        <h2 style={s.h2}>Пошаговый процесс создания</h2>
        <p style={s.p}>Откройте <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>бесплатный генератор счетов</Link> — регистрация не нужна, установка ПО не требуется. Инструмент работает в браузере и обрабатывает всё локально на вашем устройстве. Финансовые данные никогда не отправляются на внешние серверы.</p>

        <p style={s.p}>Введите данные компании, загрузите логотип, добавьте информацию о клиенте. Перечислите каждую услугу отдельной строкой — описание, количество и цена за единицу. Установите срок оплаты. Нажмите экспорт и скачайте счёт в формате PDF.</p>

        <h2 style={s.h2}>Советы для быстрой оплаты</h2>
        <p style={s.p}>Отправляйте счёт сразу после завершения работы. Включите краткую благодарственную записку. Напоминайте о сроке оплаты вежливо. Дополните счета <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>шаблоном договора</Link> и объедините документы с помощью <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link>.</p>


        <Link href="/tools/invoice-generator" style={s.cta}>Создать счёт бесплатно →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
