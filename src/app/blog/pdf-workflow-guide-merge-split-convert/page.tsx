import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF Workflow Guide: How to Merge, Split, Convert, and Compress PDFs Free",
  description: "Master PDF workflows with free tools. Learn to merge, split, compress, and convert PDFs — all in your browser, no uploads to external servers.",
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
        <h1 style={s.h1}>PDF Workflow Guide: Merge, Split, Convert, and Compress</h1>
        <p style={s.meta}>December 2026 · 7 min read</p>

        <p style={s.p}>PDFs are the universal document format — contracts, invoices, reports, presentations, and forms all live as PDFs. But working with them can be frustrating: you cannot easily edit them, they are often too large to email, and combining or extracting pages usually requires expensive software. This guide shows you how to handle every common PDF task using free, browser-based tools that keep your documents private.</p>

        <h2 style={s.h2}>Merge: Combine Multiple PDFs into One</h2>
        <p style={s.p}>The most common PDF task is merging. Whether you are combining chapters of a report, assembling a portfolio, or packaging project deliverables for a client, the <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> tool handles it instantly. Drag and drop your files, reorder them by dragging thumbnails, and download the combined PDF. Everything processes in your browser — your documents never leave your device. This is especially important for sensitive files like contracts, financial documents, and legal paperwork.</p>

        <h2 style={s.h2}>Split: Extract Pages from a PDF</h2>
        <p style={s.p}>Sometimes you need just a few pages from a large document — a specific section from a manual, certain pages from a contract, or a single chart from a report. The <Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>PDF Split</Link> tool lets you extract individual pages or page ranges and save them as separate PDFs. Select the pages you need visually, split, and download. No more printing and scanning to isolate the pages you want.</p>

        <h2 style={s.h2}>Compress: Reduce PDF File Size</h2>
        <p style={s.p}>Large PDFs fail email attachment limits, slow down document management systems, and waste storage space. The <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>PDF Compressor</Link> reduces file sizes by optimizing embedded images, removing duplicate resources, and streamlining the internal structure. A 20 MB scan can shrink to 3 MB without visible quality loss. For scanned documents with high-resolution images, compression ratios of 70-80% are common.</p>

        <h2 style={s.h2}>Convert: PDF to Word and Word to PDF</h2>
        <p style={s.p}>Need to edit a PDF? Convert it to Word first. The <Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF to Word Converter</Link> preserves formatting, tables, and images while making the content editable in Microsoft Word or Google Docs. Going the other direction, the <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word to PDF Converter</Link> creates universally readable PDFs from your Word documents — essential for final deliverables, official documents, and anything you do not want the recipient to modify.</p>

        <h2 style={s.h2}>Create: Turn Images and Text into PDFs</h2>
        <p style={s.p}>Need to send a document that is currently in image form? The <Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Image to PDF Converter</Link> turns photos of documents, scanned pages, and screenshots into proper PDF files. For quick text documents — notes, instructions, or simple forms — the <Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>Text to PDF Converter</Link> creates clean PDFs from plain text with customizable fonts and formatting. And for Markdown users, the <Link href="/tools/markdown-to-pdf" style={{ color: "#0D9488" }}>Markdown to PDF Converter</Link> renders formatted documents from your .md files.</p>

        <h2 style={s.h2}>Security: Why Browser-Based Matters</h2>
        <p style={s.p}>Most online PDF tools upload your files to their servers for processing. This means your confidential contracts, financial statements, and personal documents travel across the internet and sit on a third-party server — sometimes for hours or days before deletion. Our PDF tools process everything locally in your browser using JavaScript libraries like pdf-lib. Your files never leave your device, which makes them safe for handling sensitive business and personal documents.</p>

        <h2 style={s.h2}>The Complete PDF Toolkit</h2>
        <p style={s.p}>Bookmark these tools and you will never need expensive PDF software again. <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>Merge PDFs</Link> to combine documents. <Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>Split PDFs</Link> to extract pages. <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>Compress PDFs</Link> to reduce file sizes. <Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>Convert PDF to Word</Link> to edit content. <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Convert Word to PDF</Link> to finalize documents. All free, all private, all in your browser.</p>

        <Link href="/tools/pdf-merge" style={s.cta}>Merge Your PDFs Free →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
