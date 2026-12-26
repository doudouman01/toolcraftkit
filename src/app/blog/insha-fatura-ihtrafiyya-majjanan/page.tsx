import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "كيف تنشئ فاتورة احترافية في 5 دقائق (مجاناً)",
  description: "دليل خطوة بخطوة لإنشاء فواتير احترافية مجاناً. أضف شعارك وتفاصيل الخدمات وصدّر كـ PDF.",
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
        <h1 style={s.h1}>كيف تنشئ فاتورة احترافية في 5 دقائق (مجاناً)</h1>
        <p style={s.meta}>ديسمبر 2026 · 8 دقائق قراءة</p>

        <h2 style={s.h2}>أهمية الفاتورة الاحترافية</h2>
        <p style={s.p}>الفاتورة الاحترافية لا تطلب الدفع فحسب — بل تُوصل رسالة بأنك جدّي في عملك. العملاء الذين يتلقون فواتير منظمة يدفعون أسرع ويثقون بك أكثر. معظم برامج الفواتير تفرض رسوماً شهرية، لكن بالأدوات المجانية يمكنك إنشاء فاتورة احترافية في أقل من 5 دقائق.</p>

        <h2 style={s.h2}>العناصر الأساسية والخطوات</h2>
        <p style={s.p}>يجب أن تتضمن فاتورتك: اسم النشاط التجاري ومعلومات الاتصال، اسم العميل وعنوانه، رقم فاتورة فريد، تاريخ الإصدار وموعد الاستحقاق، قائمة تفصيلية بالخدمات مع الكميات والأسعار، المبلغ الإجمالي شاملاً الضرائب، وطرق الدفع المقبولة. افتح <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>مولّد الفواتير المجاني</Link> — لا حاجة لحساب ولا تحميل برامج. أدخل بيانات نشاطك وارفع شعارك — الشعار هو الفرق الأكبر بين الفاتورة الهاوية والاحترافية.</p>

        <h2 style={s.h2}>تفصيل الخدمات وشروط الدفع</h2>
        <p style={s.p}>أدرج كل خدمة كبند منفصل مع وصف وكمية وسعر الوحدة. كن محدداً — "تصميم ويب" أقل وضوحاً من "تصميم الصفحة الرئيسية (سطح مكتب + جوال متجاوب)". اختر موعد الاستحقاق — صافي 15 أو صافي 30 يوماً هما الأكثر شيوعاً. أضف طرق الدفع المفضلة: تحويل بنكي، PayPal، أو بطاقة ائتمان. تعليمات الدفع الواضحة تقلل الاحتكاك بين استلام الفاتورة والحصول على المبلغ.</p>

        <h2 style={s.h2}>نصائح للحصول على المدفوعات بشكل أسرع</h2>
        <p style={s.p}>أرسل الفواتير فور تسليم العمل. كلما انتظرت أكثر، انخفضت الأولوية. أضف ملاحظة شكر مع الفاتورة. تابع بلباقة في يوم الاستحقاق. للعملاء الدائمين، حدد جدول فوترة شهري ثابت. استخدم <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>مولّد قوالب العقود</Link> لتوثيق الاتفاقيات قبل البدء، و<Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>رمز QR</Link> لربط صفحة الدفع بالفواتير المطبوعة.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>أنشئ فاتورتك المجانية الآن →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
