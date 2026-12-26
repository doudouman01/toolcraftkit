import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "دليل PDF الشامل: دمج وتقسيم وتحويل وضغط",
  description: "تعلّم كيفية دمج وتقسيم وضغط وتحويل ملفات PDF بأدوات مجانية. معالجة آمنة في المتصفح.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← العودة إلى المدونة</Link>
        <h1 style={s.h1}>دليل PDF الشامل: دمج وتقسيم وتحويل وضغط</h1>
        <p style={s.meta}>ديسمبر 2026 · 8 دقائق قراءة</p>

        <h2 style={s.h2}>لماذا العمل مع PDF صعب</h2>
        <p style={s.p}>PDF هو صيغة المستندات العالمية — العقود والفواتير والتقارير والعروض التقديمية كلها ملفات PDF. لكن تحريرها صعب، وأحجامها كبيرة أحياناً، ودمج الصفحات أو استخراجها يتطلب عادةً برامج مكلفة. هذا الدليل يوضح كيفية التعامل مع كل مهمة PDF شائعة باستخدام أدوات مجانية تعمل في المتصفح وتحافظ على خصوصية مستنداتك.</p>

        <h2 style={s.h2}>الدمج والتقسيم</h2>
        <p style={s.p}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>دمج PDF</Link> يجمع ملفات متعددة في ملف واحد. اسحب الملفات وأفلتها، أعد ترتيبها، وحمّل الملف المدمج. كل المعالجة في متصفحك — مستنداتك لا تغادر جهازك أبداً. <Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>تقسيم PDF</Link> يتيح استخراج صفحات محددة أو نطاقات صفحات وحفظها كملفات منفصلة.</p>

        <h2 style={s.h2}>الضغط والتحويل</h2>
        <p style={s.p}><Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>ضاغط PDF</Link> يقلّل أحجام الملفات بتحسين الصور المضمّنة. مستند 20 ميجابايت يمكن أن ينكمش إلى 3 ميجابايت. <Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>تحويل PDF إلى Word</Link> يحافظ على التنسيق والجداول. <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>تحويل Word إلى PDF</Link> ضروري للمستندات النهائية. <Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>تحويل الصور إلى PDF</Link> و<Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>تحويل النصوص إلى PDF</Link> يحوّلان محتواك إلى ملفات PDF منظمة.</p>

        <h2 style={s.h2}>الأمان: أهمية المعالجة في المتصفح</h2>
        <p style={s.p}>معظم أدوات PDF عبر الإنترنت ترفع ملفاتك لخوادمها. هذا يعني أن عقودك السرية وبياناتك المالية تنتقل عبر الإنترنت وتُخزّن على خوادم طرف ثالث. أدواتنا تعالج كل شيء محلياً في متصفحك باستخدام مكتبة pdf-lib. ملفاتك لا تغادر جهازك أبداً، وهذا مهم بشكل خاص عند التعامل مع مستندات حساسة.</p>

        <Link href="/tools/pdf-merge" style={s.cta}>ادمج ملفات PDF مجاناً →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
