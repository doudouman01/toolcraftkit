import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to Create a Professional Invoice in 5 Minutes (Free)",
  description: "Step-by-step guide to creating professional invoices for free. No software needed — add your logo, itemize services, and export as PDF instantly.",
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
        <h1 style={s.h1}>How to Create a Professional Invoice in 5 Minutes (Free)</h1>
        <p style={s.meta}>December 2026 · 6 min read</p>

        <p style={s.p}>A professional invoice does more than request payment — it communicates that you are serious about your business. Clients who receive clean, well-formatted invoices pay faster, trust you more, and are more likely to hire you again. The problem is that most invoicing software charges monthly fees for features most people never use. Here is how to create a professional invoice in under 5 minutes, completely free.</p>

        <h2 style={s.h2}>What Every Invoice Needs</h2>
        <p style={s.p}>Before you start building, make sure your invoice includes these essential elements: your business name and contact information, the client&apos;s name and address, a unique invoice number for your records, the date of issue and payment due date, an itemized list of services or products with quantities and rates, the total amount due including any taxes, and your accepted payment methods. Missing any of these creates confusion and delays payment.</p>

        <h2 style={s.h2}>Step 1: Open the Invoice Generator</h2>
        <p style={s.p}>Go to the <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>free Invoice Generator</Link> — no account required, no software to install. The tool opens in your browser and processes everything locally on your device. Your financial data never touches external servers.</p>

        <h2 style={s.h2}>Step 2: Add Your Business Details</h2>
        <p style={s.p}>Enter your business name, address, email, and phone number. If you have a logo, upload it — this is the single biggest difference between an amateur invoice and a professional one. A logo instantly establishes credibility and brand recognition. If you do not have a logo yet, your business name in a clean font works fine for now.</p>

        <h2 style={s.h2}>Step 3: Add Client Information</h2>
        <p style={s.p}>Enter your client&apos;s company name and billing address. Getting this right matters — if your client needs to process the invoice through their accounting department, incorrect details cause delays. When in doubt, ask your client for their exact billing information before sending.</p>

        <h2 style={s.h2}>Step 4: Itemize Your Services</h2>
        <p style={s.p}>List each service or product as a separate line item with a description, quantity, and unit price. Be specific — &quot;Website Design&quot; is less clear than &quot;Homepage Design (desktop + mobile responsive)&quot;. Specific line items reduce back-and-forth questions and demonstrate the value you delivered. Add as many line items as needed; the tool calculates subtotals automatically.</p>

        <h2 style={s.h2}>Step 5: Set Payment Terms</h2>
        <p style={s.p}>Choose your payment due date — Net 15 (due in 15 days) or Net 30 (due in 30 days) are the most common for freelancers and small businesses. Add your preferred payment methods: bank transfer, PayPal, Stripe, or any other method you accept. Including clear payment instructions reduces the friction between receiving your invoice and actually getting paid.</p>

        <h2 style={s.h2}>Step 6: Export as PDF</h2>
        <p style={s.p}>Click the export button and download your invoice as a professional PDF. The file is ready to email, print, or upload to your accounting records. Save a copy for your own records — consistent invoice numbering makes tax season significantly easier.</p>

        <h2 style={s.h2}>Pro Tips for Faster Payments</h2>
        <p style={s.p}>Send invoices immediately after delivering work — the longer you wait, the lower the priority. Include a brief thank-you note with the invoice. Follow up politely on the due date, not after. For recurring clients, consider setting up a consistent billing schedule (the 1st or 15th of each month). And always keep your invoice design consistent — it builds trust through professionalism.</p>

        <h2 style={s.h2}>Other Tools That Complement Your Invoicing</h2>
        <p style={s.p}>Pair your invoices with a <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Contract Template Generator</Link> to formalize agreements before work begins. Use the <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> tool to combine your invoice with a project summary or deliverable list. And generate a <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR code</Link> linking to your payment page — add it to printed invoices for instant mobile payment.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>Create Your Free Invoice Now →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
