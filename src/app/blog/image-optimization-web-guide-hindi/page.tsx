import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "वेब के लिए इमेज ऑप्टिमाइज़ेशन की पूरी गाइड (2026)",
  description: "वेबसाइट की इमेज को ऑप्टिमाइज़ करना सीखें। कंप्रेस, रिसाइज़, फ़ॉर्मैट बदलें और Core Web Vitals सुधारें।",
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
        <h1 style={s.h1}>वेब के लिए इमेज ऑप्टिमाइज़ेशन की पूरी गाइड (2026)</h1>
        <p style={s.meta}>दिसंबर 2026 · 8 मिनट पढ़ने का समय</p>

        <h2 style={s.h2}>इमेज ऑप्टिमाइज़ेशन क्यों ज़रूरी है</h2>
        <p style={s.p}>इमेज औसत वेब पेज के कुल वज़न का 50% से ज़्यादा होती हैं। बिना ऑप्टिमाइज़ की इमेज वेबसाइट को धीमा करती हैं, Google रैंकिंग गिराती हैं और बाउंस रेट बढ़ाती हैं। Google Core Web Vitals को रैंकिंग फ़ैक्टर के रूप में इस्तेमाल करता है। LCP 2.5 सेकंड या कम होना चाहिए। भारत में मोबाइल इंटरनेट स्पीड अक्सर सीमित होती है, इसलिए इमेज ऑप्टिमाइज़ेशन और भी महत्वपूर्ण है।</p>

        <h2 style={s.h2}>स्टेप 1-2: कंप्रेस और रिसाइज़</h2>
        <p style={s.p}><Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>इमेज कंप्रेसर</Link> अनावश्यक मेटाडेटा हटाता है और कलर डेटा ऑप्टिमाइज़ करता है — 60-80% तक फ़ाइल साइज़ कम होता है। बैच प्रोसेसिंग से पूरे फ़ोल्डर एक साथ कंप्रेस करें। <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>इमेज रिसाइज़र</Link> से सही डाइमेंशन में बदलें — ब्लॉग इमेज 1200px चौड़ी, थंबनेल 400×400px।</p>

        <h2 style={s.h2}>स्टेप 3: सही फ़ॉर्मैट चुनें</h2>
        <p style={s.p}>JPEG फ़ोटो के लिए, PNG पारदर्शी ग्राफ़िक्स के लिए, WebP दोनों से 25-30% छोटी फ़ाइल देता है। <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>इमेज फ़ॉर्मैट कन्वर्टर</Link> से बिना गुणवत्ता खोए फ़ॉर्मैट बदलें। iPhone HEIC फ़ोटो को <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>HEIC → JPG कन्वर्टर</Link> से वन-क्लिक कन्वर्ट करें। <Link href="/tools/svg-to-png" style={{ color: "#0D9488" }}>SVG → PNG कन्वर्टर</Link> आइकन के लिए रेटिना डिस्प्ले स्केलिंग देता है।</p>

        <h2 style={s.h2}>ऑप्टिमाइज़ेशन चेकलिस्ट</h2>
        <p style={s.p}>अपलोड से पहले चेक करें: कंप्रेस किया? सही साइज़? सही फ़ॉर्मैट? वर्णनात्मक फ़ाइलनेम? alt टेक्स्ट सेट? बड़ी वेबसाइट्स के लिए वर्कफ़्लो: <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>कंप्रेस</Link> → <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>रिसाइज़</Link> → फ़ॉर्मैट कन्वर्ट → रीनेम → अपलोड। 50 इमेज 10 मिनट में तैयार। ई-कॉमर्स साइट्स के लिए जहाँ सैकड़ों प्रोडक्ट इमेज होती हैं, यह वर्कफ़्लो अनिवार्य है।</p>

        <Link href="/tools/image-compressor" style={s.cta}>मुफ़्त में इमेज कंप्रेस करें →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
