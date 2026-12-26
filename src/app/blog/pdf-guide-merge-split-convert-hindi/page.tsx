import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF वर्कफ़्लो गाइड: मर्ज, स्प्लिट, कन्वर्ट और कंप्रेस",
  description: "मुफ़्त टूल्स से PDF को मर्ज, स्प्लिट, कंप्रेस और कन्वर्ट करें। ब्राउज़र में सुरक्षित प्रोसेसिंग।",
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
        <h1 style={s.h1}>PDF वर्कफ़्लो गाइड: मर्ज, स्प्लिट, कन्वर्ट और कंप्रेस</h1>
        <p style={s.meta}>दिसंबर 2026 · 8 मिनट पढ़ने का समय</p>

        <h2 style={s.h2}>PDF के साथ काम करना क्यों मुश्किल है</h2>
        <p style={s.p}>PDF यूनिवर्सल डॉक्यूमेंट फ़ॉर्मैट है — कॉन्ट्रैक्ट, इनवॉइस, रिपोर्ट, प्रेज़ेंटेशन सब PDF में होते हैं। लेकिन इन्हें एडिट करना मुश्किल है, फ़ाइल साइज़ अक्सर बहुत बड़ा होता है, और पेज जोड़ना-निकालना महँगे सॉफ़्टवेयर की माँग करता है। यह गाइड मुफ़्त ब्राउज़र-बेस्ड टूल्स से हर PDF टास्क को सुरक्षित रूप से करना सिखाती है।</p>

        <h2 style={s.h2}>मर्ज और स्प्लिट</h2>
        <p style={s.p}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF मर्ज</Link> कई फ़ाइलों को एक में जोड़ता है। ड्रैग-एंड-ड्रॉप करें, क्रम बदलें, डाउनलोड करें। सब कुछ ब्राउज़र में प्रोसेस होता है — फ़ाइलें बाहरी सर्वर पर नहीं जातीं। <Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>PDF स्प्लिट</Link> से ज़रूरी पेज अलग PDF के रूप में निकालें।</p>

        <h2 style={s.h2}>कंप्रेस और कन्वर्ट</h2>
        <p style={s.p}><Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>PDF कंप्रेसर</Link> एंबेडेड इमेज को ऑप्टिमाइज़ करके फ़ाइल साइज़ घटाता है। 20MB का स्कैन 3MB तक सिकुड़ सकता है। <Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF → Word</Link> फ़ॉर्मैटिंग बनाए रखते हुए एडिटेबल बनाता है। <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word → PDF</Link> फ़ाइनल डिलीवरेबल के लिए ज़रूरी है। <Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>इमेज → PDF</Link> और <Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>टेक्स्ट → PDF</Link> भी उपलब्ध हैं।</p>

        <h2 style={s.h2}>सुरक्षा: ब्राउज़र-बेस्ड प्रोसेसिंग क्यों ज़रूरी है</h2>
        <p style={s.p}>ज़्यादातर ऑनलाइन PDF टूल्स आपकी फ़ाइलें अपने सर्वर पर अपलोड करते हैं। इसका मतलब आपके गोपनीय कॉन्ट्रैक्ट और वित्तीय दस्तावेज़ इंटरनेट पर जाते हैं और थर्ड-पार्टी सर्वर पर स्टोर होते हैं। हमारे PDF टूल्स pdf-lib लाइब्रेरी इस्तेमाल करके सीधे ब्राउज़र में प्रोसेस करते हैं। फ़ाइलें आपके डिवाइस से कभी नहीं निकलतीं। भारत के DPDP Act के अनुसार भी लोकल प्रोसेसिंग सबसे सुरक्षित विकल्प है।</p>

        <Link href="/tools/pdf-merge" style={s.cta}>मुफ़्त में PDF मर्ज करें →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
