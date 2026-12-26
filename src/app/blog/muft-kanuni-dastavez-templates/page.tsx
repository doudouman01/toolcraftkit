import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "छोटे बिज़नेस के लिए 7 ज़रूरी मुफ़्त कानूनी दस्तावेज़ टेम्पलेट",
  description: "प्राइवेसी पॉलिसी, टर्म्स ऑफ़ सर्विस, NDA और डिस्क्लेमर — बिज़नेस के लिए ज़रूरी दस्तावेज़ मुफ़्त में बनाएँ।",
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
        <h1 style={s.h1}>छोटे बिज़नेस के लिए 7 ज़रूरी मुफ़्त कानूनी दस्तावेज़ टेम्पलेट</h1>
        <p style={s.meta}>दिसंबर 2026 · 8 मिनट पढ़ने का समय</p>

        <h2 style={s.h2}>कानूनी दस्तावेज़ क्यों ज़रूरी हैं</h2>
        <p style={s.p}>बिना कानूनी दस्तावेज़ों के बिज़नेस चलाना बिना बीमा के गाड़ी चलाने जैसा है। वकील से कस्टम दस्तावेज़ बनवाने में लाखों रुपये लगते हैं। मुफ़्त कानूनी दस्तावेज़ जेनरेटर मिनटों में प्रोफ़ेशनल टेम्पलेट बनाते हैं जो आपके बिज़नेस को पहले दिन से सुरक्षित करते हैं।</p>

        <h2 style={s.h2}>1-3: प्राइवेसी पॉलिसी, टर्म्स और NDA</h2>
        <p style={s.p}>अगर आपकी वेबसाइट कोई भी पर्सनल डेटा कलेक्ट करती है, तो प्राइवेसी पॉलिसी कानूनी ज़रूरत है। भारत का DPDP Act 2023 उल्लंघन पर जुर्माना लगाता है। <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>प्राइवेसी पॉलिसी जेनरेटर</Link> 2 मिनट में व्यापक पॉलिसी बनाता है। <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>टर्म्स ऑफ़ सर्विस जेनरेटर</Link> यूज़र्स के साथ नियम तय करता है। <Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>NDA जेनरेटर</Link> गोपनीय जानकारी की सुरक्षा करता है।</p>

        <h2 style={s.h2}>4-5: डिस्क्लेमर और GDPR</h2>
        <p style={s.p}><Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>डिस्क्लेमर जेनरेटर</Link> ब्लॉगर्स, कंसल्टेंट्स और एफ़िलिएट मार्केटर्स के लिए ज़रूरी है। अगर यूरोपीय ग्राहकों के साथ बिज़नेस करते हैं, तो <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>GDPR रिक्वेस्ट जेनरेटर</Link> डेटा एक्सेस और डिलीशन रिक्वेस्ट के लिए रिस्पॉन्स टेम्पलेट तैयार करता है।</p>

        <h2 style={s.h2}>6-7: कॉन्ट्रैक्ट और AI डिस्क्लोज़र</h2>
        <p style={s.p}><Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>कॉन्ट्रैक्ट टेम्पलेट जेनरेटर</Link> फ्रीलांस कॉन्ट्रैक्ट और सर्विस एग्रीमेंट बनाता है। <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>AI डिस्क्लोज़र जेनरेटर</Link> AI उपयोग की पारदर्शिता बयान बनाता है। वकील से सलाह कब लें: जटिल IP मुद्दे, रोज़गार विवाद, अंतरराष्ट्रीय कॉन्ट्रैक्ट, या बड़े वित्तीय जोखिम वाली स्थितियाँ। बाकी बुनियादी दस्तावेज़ों के लिए, मुफ़्त जेनरेटर ज़ीरो कॉस्ट पर 90% काम करते हैं।</p>

        <Link href="/tools/privacy-policy-generator" style={s.cta}>मुफ़्त प्राइवेसी पॉलिसी बनाएँ →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
