import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 бесплатных юридических шаблонов для малого бизнеса",
  description: "Создайте юридические документы для бизнеса бесплатно — политику конфиденциальности, пользовательское соглашение, NDA и другие.",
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
        <h1 style={s.h1}>7 бесплатных юридических шаблонов для малого бизнеса</h1>
        <p style={s.meta}>Декабрь 2026 · 7 мин чтения</p>

        <h2 style={s.h2}>Зачем нужны юридические документы</h2>
        <p style={s.p}>Вести малый бизнес без юридических документов — это как водить машину без страховки. В России закон о персональных данных (152-ФЗ) обязывает сайты, собирающие личные данные, иметь политику конфиденциальности. Штрафы за несоблюдение растут каждый год.</p>

        <h2 style={s.h2}>1-3: Политика конфиденциальности, Пользовательское соглашение, NDA</h2>
        <p style={s.p}><Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Privacy Policy Generator</Link> создаёт политику с учётом GDPR и российского законодательства. <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>Terms of Service Generator</Link> устанавливает правила использования вашего сервиса.</p>

        <p style={s.p}><Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>NDA Generator</Link> защищает конфиденциальную информацию при работе с подрядчиками и партнёрами. Особенно важен для фрилансеров и агентств.</p>

        <h2 style={s.h2}>4-7: Дисклеймер, GDPR, Договор и ИИ-раскрытие</h2>
        <p style={s.p}><Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Legal Disclaimer Generator</Link> защищает от ответственности при предоставлении информации. <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>GDPR Request Generator</Link> создаёт шаблоны ответов на запросы данных.</p>

        <p style={s.p}><Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Contract Template Generator</Link> создаёт договоры подряда и соглашения об оказании услуг. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>AI Disclosure Generator</Link> обеспечивает прозрачность использования ИИ.</p>

        <h2 style={s.h2}>Когда обращаться к юристу</h2>
        <p style={s.p}>Бесплатные генераторы юридических документов — отличная отправная точка, но не замена юридической консультации. Обращайтесь к юристу при сложных вопросах интеллектуальной собственности, трудовых спорах, значительных рисках ответственности или международных контрактах.</p>


        <Link href="/tools/privacy-policy-generator" style={s.cta}>Создать политику конфиденциальности →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
