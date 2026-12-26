import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Руководство по PDF: объединение, разделение, конвертация и сжатие",
  description: "Освойте работу с PDF бесплатно. Объединяйте, разделяйте, сжимайте и конвертируйте PDF в браузере — безопасно и быстро.",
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
        <h1 style={s.h1}>Руководство по PDF: объединение, разделение, конвертация и сжатие</h1>
        <p style={s.meta}>Декабрь 2026 · 7 мин чтения</p>

        <h2 style={s.h2}>Работа с PDF без дорогого ПО</h2>
        <p style={s.p}>PDF — универсальный формат для договоров, счетов, отчётов и форм. Но работать с ними сложно: редактировать нельзя, они часто слишком большие для email, а объединение или извлечение страниц обычно требует платного ПО.</p>

        <h2 style={s.h2}>Объединение и разделение</h2>
        <p style={s.p}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> — перетащите файлы, измените порядок и скачайте объединённый PDF. Всё обрабатывается в браузере — документы не покидают ваше устройство.</p>

        <p style={s.p}><Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>PDF Split</Link> извлекает отдельные страницы или диапазоны. <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>PDF Compressor</Link> уменьшает размер файлов, оптимизируя встроенные изображения. Скан на 20 МБ может сжаться до 3 МБ.</p>

        <h2 style={s.h2}>Конвертация</h2>
        <p style={s.p}><Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF to Word Converter</Link> сохраняет форматирование, таблицы и изображения. <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word to PDF Converter</Link> создаёт PDF из документов Word.</p>

        <p style={s.p}><Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Image to PDF Converter</Link> превращает фотографии документов в PDF. <Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>Text to PDF Converter</Link> создаёт PDF из текста. <Link href="/tools/markdown-to-pdf" style={{ color: "#0D9488" }}>Markdown to PDF Converter</Link> конвертирует файлы .md.</p>

        <h2 style={s.h2}>Безопасность: почему браузерные инструменты лучше</h2>
        <p style={s.p}>Большинство онлайн-сервисов загружают ваши файлы на свои серверы. Наши инструменты обрабатывают всё локально в браузере с помощью библиотеки pdf-lib. Ваши файлы никогда не покидают устройство — это критически важно для конфиденциальных документов.</p>


        <Link href="/tools/pdf-merge" style={s.cta}>Объединить PDF бесплатно →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
