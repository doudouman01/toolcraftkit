import Header from "../components/Header";
import Footer from "../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "ToolCraftKit cookie policy. Learn about the cookies we use, how they work, and how to manage your preferences.",
  alternates: {
    canonical: "https://toolcraftkit.com/cookie-policy",
  },
  openGraph: {
    title: "Cookie Policy — ToolCraftKit",
    description: "Learn about the cookies we use and how to manage your preferences.",
    url: "https://toolcraftkit.com/cookie-policy",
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
        <h1 style={s.h1}>Cookie Policy</h1>
        <p style={s.sub}>Last updated: December 2026</p>

        <p style={s.p}>
          This Cookie Policy explains how ToolCraftKit (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
          uses cookies and similar technologies on toolcraftkit.com.
        </p>

        <h2 style={s.h2}>What Are Cookies</h2>
        <p style={s.p}>
          Cookies are small text files stored on your device when you visit a website. They help the
          website remember your preferences and understand how you interact with the site.
        </p>

        <h2 style={s.h2}>How We Use Cookies</h2>
        <p style={s.p}>
          We use a minimal set of cookies to ensure our website functions properly and to understand
          how visitors use our tools. We use the following types of cookies:
        </p>

        <h2 style={s.h2}>Essential Cookies</h2>
        <p style={s.p}>
          These cookies are necessary for the website to function. They enable core features like
          user authentication for premium accounts and language preferences. You cannot opt out of
          essential cookies as they are required for the site to work.
        </p>

        <h2 style={s.h2}>Analytics Cookies</h2>
        <p style={s.p}>
          We use Google Analytics and Vercel Analytics to understand how visitors interact with our
          website. These cookies collect information such as the number of visitors, which pages are
          visited, and how users navigate the site. This data is aggregated and anonymous.
        </p>

        <h2 style={s.h2}>Advertising Cookies</h2>
        <p style={s.p}>
          We use Google AdSense to display advertisements. Google may use cookies to serve ads based
          on your prior visits to our website or other websites. You can opt out of personalized
          advertising by visiting{" "}
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener" style={{ color: "#0D9488" }}>
            Google Ads Settings
          </a>.
        </p>

        <h2 style={s.h2}>Managing Cookies</h2>
        <p style={s.p}>
          You can control and manage cookies through your browser settings. Most browsers allow you
          to refuse cookies or delete cookies that have already been set. Please note that disabling
          cookies may affect the functionality of certain features on our website.
        </p>

        <h2 style={s.h2}>Your Data Privacy</h2>
        <p style={s.p}>
          All tools on ToolCraftKit run entirely in your browser. We do not collect, store, or
          transmit any data you enter into our tools. Cookies are used only for site functionality,
          analytics, and advertising — never for collecting your tool input data.
        </p>

        <h2 style={s.h2}>Contact</h2>
        <p style={s.p}>
          If you have questions about our cookie practices, please contact us at{" "}
          <a href="mailto:contact@toolcraftkit.com" style={{ color: "#0D9488" }}>contact@toolcraftkit.com</a>.
        </p>
      </main>
      <Footer />
    </>
  );
}
