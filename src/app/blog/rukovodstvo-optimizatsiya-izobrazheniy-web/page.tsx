import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Полное руководство по оптимизации изображений для веба (2026)",
  description: "Как оптимизировать изображения для быстрых сайтов. Сжатие, изменение размера, конвертация форматов — бесплатными инструментами.",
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
        <h1 style={s.h1}>Полное руководство по оптимизации изображений для веба (2026)</h1>
        <p style={s.meta}>Декабрь 2026 · 7 мин чтения</p>

        <h2 style={s.h2}>Почему оптимизация важна</h2>
        <p style={s.p}>Изображения составляют более 50% общего веса средней веб-страницы. Неоптимизированные изображения — причина номер один медленной загрузки сайтов, низких позиций в Google и высокого показателя отказов. Google использует Core Web Vitals как фактор ранжирования, и время загрузки крупнейшего видимого элемента напрямую влияет на позицию в поиске.</p>

        <h2 style={s.h2}>Шаг 1: Сжатие</h2>
        <p style={s.p}><Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link> удаляет ненужные метаданные и оптимизирует цветовые данные, сохраняя визуальное качество. Большинство фотографий можно сжать на 60-80% без заметной потери качества. Пакетная обработка позволяет сжимать целые папки за раз.</p>

        <h2 style={s.h2}>Шаг 2: Правильный размер</h2>
        <p style={s.p}><Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link> масштабирует изображения до точных размеров с сохранением пропорций. Для блогов оптимальна ширина 1200 пикселей. Для миниатюр — 400×400 пикселей.</p>

        <h2 style={s.h2}>Шаг 3: Выбор формата</h2>
        <p style={s.p}>JPEG лучше для фотографий. PNG — для графики с прозрачностью. WebP даёт файлы на 25-30% меньше при сопоставимом качестве. <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Image Format Converter</Link> конвертирует между форматами без потери качества.</p>

        <p style={s.p}>Фотографии с iPhone в формате HEIC нужно конвертировать — <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>HEIC to JPG Converter</Link> делает это в один клик. <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Background Remover</Link> создаёт чистые изображения товаров с прозрачным фоном.</p>


        <Link href="/tools/image-compressor" style={s.cta}>Сжать изображения бесплатно →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
