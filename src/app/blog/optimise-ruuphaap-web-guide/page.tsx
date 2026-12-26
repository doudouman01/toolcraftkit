import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "คู่มือเพิ่มประสิทธิภาพรูปภาพสำหรับเว็บ (2026)",
  description: "เรียนรู้วิธีเพิ่มประสิทธิภาพรูปภาพเพื่อเว็บไซต์ที่เร็วขึ้น บีบอัด ปรับขนาด แปลงรูปแบบ — ด้วยเครื่องมือฟรี",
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
        <h1 style={s.h1}>คู่มือเพิ่มประสิทธิภาพรูปภาพสำหรับเว็บ (2026)</h1>
        <p style={s.meta}>ธันวาคม 2026 · 7 นาทีอ่าน</p>

        <h2 style={s.h2}>ทำไมการเพิ่มประสิทธิภาพรูปภาพจึงสำคัญ</h2>
        <p style={s.p}>รูปภาพคิดเป็นมากกว่า 50% ของน้ำหนักทั้งหมดของหน้าเว็บ รูปภาพที่ไม่ได้ปรับแต่งเป็นสาเหตุอันดับหนึ่งที่ทำให้เว็บไซต์โหลดช้า ติดอันดับต่ำใน Google และผู้เข้าชมออกจากเว็บทันที</p>

        <p style={s.p}>Google ใช้ Core Web Vitals เป็นปัจจัยจัดอันดับ Largest Contentful Paint (LCP) — เวลาที่องค์ประกอบที่มองเห็นใหญ่ที่สุดโหลด — ส่งผลต่อตำแหน่งการค้นหาโดยตรง หน้าที่โหลดใน 2.5 วินาทีหรือน้อยกว่าได้คะแนน LCP &quot;ดี&quot;</p>

        <h2 style={s.h2}>ขั้นตอน 1: บีบอัดรูปภาพ</h2>
        <p style={s.p}><Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link> ใช้อัลกอริทึมอัจฉริยะเพื่อลบข้อมูลเมตาที่ไม่จำเป็นและลดข้อมูลสี ภาพถ่ายส่วนใหญ่สามารถบีบอัดได้ 60-80% โดยไม่สูญเสียคุณภาพที่สังเกตเห็นได้</p>

        <h2 style={s.h2}>ขั้นตอน 2: ปรับขนาดให้ถูกต้อง</h2>
        <p style={s.p}>การอัปโหลดรูป 4000×3000 พิกเซลสำหรับพื้นที่แสดงผล 800×600 เป็นการสิ้นเปลืองแบนด์วิดท์ <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link> ปรับขนาดรูปภาพให้ตรงมิติที่ต้องการโดยรักษาสัดส่วนภาพ สำหรับรูปบล็อก ความกว้าง 1200 พิกเซลเป็นค่าสูงสุดที่ดี</p>

        <h2 style={s.h2}>ขั้นตอน 3: เลือกรูปแบบที่ถูกต้อง</h2>
        <p style={s.p}>JPEG ดีที่สุดสำหรับภาพถ่าย PNG ดีที่สุดสำหรับกราฟิกที่มีความโปร่งใส WebP ให้ไฟล์เล็กกว่า JPEG และ PNG 25-30% ด้วยคุณภาพใกล้เคียง <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Image Format Converter</Link> ช่วยสลับระหว่างรูปแบบต่างๆ</p>

        <p style={s.p}>รูปจาก iPhone ในรูปแบบ HEIC ต้องแปลงก่อนใช้บนเว็บ — <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>HEIC to JPG Converter</Link> จัดการในคลิกเดียว <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Background Remover</Link> สร้างรูปสินค้าที่สะอาดและโปร่งใส</p>


        <Link href="/tools/image-compressor" style={s.cta}>บีบอัดรูปภาพฟรี →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
