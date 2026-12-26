import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "دليل أمان كلمات المرور: كيف تحمي حساباتك في 2026",
  description: "تعلّم كيف تنشئ كلمات مرور قوية وتحمي حساباتك. مولّد كلمات مرور مجاني ونصائح أمان.",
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
        <h1 style={s.h1}>دليل أمان كلمات المرور: كيف تحمي حساباتك في 2026</h1>
        <p style={s.meta}>ديسمبر 2026 · 8 دقائق قراءة</p>

        <h2 style={s.h2}>الوضع الأمني الحالي</h2>
        <p style={s.p}>في 2026، يدير الشخص العادي أكثر من 100 حساب إلكتروني. البريد، البنك، وسائل التواصل، التسوق — كل حساب هو نقطة دخول محتملة للقراصنة. تم تسريب أكثر من 6 مليارات سجل في العام الماضي، وأكثر طرق الهجوم شيوعاً لا تزال الأبسط: كلمات المرور الضعيفة أو المُعاد استخدامها.</p>

        <h2 style={s.h2}>ما يجعل كلمة المرور قوية</h2>
        <p style={s.p}>أكثر كلمات المرور شيوعاً لا تزال "123456" و"password". تُخترق في أقل من ثانية. كلمة المرور القوية تتميز بـ: الطول (16 حرفاً على الأقل)، العشوائية (لا كلمات قاموسية)، والتفرّد (لا إعادة استخدام). <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>مولّد كلمات المرور</Link> ينشئ كلمات مرور تستوفي هذه المعايير فوراً. استخدم مدير كلمات مرور مثل Bitwarden (مجاني) واحفظ كلمة مرور رئيسية واحدة فقط.</p>

        <h2 style={s.h2}>التحقق الثنائي ومفاتيح المرور</h2>
        <p style={s.p}>حتى أقوى كلمة مرور يمكن أن تُخترق إذا تعرّض الخدمة نفسها للاختراق. التحقق الثنائي (2FA) يضيف طبقة ثانية: تطبيق مصادقة أو مفتاح أمان أو رسالة نصية. فعّله على كل حساب يدعمه. مفاتيح المرور (Passkeys) هي مستقبل الأمان — مفاتيح تشفير مخزّنة على جهازك تُصادق باستخدام البصمة أو التعرف على الوجه. لا يمكن اصطيادها أو إعادة استخدامها.</p>

        <h2 style={s.h2}>ماذا تفعل بعد تسريب البيانات</h2>
        <p style={s.p}>إذا أعلنت خدمة عن تسريب بيانات، تصرّف فوراً: غيّر كلمة مرورك بـ<Link href="/tools/password-generator" style={{ color: "#0D9488" }}>مولّد كلمات المرور</Link>. إذا استخدمت نفس كلمة المرور في مكان آخر، غيّرها في كل مكان. فعّل التحقق الثنائي. تحقق من haveibeenpwned.com. <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>تشفير النصوص</Link> يحمي نصوصك الحساسة بتشفير AES-256.</p>

        <Link href="/tools/password-generator" style={s.cta}>أنشئ كلمة مرور قوية مجاناً →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
