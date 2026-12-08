import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function NotFound() {
  const s = {
    page: { maxWidth: 600, margin: "0 auto", padding: "80px 20px 60px", textAlign: "center" } as const,
    h1: { fontSize: 72, fontWeight: 800, color: "#0D9488", marginBottom: 8 } as const,
    h2: { fontSize: 24, fontWeight: 600, color: "#1C1917", marginBottom: 12 } as const,
    p: { fontSize: 15, color: "#78716C", lineHeight: 1.7, marginBottom: 32 } as const,
    grid: { display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" } as const,
    link: {
      display: "inline-block", padding: "10px 20px", borderRadius: 8,
      fontSize: 14, fontWeight: 600, textDecoration: "none",
      background: "#0D9488", color: "#fff",
    } as const,
    linkOutline: {
      display: "inline-block", padding: "10px 20px", borderRadius: 8,
      fontSize: 14, fontWeight: 600, textDecoration: "none",
      border: "1px solid #E7E5E4", color: "#57534E", background: "#fff",
    } as const,
  };

  return (
    <>
      <Header />
      <main style={s.page}>
        <h1 style={s.h1}>404</h1>
        <h2 style={s.h2}>Page Not Found</h2>
        <p style={s.p}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Try one of the links below to find what you need.
        </p>
        <div style={s.grid}>
          <Link href="/" style={s.link}>Home</Link>
          <Link href="/tools/word-counter" style={s.linkOutline}>Word Counter</Link>
          <Link href="/tools/image-compressor" style={s.linkOutline}>Image Compressor</Link>
          <Link href="/blog" style={s.linkOutline}>Blog</Link>
          <Link href="/pricing" style={s.linkOutline}>Pricing</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
