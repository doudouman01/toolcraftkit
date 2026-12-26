import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "7 Free Legal Document Templates Every Small Business Needs",
  description: "Generate essential legal documents for your business — privacy policies, terms of service, NDAs, and disclaimers — free and in minutes.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← Back to Blog</Link>
        <h1 style={s.h1}>7 Free Legal Document Templates Every Small Business Needs</h1>
        <p style={s.meta}>December 2026 · 7 min read</p>

        <p style={s.p}>Running a small business without proper legal documents is like driving without insurance — everything is fine until it is not. The challenge is that hiring a lawyer to draft custom documents costs thousands of dollars, and most small businesses skip this step entirely. Free legal document generators bridge the gap: they produce professional, customizable templates in minutes, covering the essentials that protect your business from day one.</p>

        <h2 style={s.h2}>1. Privacy Policy</h2>
        <p style={s.p}>If your website collects any personal data — email addresses, payment information, analytics cookies — you legally need a privacy policy. GDPR in Europe, CCPA in California, and similar laws worldwide impose fines for non-compliance. The <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Privacy Policy Generator</Link> creates a comprehensive policy based on your data practices, covering what you collect, why, how you store it, and how users can request deletion. Generate yours in under 2 minutes and add it to your website footer.</p>

        <h2 style={s.h2}>2. Terms of Service</h2>
        <p style={s.p}>Terms of service establish the rules of engagement between your business and your users. They define acceptable use, limit your liability, explain your refund policy, and protect your intellectual property. The <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>Terms of Service Generator</Link> produces a clear, readable document tailored to your business type — SaaS, e-commerce, agency, or freelance. Without terms of service, disputes default to general contract law, which rarely favors the business owner.</p>

        <h2 style={s.h2}>3. Non-Disclosure Agreement (NDA)</h2>
        <p style={s.p}>Before sharing sensitive business information with potential partners, contractors, or investors, an NDA protects your proprietary data. The <Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>NDA Generator</Link> creates mutual or one-way NDAs with customizable terms, duration, and jurisdiction. It is particularly important for freelancers and agencies who regularly discuss client projects with subcontractors — an NDA ensures your client&apos;s information stays confidential.</p>

        <h2 style={s.h2}>4. Legal Disclaimer</h2>
        <p style={s.p}>Disclaimers protect you from liability when providing information, advice, or content that someone might act on. Bloggers, consultants, coaches, and affiliate marketers all need disclaimers. The <Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Legal Disclaimer Generator</Link> covers general disclaimers, affiliate disclaimers, medical disclaimers, and financial disclaimers based on your content type. A well-placed disclaimer does not make you immune to lawsuits, but it significantly strengthens your defense.</p>

        <h2 style={s.h2}>5. GDPR Data Request Template</h2>
        <p style={s.p}>If you do business with European customers, you must be able to respond to data access, correction, and deletion requests within 30 days. The <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>GDPR Request Generator</Link> creates response templates that ensure compliance with the regulation&apos;s specific requirements. Having these templates ready before a request arrives is not just smart — it is legally required preparedness.</p>

        <h2 style={s.h2}>6. Contract Template</h2>
        <p style={s.p}>Every business relationship should start with a written agreement. The <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Contract Template Generator</Link> creates freelance contracts, service agreements, and project proposals with clearly defined scope, payment terms, deadlines, and intellectual property clauses. A good contract prevents more disputes than a good lawyer resolves.</p>

        <h2 style={s.h2}>7. AI Disclosure Statement</h2>
        <p style={s.p}>As AI tools become standard in business workflows, transparency about their use builds client trust and may soon be legally required in certain jurisdictions. The <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>AI Disclosure Generator</Link> creates clear statements explaining how your business uses AI — in content creation, customer service, data analysis, or product development. Early adoption of AI transparency positions your business as trustworthy and forward-thinking.</p>

        <h2 style={s.h2}>When to Consult a Real Lawyer</h2>
        <p style={s.p}>Free legal document generators are excellent starting points, but they are not a substitute for legal advice in every situation. Consult a lawyer when you are dealing with complex intellectual property issues, employment disputes, significant liability exposure, international contracts with jurisdiction complications, or any situation where the financial stakes justify professional review. For everything else — the foundational documents every small business needs on its website and in its operations — free generators get you 90% of the way there at zero cost.</p>

        <Link href="/tools/privacy-policy-generator" style={s.cta}>Generate Your Privacy Policy Free →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
