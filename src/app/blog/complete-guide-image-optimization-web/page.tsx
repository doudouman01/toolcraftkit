import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Complete Guide to Image Optimization for the Web (2026)",
  description: "Learn how to optimize images for faster websites. Compress, resize, convert formats, and improve Core Web Vitals with free tools.",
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
        <h1 style={s.h1}>Complete Guide to Image Optimization for the Web (2026)</h1>
        <p style={s.meta}>December 2026 · 7 min read</p>

        <p style={s.p}>Images account for over 50% of the average web page&apos;s total weight. Unoptimized images are the number one reason websites load slowly, rank lower on Google, and lose visitors to bounce rates. The fix is straightforward: compress, resize, and convert your images before uploading them. This guide walks you through the entire process using free tools — no Photoshop required.</p>

        <h2 style={s.h2}>Why Image Optimization Matters</h2>
        <p style={s.p}>Google uses Core Web Vitals as a ranking factor, and Largest Contentful Paint (LCP) — the time it takes for the largest visible element (usually an image) to load — directly impacts your search position. A page that loads in 2.5 seconds or less gets a &quot;Good&quot; LCP score. Above 4 seconds, you are penalized. Optimizing images is the fastest way to improve LCP without touching your code.</p>
        <p style={s.p}>Beyond SEO, every second of load time costs you money. Research consistently shows that a 1-second delay in page load reduces conversions by 7%. For an e-commerce store doing $100,000 per month, that is $7,000 in lost revenue from slow images alone.</p>

        <h2 style={s.h2}>Step 1: Compress Your Images</h2>
        <p style={s.p}>Compression reduces file size without visibly changing image quality. The <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link> uses smart algorithms to strip unnecessary metadata and reduce color data while keeping the image looking identical to the human eye. Most photographs can be compressed by 60-80% without noticeable quality loss. Batch processing lets you compress entire folders at once — drag, drop, and download the optimized versions.</p>

        <h2 style={s.h2}>Step 2: Resize to the Right Dimensions</h2>
        <p style={s.p}>Uploading a 4000×3000 pixel photo for a 800×600 display area wastes bandwidth on pixels the user never sees. The <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link> scales images to exact dimensions while maintaining aspect ratio. For blog images, 1200px wide is a good maximum. For thumbnails, 400×400px covers most use cases. For social media headers, check each platform&apos;s recommended dimensions.</p>

        <h2 style={s.h2}>Step 3: Choose the Right Format</h2>
        <p style={s.p}>JPEG is best for photographs — it handles gradients and complex colors well at small file sizes. PNG is best for graphics with transparency — logos, icons, and screenshots with text. WebP offers 25-30% smaller files than JPEG and PNG with similar quality, and is supported by all modern browsers. Use the <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Image Format Converter</Link> to switch between formats without quality loss. For most web content in 2026, WebP is the optimal default.</p>

        <h2 style={s.h2}>Step 4: Handle Special Cases</h2>
        <p style={s.p}>iPhone photos in HEIC format need conversion before web use — the <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>HEIC to JPG Converter</Link> handles this in one click. SVG files for icons and logos should be converted to PNG for universal compatibility using the <Link href="/tools/svg-to-png" style={{ color: "#0D9488" }}>SVG to PNG Converter</Link> with 2x or 4x scaling for retina displays. For images with distracting backgrounds, the <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Background Remover</Link> creates clean, transparent product images that look professional on any background.</p>

        <h2 style={s.h2}>The Optimization Checklist</h2>
        <p style={s.p}>Before uploading any image to your website, run through this quick checklist: Is the image compressed? Is it sized to the actual display dimensions, not larger? Is it in the optimal format (WebP for photos, PNG for transparency, SVG for icons)? Does it have a descriptive filename (not IMG_4523.jpg but blue-running-shoes.webp)? Does it have alt text for accessibility and SEO? If you can answer yes to all five, the image is ready to publish.</p>

        <h2 style={s.h2}>Bulk Optimization Workflow</h2>
        <p style={s.p}>For large websites with hundreds of images, here is the fastest workflow: collect all images in one folder, batch compress them with the <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link>, batch resize any oversized images with the <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link>, convert to WebP where appropriate, rename files with descriptive keywords, and upload. The entire process for 50 images takes under 10 minutes with these free tools.</p>

        <Link href="/tools/image-compressor" style={s.cta}>Compress Your Images Free →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
