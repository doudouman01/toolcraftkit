import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Her Küçük İşletmenin İhtiyaç Duyduğu 7 Ücretsiz Hukuki Belge Şablonu",
  description: "İşletmeniz için gerekli hukuki belgeleri ücretsiz oluşturun — gizlilik politikası, kullanım koşulları, NDA ve daha fazlası.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← Bloga Dön</Link>
        <h1 style={s.h1}>Her Küçük İşletmenin İhtiyaç Duyduğu 7 Ücretsiz Hukuki Belge Şablonu</h1>
        <p style={s.meta}>Aralık 2026 · 7 dk okuma</p>

        <h2 style={s.h2}>Neden Hukuki Belgeler Gerekli</h2>
        <p style={s.p}>Uygun hukuki belgeler olmadan bir küçük işletme yönetmek sigortasız araba kullanmak gibidir — sorun çıkana kadar her şey yolundadır. Özel belge hazırlatmanın binlerce dolara mal olduğu düşünüldüğünde, çoğu küçük işletme bu adımı tamamen atlar. Ücretsiz hukuki belge oluşturucuları bu boşluğu doldurur.</p>

        <p style={s.p}>Türkiye&apos;de KVKK (Kişisel Verilerin Korunması Kanunu) uyumluluğu zorunludur. Web siteniz kişisel veri topluyorsa — e-posta adresleri, ödeme bilgileri, analitik çerezleri — yasal olarak bir gizlilik politikasına ihtiyacınız var.</p>

        <h2 style={s.h2}>1. Gizlilik Politikası</h2>
        <p style={s.p}><Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Gizlilik Politikası Oluşturucu</Link>, veri uygulamalarınıza göre kapsamlı bir politika oluşturur. GDPR, CCPA ve KVKK uyumluluğunu kapsar. 2 dakikada oluşturun ve web sitenizin alt bilgisine ekleyin.</p>

        <h2 style={s.h2}>2-4. Kullanım Koşulları, NDA ve Feragatname</h2>
        <p style={s.p}><Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>Kullanım Koşulları Oluşturucu</Link>, işletmeniz ile kullanıcılarınız arasındaki kuralları belirler. Kabul edilebilir kullanımı tanımlar, sorumluluğunuzu sınırlar ve fikri mülkiyetinizi korur.</p>

        <p style={s.p}><Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>NDA Oluşturucu</Link>, potansiyel ortaklar ve yüklenicilerle paylaşmadan önce hassas iş bilgilerinizi korur. <Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>Feragatname Oluşturucu</Link>, bilgi veya içerik sağladığınızda sizi sorumluluktan korur.</p>

        <h2 style={s.h2}>5-7. GDPR Veri Talebi, Sözleşme ve Yapay Zeka Açıklaması</h2>
        <p style={s.p}><Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>GDPR Veri Talebi Oluşturucu</Link> ile veri erişim ve silme taleplerine uyumlu yanıt şablonları hazırlayın. <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Sözleşme Şablonu Oluşturucu</Link> ile her iş ilişkisini yazılı bir anlaşmayla başlatın.</p>

        <p style={s.p}><Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>Yapay Zeka Açıklama Oluşturucu</Link>, işletmenizin yapay zekayı nasıl kullandığını açıklayan şeffaf beyanlar oluşturur. Erken benimseme, işletmenizi güvenilir ve ilerici olarak konumlandırır.</p>

        <h2 style={s.h2}>Ne Zaman Gerçek Bir Avukata Danışmalısınız</h2>
        <p style={s.p}>Ücretsiz hukuki belge oluşturucuları mükemmel başlangıç noktalarıdır, ancak her durumda hukuki danışmanlığın yerini tutmaz. Karmaşık fikri mülkiyet sorunları, iş uyuşmazlıkları, önemli sorumluluk riskleri veya uluslararası sözleşmeler söz konusu olduğunda bir avukata danışın.</p>


        <Link href="/tools/privacy-policy-generator" style={s.cta}>Gizlilik Politikanızı Ücretsiz Oluşturun →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
