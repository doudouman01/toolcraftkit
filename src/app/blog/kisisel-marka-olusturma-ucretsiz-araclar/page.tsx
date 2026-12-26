import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ücretsiz Araçlarla Çevrimiçi Kişisel Marka Nasıl Oluşturulur (2026)",
  description: "Ücretsiz araçlarla kişisel markanızı oluşturun — logo, QR kod, e-posta imzası, özgeçmiş ve sosyal medya içerikleri.",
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
        <h1 style={s.h1}>Ücretsiz Araçlarla Çevrimiçi Kişisel Marka Nasıl Oluşturulur (2026)</h1>
        <p style={s.meta}>Aralık 2026 · 8 dk okuma</p>

        <h2 style={s.h2}>Neden Kişisel Marka Önemli</h2>
        <p style={s.p}>Kişisel markanız, insanların adınızı aradığında buldukları şeydir. 2026&apos;da bu her zamankinden daha önemli — işe alım müdürleri, müşteriler ve iş ortakları iletişime geçmeden önce sizi Google&apos;da arıyor. İyi haber şu: profesyonel bir çevrimiçi varlık oluşturmak için tasarımcı, geliştirici veya pazarlama bütçesi gerektirmiyor.</p>

        <h2 style={s.h2}>Adım 1-3: E-posta İmzası, Favicon ve Görsel İçerik</h2>
        <p style={s.p}><Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>E-posta İmzası Oluşturucu</Link> ile Gmail, Outlook ve tüm büyük e-posta istemcilerinde çalışan HTML imzalar oluşturun. 2 dakika sürer ve gönderdiğiniz her mesajı anında yükseltir.</p>

        <p style={s.p}><Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>Favicon Oluşturucu</Link> ile web sitenizin ihtiyaç duyduğu tüm ikon boyutlarını tek bir görselden oluşturun. <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>Renk Paleti Oluşturucu</Link> ile marka renklerinizi belirleyin — 2-3 renk seçin ve web siteniz, sosyal medya ve belgeleriniz genelinde tutarlı kullanın.</p>

        <h2 style={s.h2}>Adım 4-6: Profil Görselleri, Özgeçmiş ve QR Kodları</h2>
        <p style={s.p}><Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Görsel Yeniden Boyutlandırıcı</Link> ile platforma özgü boyutlar oluşturun. <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Arka Plan Kaldırıcı</Link> ile vesikalık fotoğrafınıza temiz, şeffaf bir arka plan verin.</p>

        <p style={s.p}><Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Özgeçmiş Oluşturucu</Link> ile ATS uyumlu profesyonel özgeçmişler oluşturun. Kartvizitinizdeki <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Kodu</Link> portfolyonuza, LinkedIn&apos;inize veya randevu sayfanıza bağlayın.</p>

        <h2 style={s.h2}>Adım 7-8: Sosyal Medya İçeriği ve Dijital İmza</h2>
        <p style={s.p}><Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Hashtag Oluşturucu</Link> ile nişinize uygun hashtagler bulun. <Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>Yapay Zeka Prompt Oluşturucu</Link> ile paylaşımlar, makaleler ve videolar için içerik fikirleri üretin.</p>

        <p style={s.p}><Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>İmza Oluşturucu</Link> ile sözleşmelere, tekliflere ve resmi belgelere ekleyebileceğiniz profesyonel dijital imzalar oluşturun. Tutarlılık stratejidir — aynı renkler, aynı fotoğraf, aynı profesyonel ton — her platformda, her belgede.</p>


        <Link href="/tools/email-signature-generator" style={s.cta}>Ücretsiz E-posta İmzanızı Oluşturun →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
