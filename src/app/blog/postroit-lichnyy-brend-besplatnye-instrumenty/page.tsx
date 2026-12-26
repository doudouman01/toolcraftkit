import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Как построить личный бренд онлайн с бесплатными инструментами (2026)",
  description: "Создайте личный бренд бесплатно — логотип, QR-коды, подпись для email, резюме и контент для соцсетей. Без навыков дизайна.",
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
        <h1 style={s.h1}>Как построить личный бренд онлайн с бесплатными инструментами (2026)</h1>
        <p style={s.meta}>Декабрь 2026 · 8 мин чтения</p>

        <h2 style={s.h2}>Почему личный бренд важен</h2>
        <p style={s.p}>Ваш личный бренд — это то, что люди находят, когда ищут ваше имя. В 2026 году рекрутеры, клиенты и партнёры гуглят вас перед тем, как связаться. Создание профессионального онлайн-присутствия не требует дизайнера, разработчика или маркетингового бюджета.</p>

        <h2 style={s.h2}>Шаги 1-3: Email-подпись, фавикон и визуальный контент</h2>
        <p style={s.p}><Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>Email Signature Generator</Link> создаёт HTML-подписи для Gmail и Outlook. <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>Favicon Generator</Link> создаёт иконки всех размеров. <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>Color Palette Generator</Link> определит ваши фирменные цвета.</p>

        <h2 style={s.h2}>Шаги 4-6: Фото, резюме и QR-коды</h2>
        <p style={s.p}><Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link> создаст фото нужного размера для каждой платформы. <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Background Remover</Link> сделает чистый фон. <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Resume Builder</Link> создаст ATS-совместимое резюме.</p>

        <p style={s.p}><Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR-код</Link> на визитке — ссылка на портфолио, LinkedIn или страницу записи.</p>

        <h2 style={s.h2}>Шаги 7-8: Контент и цифровая подпись</h2>
        <p style={s.p}><Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Hashtag Generator</Link> подберёт хештеги. <Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>AI Prompt Generator</Link> поможет с идеями. <Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>Signature Generator</Link> создаст профессиональную цифровую подпись для договоров.</p>

        <p style={s.p}>Последовательность — это стратегия. Одни цвета, одно фото, один формат имени, один профессиональный тон — на каждой платформе, в каждом документе.</p>


        <Link href="/tools/email-signature-generator" style={s.cta}>Создать подпись для email →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
