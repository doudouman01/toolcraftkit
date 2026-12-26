import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "คู่มือความปลอดภัยรหัสผ่าน: ปกป้องบัญชีในปี 2026",
  description: "เรียนรู้วิธีสร้างรหัสผ่านที่แข็งแกร่งและปกป้องบัญชีจากการถูกแฮก เครื่องมือสร้างรหัสผ่านฟรีและแนวปฏิบัติที่ดี",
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
        <h1 style={s.h1}>คู่มือความปลอดภัยรหัสผ่าน: ปกป้องบัญชีในปี 2026</h1>
        <p style={s.meta}>ธันวาคม 2026 · 7 นาทีอ่าน</p>

        <h2 style={s.h2}>ทำไมรหัสผ่านส่วนใหญ่ไม่ปลอดภัย</h2>
        <p style={s.p}>รหัสผ่านที่พบบ่อยที่สุดในปี 2026 ยังคงเป็น &quot;123456&quot; &quot;password&quot; และ &quot;qwerty&quot; ซึ่งสามารถถูกเจาะได้ในเวลาไม่ถึงวินาที แม้แต่รหัสผ่านที่ดูฉลาดเช่น &quot;P@ssw0rd!&quot; ก็ตกเป็นเหยื่อการโจมตีแบบพจนานุกรมได้ภายในไม่กี่นาที</p>

        <h2 style={s.h2}>รหัสผ่านที่แข็งแกร่งเป็นอย่างไร</h2>
        <p style={s.p}>รหัสผ่านที่แข็งแกร่งมีสามคุณสมบัติ: ความยาว (อย่างน้อย 16 ตัวอักษร) ความสุ่ม (ไม่มีคำในพจนานุกรม ชื่อ หรือรูปแบบ) และความเป็นเอกลักษณ์ (ไม่ใช้ซ้ำในบัญชีอื่น) <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link> สร้างรหัสผ่านตามเกณฑ์เหล่านี้ทันที</p>

        <h2 style={s.h2}>ตัวจัดการรหัสผ่านและการยืนยันตัวตนสองขั้นตอน</h2>
        <p style={s.p}>ไม่มีใครจำรหัสผ่านสุ่ม 16 ตัวอักษร 100 รหัสได้ ตัวจัดการรหัสผ่านเช่น Bitwarden (ฟรี) เก็บรหัสผ่านในที่เก็บเข้ารหัส กรอกอัตโนมัติในหน้าล็อกอิน และซิงค์ข้ามอุปกรณ์ เปิดใช้ 2FA ในทุกบัญชีที่รองรับ</p>

        <h2 style={s.h2}>ทำอย่างไรหลังถูกแฮก</h2>
        <p style={s.p}>หากบริการที่คุณใช้ประกาศการรั่วไหลของข้อมูล ให้ดำเนินการทันที: เปลี่ยนรหัสผ่านด้วย <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link> เปิดใช้ 2FA ตรวจสอบ haveibeenpwned.com เข้ารหัสข้อมูลที่ละเอียดอ่อนด้วย <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>Text Encryption</Link></p>


        <Link href="/tools/password-generator" style={s.cta}>สร้างรหัสผ่านที่แข็งแกร่ง →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
