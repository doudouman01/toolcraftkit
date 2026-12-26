import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "الدليل الشامل لتحسين الصور للويب (2026)",
  description: "تعلّم كيفية تحسين الصور لمواقع أسرع. ضغط، تغيير الحجم، تحويل الصيغ وتحسين Core Web Vitals.",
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
        <h1 style={s.h1}>الدليل الشامل لتحسين الصور للويب (2026)</h1>
        <p style={s.meta}>ديسمبر 2026 · 8 دقائق قراءة</p>

        <h2 style={s.h2}>لماذا تحسين الصور مهم</h2>
        <p style={s.p}>الصور تشكّل أكثر من 50% من حجم صفحة الويب المتوسطة. الصور غير المُحسّنة هي السبب الأول لبطء تحميل المواقع وتراجع ترتيبها في جوجل وارتفاع معدل الارتداد. جوجل تستخدم مؤشرات Core Web Vitals كعامل ترتيب، ومؤشر LCP (أكبر عنصر محتوى مرئي) يجب أن يكون 2.5 ثانية أو أقل. كل ثانية تأخير تُقلّل التحويلات بنسبة 7%.</p>

        <h2 style={s.h2}>الخطوة 1: ضغط الصور</h2>
        <p style={s.p}><Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>ضاغط الصور</Link> يستخدم خوارزميات ذكية لإزالة البيانات الوصفية غير الضرورية وتقليل بيانات الألوان مع الحفاظ على جودة الصورة. معظم الصور يمكن ضغطها بنسبة 60-80% دون فقدان ملحوظ. المعالجة الجماعية تتيح ضغط مجلدات كاملة دفعة واحدة.</p>

        <h2 style={s.h2}>الخطوات 2-3: تغيير الحجم واختيار الصيغة المناسبة</h2>
        <p style={s.p}><Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>أداة تغيير حجم الصور</Link> تضبط الأبعاد مع الحفاظ على نسبة العرض إلى الارتفاع. JPEG مثالي للصور الفوتوغرافية، PNG للرسوميات الشفافة، وWebP يوفر ملفات أصغر بـ 25-30% بجودة مماثلة. <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>محوّل صيغ الصور</Link> يتيح التحويل بين الصيغ. صور iPhone بصيغة HEIC تحتاج تحويلاً عبر <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>محوّل HEIC إلى JPG</Link>.</p>

        <h2 style={s.h2}>قائمة التحقق وسير العمل</h2>
        <p style={s.p}>قبل رفع أي صورة: هل تم ضغطها؟ هل حجمها مناسب لمنطقة العرض؟ هل الصيغة مثالية؟ هل اسم الملف وصفي؟ هل تم تعيين نص بديل alt؟ للمواقع الكبيرة: <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>ضغط</Link> ← <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>تغيير الحجم</Link> ← تحويل الصيغة ← إعادة التسمية ← الرفع. 50 صورة في أقل من 10 دقائق.</p>

        <Link href="/tools/image-compressor" style={s.cta}>اضغط صورك مجاناً →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
