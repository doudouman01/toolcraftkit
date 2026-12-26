import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "สร้างแบรนด์ส่วนตัวออนไลน์ด้วยเครื่องมือฟรี (2026)",
  description: "สร้างแบรนด์ส่วนตัวด้วยเครื่องมือฟรี — โลโก้ QR Code ลายเซ็นอีเมล เรซูเม่ และเนื้อหาโซเชียลมีเดีย",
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
        <h1 style={s.h1}>สร้างแบรนด์ส่วนตัวออนไลน์ด้วยเครื่องมือฟรี (2026)</h1>
        <p style={s.meta}>ธันวาคม 2026 · 8 นาทีอ่าน</p>

        <h2 style={s.h2}>ทำไมแบรนด์ส่วนตัวจึงสำคัญ</h2>
        <p style={s.p}>แบรนด์ส่วนตัวของคุณคือสิ่งที่คนพบเมื่อค้นหาชื่อคุณ ในปี 2026 ผู้จัดการฝ่ายบุคคล ลูกค้า และผู้ร่วมงานทุกคน Google คุณก่อนติดต่อ การสร้างตัวตนออนไลน์ที่มืออาชีพไม่จำเป็นต้องมีนักออกแบบ นักพัฒนา หรืองบการตลาด</p>

        <h2 style={s.h2}>ขั้นตอน 1-3: ลายเซ็นอีเมล Favicon และเนื้อหาภาพ</h2>
        <p style={s.p}><Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>Email Signature Generator</Link> สร้างลายเซ็น HTML ที่ทำงานใน Gmail และ Outlook <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>Favicon Generator</Link> สร้างไอคอนทุกขนาดที่เว็บไซต์ต้องการ</p>

        <p style={s.p}><Link href="/tools/color-palette" style={{ color: "#0D9488" }}>Color Palette Generator</Link> กำหนดสีแบรนด์ <Link href="/tools/font-generator" style={{ color: "#0D9488" }}>Font Generator</Link> สร้างสไตล์ข้อความที่โดดเด่นสำหรับโซเชียลมีเดีย</p>

        <h2 style={s.h2}>ขั้นตอน 4-6: รูปโปรไฟล์ เรซูเม่ และ QR Code</h2>
        <p style={s.p}><Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link> สร้างขนาดตามแพลตฟอร์ม <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Background Remover</Link> ให้พื้นหลังโปร่งใส <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Resume Builder</Link> สร้างเรซูเม่มืออาชีพ</p>

        <p style={s.p}><Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Code</Link> บนนามบัตรเชื่อมต่อไปยังพอร์ตโฟลิโอ LinkedIn หรือหน้าจอง</p>

        <h2 style={s.h2}>ขั้นตอน 7-8: โซเชียลมีเดียและลายเซ็นดิจิทัล</h2>
        <p style={s.p}><Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Hashtag Generator</Link> หาแฮชแท็กที่เหมาะ <Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>AI Prompt Generator</Link> ระดมไอเดียเนื้อหา <Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>Signature Generator</Link> สร้างลายเซ็นดิจิทัลมืออาชีพ</p>

        <p style={s.p}>ความสม่ำเสมอคือกลยุทธ์ — สีเดียวกัน รูปเดียวกัน รูปแบบชื่อเดียวกัน โทนมืออาชีพเดียวกัน — ในทุกแพลตฟอร์ม ทุกเอกสาร และทุกปฏิสัมพันธ์</p>


        <Link href="/tools/email-signature-generator" style={s.cta}>สร้างลายเซ็นอีเมลฟรี →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
