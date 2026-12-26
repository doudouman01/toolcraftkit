import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 เทมเพลตเอกสารกฎหมายฟรีที่ SME ทุกรายต้องมี",
  description: "สร้างเอกสารกฎหมายที่จำเป็นสำหรับธุรกิจฟรี — นโยบายความเป็นส่วนตัว เงื่อนไขการใช้งาน NDA และอื่นๆ",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← กลับไปยังบล็อก</Link>
        <h1 style={s.h1}>7 เทมเพลตเอกสารกฎหมายฟรีที่ SME ทุกรายต้องมี</h1>
        <p style={s.meta}>ธันวาคม 2026 · 7 นาทีอ่าน</p>

        <h2 style={s.h2}>ทำไมเอกสารกฎหมายจึงจำเป็น</h2>
        <p style={s.p}>การดำเนินธุรกิจขนาดเล็กโดยไม่มีเอกสารกฎหมายที่เหมาะสมเหมือนการขับรถโดยไม่มีประกัน ทุกอย่างเรียบร้อยจนกว่าจะไม่เรียบร้อย สำหรับธุรกิจในประเทศไทย พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล (PDPA) กำหนดให้เว็บไซต์ที่เก็บข้อมูลส่วนบุคคลต้องมีนโยบายความเป็นส่วนตัว</p>

        <h2 style={s.h2}>1-3: นโยบายความเป็นส่วนตัว เงื่อนไขการใช้งาน NDA</h2>
        <p style={s.p}><Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Privacy Policy Generator</Link> สร้างนโยบายที่ครอบคลุมตามแนวปฏิบัติด้านข้อมูลของคุณ รองรับ GDPR, CCPA และ PDPA สร้างได้ใน 2 นาที</p>

        <p style={s.p}><Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>Terms of Service Generator</Link> กำหนดกฎการใช้งาน จำกัดความรับผิดชอบ และปกป้องทรัพย์สินทางปัญญา <Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>NDA Generator</Link> ปกป้องข้อมูลธุรกิจที่เป็นความลับ</p>

        <h2 style={s.h2}>4-7: Disclaimer, GDPR, สัญญา และ AI Disclosure</h2>
        <p style={s.p}><Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Legal Disclaimer Generator</Link> ปกป้องคุณจากความรับผิดเมื่อให้ข้อมูลหรือคำแนะนำ <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>GDPR Request Generator</Link> สร้างเทมเพลตตอบกลับคำขอข้อมูล</p>

        <p style={s.p}><Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Contract Template Generator</Link> สร้างสัญญาฟรีแลนซ์ ข้อตกลงบริการ และข้อเสนอโครงการ <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>AI Disclosure Generator</Link> สร้างคำชี้แจงการใช้ AI ที่โปร่งใส</p>

        <h2 style={s.h2}>เมื่อไหร่ควรปรึกษาทนายความจริง</h2>
        <p style={s.p}>เครื่องมือสร้างเอกสารกฎหมายฟรีเป็นจุดเริ่มต้นที่ยอดเยี่ยม แต่ไม่ได้แทนที่คำแนะนำทางกฎหมายในทุกสถานการณ์ ปรึกษาทนายความเมื่อเกี่ยวข้องกับปัญหาทรัพย์สินทางปัญญาที่ซับซ้อน ข้อพิพาทด้านแรงงาน ความรับผิดที่สำคัญ หรือสัญญาระหว่างประเทศ</p>


        <Link href="/tools/privacy-policy-generator" style={s.cta}>สร้างนโยบายความเป็นส่วนตัวฟรี →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
