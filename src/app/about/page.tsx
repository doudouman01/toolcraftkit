import Header from "../components/Header";
import Footer from "../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About ToolCraftKit",
  description: "ToolCraftKit provides 120+ free online tools for creators, entrepreneurs, and professionals. No signup required — just tools that work.",
  alternates: {
    canonical: "https://toolcraftkit.com/about",
  },
  openGraph: {
    title: "About ToolCraftKit",
    description: "120+ free online tools for creators, entrepreneurs, and professionals.",
    url: "https://toolcraftkit.com/about",
    siteName: "ToolCraftKit",
    type: "website",
  },
};

export default function Page() {
  const s = {
    page: { maxWidth: 720, margin: "0 auto", padding: "32px 20px 60px" } as const,
    h1: { fontSize: 28, fontWeight: 700, color: "#1C1917", marginBottom: 4 } as const,
    sub: { fontSize: 14, color: "#78716C", marginBottom: 32 } as const,
    h2: { fontSize: 18, fontWeight: 600, color: "#1C1917", marginTop: 32, marginBottom: 8 } as const,
    p: { fontSize: 14, color: "#57534E", lineHeight: 1.8, marginBottom: 12 } as const,
  };

  return (
    <>
      <Header />
      <main style={s.page}>
        <h1 style={s.h1}>About ToolCraftKit</h1>
        <p style={s.sub}>Free tools, built for creators and entrepreneurs</p>

        <h2 style={s.h2}>Our Mission</h2>
        <p style={s.p}>
          ToolCraftKit was created with one simple goal: provide high-quality, free online tools that
          help creators, entrepreneurs, and professionals get things done — without signups, subscriptions,
          or hidden fees.
        </p>

        <h2 style={s.h2}>What We Offer</h2>
        <p style={s.p}>
          We offer 120+ tools across multiple categories: text and writing tools (word counter, character
          counter, text converters), financial calculators (profit margin, compound interest, mortgage),
          image tools (compressor, resizer, format converter), developer utilities (JSON formatter, regex
          tester, code formatter), PDF tools (merge, split, compress), and many more.
        </p>
        <p style={s.p}>
          All tools run directly in your browser. Your data never leaves your device — we believe
          privacy should be the default, not a premium feature.
        </p>

        <h2 style={s.h2}>Built for Speed</h2>
        <p style={s.p}>
          Every tool is designed to load instantly and work without friction. No account creation,
          no email prompts, no paywalls. Open the tool, use it, and move on with your day.
        </p>

        <h2 style={s.h2}>Available Worldwide</h2>
        <p style={s.p}>
          ToolCraftKit is available in 25 languages and supports multi-currency pricing for premium
          features. Whether you&apos;re in New York, Tokyo, São Paulo, or Lagos, our tools work for you.
        </p>

        <h2 style={s.h2}>Contact Us</h2>
        <p style={s.p}>
          Have feedback or a tool suggestion? We&apos;d love to hear from you. Reach out at{" "}
          <a href="mailto:contact@toolcraftkit.com" style={{ color: "#0D9488" }}>contact@toolcraftkit.com</a>.
        </p>
      </main>
      <Footer />
    </>
  );
}
