import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "5 मिनट में मुफ़्त प्रोफ़ेशनल इनवॉइस कैसे बनाएँ",
  description: "मुफ़्त में प्रोफ़ेशनल इनवॉइस बनाने का स्टेप-बाय-स्टेप गाइड। लोगो, आइटम और PDF एक्सपोर्ट।",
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
        <h1 style={s.h1}>5 मिनट में मुफ़्त प्रोफ़ेशनल इनवॉइस कैसे बनाएँ</h1>
        <p style={s.meta}>दिसंबर 2026 · 8 मिनट पढ़ने का समय</p>

        <h2 style={s.h2}>प्रोफ़ेशनल इनवॉइस क्यों ज़रूरी है</h2>
        <p style={s.p}>एक प्रोफ़ेशनल इनवॉइस सिर्फ़ भुगतान माँगने से ज़्यादा है — यह बताता है कि आप अपने बिज़नेस को गंभीरता से लेते हैं। साफ़-सुथरे इनवॉइस पाने वाले क्लाइंट जल्दी भुगतान करते हैं और दोबारा काम देते हैं। भारत में GST इनवॉइसिंग नियमों का पालन करना भी ज़रूरी है।</p>

        <h2 style={s.h2}>इनवॉइस के ज़रूरी तत्व</h2>
        <p style={s.p}>इनवॉइस में शामिल होना चाहिए: बिज़नेस का नाम और संपर्क जानकारी, क्लाइंट का नाम और पता, यूनीक इनवॉइस नंबर, जारी करने की तारीख़ और भुगतान की अंतिम तिथि, सेवाओं की आइटमवार सूची (मात्रा और दर), टैक्स सहित कुल राशि, और स्वीकृत भुगतान के तरीके। भारत में GSTIN नंबर भी शामिल करें। <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>मुफ़्त इनवॉइस जेनरेटर</Link> खोलें — कोई अकाउंट ज़रूरी नहीं।</p>

        <h2 style={s.h2}>स्टेप-बाय-स्टेप गाइड</h2>
        <p style={s.p}>बिज़नेस की जानकारी दर्ज करें और लोगो अपलोड करें। क्लाइंट की बिलिंग जानकारी दर्ज करें। हर सेवा को अलग लाइन आइटम के रूप में दर्ज करें — "वेब डिज़ाइन" से बेहतर है "होमपेज डिज़ाइन (डेस्कटॉप + मोबाइल रेस्पॉन्सिव)"। भुगतान की शर्तें सेट करें — Net 15 या Net 30 सबसे आम हैं। एक्सपोर्ट बटन दबाएँ और PDF डाउनलोड करें।</p>

        <h2 style={s.h2}>तेज़ भुगतान पाने के टिप्स</h2>
        <p style={s.p}>काम पूरा होते ही इनवॉइस भेजें। देरी से प्राथमिकता कम होती है। इनवॉइस के साथ धन्यवाद नोट जोड़ें। नियमित क्लाइंट्स के लिए मासिक बिलिंग शेड्यूल बनाएँ। <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>कॉन्ट्रैक्ट टेम्पलेट जेनरेटर</Link> से काम शुरू करने से पहले समझौते को लिखित रूप दें। <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR कोड</Link> से पेमेंट पेज का लिंक प्रिंटेड इनवॉइस में जोड़ें। UPI QR कोड भारतीय क्लाइंट्स के लिए विशेष रूप से उपयोगी है।</p>

        <Link href="/tools/invoice-generator" style={s.cta}>मुफ़्त इनवॉइस बनाएँ →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
