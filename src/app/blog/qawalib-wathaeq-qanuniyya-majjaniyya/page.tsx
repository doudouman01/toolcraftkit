import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 نماذج وثائق قانونية مجانية يحتاجها كل مشروع صغير",
  description: "أنشئ سياسة خصوصية وشروط استخدام واتفاقية سرية ومزيداً — مجاناً وفي دقائق.",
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
        <h1 style={s.h1}>7 نماذج وثائق قانونية مجانية يحتاجها كل مشروع صغير</h1>
        <p style={s.meta}>ديسمبر 2026 · 8 دقائق قراءة</p>

        <h2 style={s.h2}>لماذا تحتاج وثائق قانونية</h2>
        <p style={s.p}>تشغيل مشروع بدون وثائق قانونية مناسبة يشبه القيادة بدون تأمين — كل شيء يبدو طبيعياً حتى تقع مشكلة. المحامي المتخصص يكلّف آلاف الدولارات، لكن مولّدات الوثائق المجانية تُنتج نماذج احترافية وقابلة للتخصيص في دقائق.</p>

        <h2 style={s.h2}>1-3: سياسة الخصوصية وشروط الاستخدام واتفاقية السرية</h2>
        <p style={s.p}>إذا كان موقعك يجمع بيانات شخصية، فأنت ملزم قانونياً بسياسة خصوصية. <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>مولّد سياسة الخصوصية</Link> ينشئ سياسة شاملة في دقيقتين. <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>مولّد شروط الاستخدام</Link> يحدد قواعد التعامل مع المستخدمين. <Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>مولّد اتفاقية السرية</Link> يحمي معلوماتك السرية عند مشاركتها مع شركاء أو متعاقدين.</p>

        <h2 style={s.h2}>4-5: إخلاء المسؤولية وطلبات GDPR</h2>
        <p style={s.p}><Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>مولّد إخلاء المسؤولية</Link> يغطي الإخلاءات العامة وإفصاحات الشراكة والإخلاءات الطبية والمالية. إذا كنت تتعامل مع عملاء أوروبيين، <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>مولّد طلبات GDPR</Link> يُنشئ نماذج استجابة تضمن الامتثال للقانون الأوروبي.</p>

        <h2 style={s.h2}>6-7: قوالب العقود وإفصاح الذكاء الاصطناعي</h2>
        <p style={s.p}><Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>مولّد قوالب العقود</Link> ينشئ عقود الخدمات والمشاريع بنطاق عمل واضح وشروط دفع ومواعيد نهائية. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>مولّد إفصاح AI</Link> ينشئ بيانات شفافة حول استخدام الذكاء الاصطناعي في عملك. استشر محامياً في حالات: النزاعات المعقدة حول الملكية الفكرية، قضايا التوظيف، العقود الدولية، أو أي موقف يبرر فيه الحجم المالي المراجعة المتخصصة.</p>

        <Link href="/tools/privacy-policy-generator" style={s.cta}>أنشئ سياسة خصوصيتك مجاناً →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
