import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QR Kod Pazarlama: 2026 İçin Kapsamlı Strateji Rehberi",
  description: "QR kodlarını pazarlama için nasıl kullanacağınızı öğrenin. Restoranlar, kartvizitler, ambalaj ve etkinlikler için stratejiler.",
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
        <h1 style={s.h1}>QR Kod Pazarlama: 2026 İçin Kapsamlı Strateji Rehberi</h1>
        <p style={s.meta}>Aralık 2026 · 8 dk okuma</p>

        <h2 style={s.h2}>QR Kodları 2026&apos;da Neden İşe Yarıyor</h2>
        <p style={s.p}>Benimseme engeli ortadan kalktı. Herkes QR kodunu nasıl tarayacağını biliyor — kameranızı tutun ve dokunun. Bu yaygınlık, QR kodlarının artık tüm demografik gruplarda güvenilir şekilde dönüşüm sağladığı anlamına gelir. Fiziksel dünyadan dijital varlığınıza sıfır sürtünmeli bir köprü oluşturur.</p>

        <h2 style={s.h2}>Kullanım Alanı: Restoranlar ve Kafeler</h2>
        <p style={s.p}>QR kodu aracılığıyla erişilen dijital menüler baskı maliyetlerini düşürür, anlık güncellemelere olanak tanır ve uluslararası müşteriler için çok dilli erişim sağlar. Her masaya bir QR kodu yerleştirin. Fişin üzerine ikinci bir QR kodu sadakat programı kaydına yönlendirebilir. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Kod Oluşturucu</Link> ile 10 saniyede oluşturun.</p>

        <h2 style={s.h2}>Kullanım Alanı: Kartvizitler ve Ağ Oluşturma</h2>
        <p style={s.p}>Kartvizitinizdeki QR kodu manuel iletişim bilgisi girişini ortadan kaldırır. vCard&apos;ınıza bağlayın, böylece tarayan kişi adınızı, telefonunuzu, e-postanızı ve web sitenizi anında kaydeder. Daha da iyisi: portfolyonuza, LinkedIn profilinize veya Calendly randevu sayfanıza bağlayın.</p>

        <h2 style={s.h2}>Kullanım Alanı: Ürün Ambalajı ve Etkinlikler</h2>
        <p style={s.p}>E-ticaret markaları ve tüketici ürünleri, ambalajdaki QR kodlarını satış sonrası değer sunmak için kullanır: montaj talimatları, nasıl yapılır videoları, garanti kaydı veya yeniden sipariş bağlantıları. Etkinlik organizatörleri check-in, oturum geri bildirimi ve ağ oluşturma için QR kodlarını kullanır.</p>

        <p style={s.p}>Yüksek çözünürlüklü QR kodları <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Kod Oluşturucu</Link> ile oluşturun — dijital kullanım için PNG veya baskı için SVG olarak indirin. <Link href="/tools/barcode-generator" style={{ color: "#0D9488" }}>Barkod Oluşturucu</Link> ile ürün envanterinizi de yönetin.</p>

        <h2 style={s.h2}>QR Kod Tasarımı İçin En İyi Uygulamalar</h2>
        <p style={s.p}>QR kodunuz en az 2×2 cm olmalıdır. Yanına kısa bir eylem çağrısı ekleyin: &quot;Menü için tarayın&quot;, &quot;Rezervasyon için tarayın&quot;, &quot;%10 indirim için tarayın&quot;. Her QR kodunu basmadan önce birden fazla cihazda test edin. Hedef değişebileceği için bir URL kısaltıcı veya yönlendirme kullanın. Ve her zaman mobil uyumlu bir sayfaya bağlayın.</p>


        <Link href="/tools/qr-code-generator" style={s.cta}>Ücretsiz QR Kod Oluşturun →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
