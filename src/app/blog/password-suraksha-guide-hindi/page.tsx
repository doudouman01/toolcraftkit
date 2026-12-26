import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "पासवर्ड सुरक्षा गाइड: 2026 में अपने अकाउंट कैसे बचाएँ",
  description: "मज़बूत पासवर्ड बनाना और अकाउंट सुरक्षित करना सीखें। मुफ़्त पासवर्ड जेनरेटर और सुरक्षा टिप्स।",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← ब्लॉग पर वापस जाएं</Link>
        <h1 style={s.h1}>पासवर्ड सुरक्षा गाइड: 2026 में अपने अकाउंट कैसे बचाएँ</h1>
        <p style={s.meta}>दिसंबर 2026 · 8 मिनट पढ़ने का समय</p>

        <h2 style={s.h2}>मौजूदा सुरक्षा स्थिति</h2>
        <p style={s.p}>2026 में एक आम व्यक्ति 100 से ज़्यादा ऑनलाइन अकाउंट मैनेज करता है। ईमेल, बैंकिंग, सोशल मीडिया, शॉपिंग — हर अकाउंट हैकर्स का एंट्री पॉइंट हो सकता है। पिछले साल 6 अरब से ज़्यादा रिकॉर्ड डेटा ब्रीच में लीक हुए। भारत में डिजिटल पेमेंट (UPI, PhonePe, GPay) के बढ़ने से ऑनलाइन अकाउंट सुरक्षा और भी ज़रूरी हो गई है।</p>

        <h2 style={s.h2}>मज़बूत पासवर्ड की शर्तें</h2>
        <p style={s.p}>सबसे ज़्यादा इस्तेमाल होने वाले पासवर्ड अभी भी "123456" और "password" हैं — 1 सेकंड में टूट जाते हैं। मज़बूत पासवर्ड: 16+ कैरेक्टर, रैंडम (कोई शब्दकोश शब्द नहीं), और यूनीक (कभी री-यूज़ नहीं)। <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>पासवर्ड जेनरेटर</Link> तुरंत ऐसे पासवर्ड बनाता है। पासवर्ड मैनेजर (Bitwarden मुफ़्त) के साथ सिर्फ़ एक मास्टर पासवर्ड याद रखना है।</p>

        <h2 style={s.h2}>टू-फ़ैक्टर ऑथेंटिकेशन और पासकी</h2>
        <p style={s.p}>सबसे मज़बूत पासवर्ड भी ब्रीच में कॉम्प्रोमाइज़ हो सकता है। 2FA दूसरी सुरक्षा परत जोड़ता है: ऑथेंटिकेटर ऐप, हार्डवेयर की, या SMS कोड। हर सपोर्टेड अकाउंट पर इनेबल करें। पासकी भविष्य हैं — डिवाइस पर स्टोर क्रिप्टोग्राफ़िक की और बायोमेट्रिक ऑथेंटिकेशन। फ़िशिंग, री-यूज़ और ब्रूट-फ़ोर्स असंभव।</p>

        <h2 style={s.h2}>ब्रीच के बाद क्या करें</h2>
        <p style={s.p}>ब्रीच की ख़बर मिलते ही: <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>पासवर्ड जेनरेटर</Link> से नया पासवर्ड बनाएँ। वही पासवर्ड कहीं और इस्तेमाल किया हो तो वहाँ भी बदलें। 2FA ऑन करें। haveibeenpwned.com चेक करें। <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>टेक्स्ट एन्क्रिप्शन</Link> से संवेदनशील टेक्स्ट AES-256 से प्रोटेक्ट करें।</p>

        <Link href="/tools/password-generator" style={s.cta}>मुफ़्त में मज़बूत पासवर्ड बनाएँ →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
