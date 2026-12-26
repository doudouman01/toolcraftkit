import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "كيف تبني علامتك الشخصية على الإنترنت بأدوات مجانية (2026)",
  description: "ابنِ علامتك الشخصية بأدوات مجانية — توقيع بريد، أيقونة موقع، رموز QR، سيرة ذاتية ومحتوى.",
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
        <h1 style={s.h1}>كيف تبني علامتك الشخصية على الإنترنت بأدوات مجانية (2026)</h1>
        <p style={s.meta}>ديسمبر 2026 · 8 دقائق قراءة</p>

        <h2 style={s.h2}>لماذا العلامة الشخصية مهمة</h2>
        <p style={s.p}>علامتك الشخصية هي ما يجده الناس عند البحث عن اسمك. في 2026، مديرو التوظيف والعملاء والمتعاونون جميعهم يبحثون عنك قبل التواصل. في العالم العربي، تتزايد أهمية الحضور الرقمي المهني على LinkedIn وTwitter والمدونات الشخصية. بناء حضور إلكتروني احترافي لا يتطلب مصمماً أو ميزانية تسويقية.</p>

        <h2 style={s.h2}>توقيع البريد والأيقونة والهوية البصرية</h2>
        <p style={s.p}><Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>مولّد توقيع البريد</Link> ينشئ توقيعات HTML تعمل في Gmail وOutlook وApple Mail. <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>مولّد الأيقونات</Link> ينشئ كل أحجام الأيقونات التي يحتاجها موقعك من صورة واحدة. <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>مولّد لوحة الألوان</Link> يحدد ألوان علامتك — اختر 2-3 ألوان واستخدمها في كل مكان.</p>

        <h2 style={s.h2}>صور الملف الشخصي والسيرة الذاتية ورموز QR</h2>
        <p style={s.p}><Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>أداة تغيير حجم الصور</Link> تضبط صورتك لكل منصة. <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>مزيل الخلفية</Link> ينشئ صورة شخصية بخلفية شفافة نظيفة. <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>منشئ السيرة الذاتية</Link> يصنع سيراً متوافقة مع ATS. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>رمز QR</Link> على بطاقة العمل يربط بملفك أو حسابك على LinkedIn.</p>

        <h2 style={s.h2}>محتوى وسائل التواصل والاتساق</h2>
        <p style={s.p}><Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>مولّد الهاشتاغات</Link> يجد الهاشتاغات المناسبة لمجالك. <Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>مولّد الأوامر الذكية</Link> يساعد في استلهام أفكار المحتوى. <Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>مولّد التوقيع</Link> ينشئ توقيعاً رقمياً احترافياً للعقود والمقترحات. مفتاح العلامة الشخصية ليس البهرجة — بل الاتساق. نفس الألوان، نفس الصورة، نفس النبرة المهنية على كل منصة. هذه الأدوات المجانية تجعل هذا الاتساق ممكناً بدون إنفاق.</p>

        <Link href="/tools/email-signature-generator" style={s.cta}>أنشئ توقيع بريدك مجاناً →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
