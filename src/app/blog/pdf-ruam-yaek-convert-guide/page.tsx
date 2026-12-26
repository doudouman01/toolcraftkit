import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "คู่มือ PDF: วิธีรวม แยก แปลง และบีบอัด PDF ฟรี",
  description: "เรียนรู้วิธีจัดการ PDF ด้วยเครื่องมือฟรี รวม แยก บีบอัด และแปลง PDF ในเบราว์เซอร์ ปลอดภัย ไม่มีการอัปโหลด",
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
        <h1 style={s.h1}>คู่มือ PDF: วิธีรวม แยก แปลง และบีบอัด PDF ฟรี</h1>
        <p style={s.meta}>ธันวาคม 2026 · 7 นาทีอ่าน</p>

        <h2 style={s.h2}>ความท้าทายของการทำงานกับ PDF</h2>
        <p style={s.p}>PDF เป็นรูปแบบเอกสารสากล — สัญญา ใบแจ้งหนี้ รายงาน และแบบฟอร์มล้วนอยู่ในรูป PDF แต่การทำงานกับมันอาจน่าหงุดหงิด: แก้ไขไม่ได้ง่ายๆ มักจะใหญ่เกินไปสำหรับส่งอีเมล และการรวมหรือแยกหน้ามักต้องใช้ซอฟต์แวร์ราคาแพง</p>

        <h2 style={s.h2}>รวม: รวมหลาย PDF เป็นไฟล์เดียว</h2>
        <p style={s.p}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> ลากและวางไฟล์ จัดลำดับใหม่ด้วยการลากรูปขนาดย่อ และดาวน์โหลด PDF ที่รวมแล้ว ทุกอย่างประมวลผลในเบราว์เซอร์ — เอกสารไม่เคยออกจากอุปกรณ์ของคุณ</p>

        <h2 style={s.h2}>แยกและบีบอัด</h2>
        <p style={s.p}><Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>PDF Split</Link> แยกหน้าเดี่ยวหรือช่วงหน้าจาก PDF ขนาดใหญ่ <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>PDF Compressor</Link> ลดขนาดไฟล์โดยปรับแต่งรูปภาพที่ฝังอยู่ ไฟล์สแกน 20 MB สามารถลดเหลือ 3 MB ได้</p>

        <h2 style={s.h2}>แปลง: PDF เป็น Word และ Word เป็น PDF</h2>
        <p style={s.p}><Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF to Word Converter</Link> รักษาการจัดรูปแบบ ตาราง และรูปภาพ ในทิศทางตรงกันข้าม <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word to PDF Converter</Link> สร้าง PDF จากเอกสาร Word</p>

        <p style={s.p}><Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Image to PDF Converter</Link> เปลี่ยนรูปถ่ายเอกสารเป็น PDF <Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>Text to PDF Converter</Link> สร้าง PDF จากข้อความธรรมดา <Link href="/tools/markdown-to-pdf" style={{ color: "#0D9488" }}>Markdown to PDF Converter</Link> แปลงไฟล์ .md เป็นเอกสารที่จัดรูปแบบ</p>

        <h2 style={s.h2}>ความปลอดภัย: ทำไมเครื่องมือในเบราว์เซอร์จึงสำคัญ</h2>
        <p style={s.p}>เครื่องมือ PDF ออนไลน์ส่วนใหญ่อัปโหลดไฟล์ไปยังเซิร์ฟเวอร์ ซึ่งหมายความว่าสัญญาลับและงบการเงินของคุณเดินทางผ่านอินเทอร์เน็ต เครื่องมือ PDF ของเราประมวลผลทุกอย่างในเบราว์เซอร์โดยใช้ไลบรารี JavaScript เช่น pdf-lib ไฟล์ไม่เคยออกจากอุปกรณ์</p>


        <Link href="/tools/pdf-merge" style={s.cta}>รวม PDF ฟรี →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
