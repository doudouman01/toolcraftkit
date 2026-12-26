import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "5 Dakikada Profesyonel Fatura Nasıl Oluşturulur (Ücretsiz)",
  description: "Ücretsiz profesyonel fatura oluşturma rehberi. Logonuzu ekleyin, hizmetleri detaylandırın ve PDF olarak anında dışa aktarın.",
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
        <h1 style={s.h1}>5 Dakikada Profesyonel Fatura Nasıl Oluşturulur (Ücretsiz)</h1>
        <p style={s.meta}>Aralık 2026 · 6 dk okuma</p>

        <h2 style={s.h2}>Profesyonel Fatura Neden Önemli</h2>
        <p style={s.p}>Profesyonel bir fatura sadece ödeme talep etmez — işinizi ciddiye aldığınızı gösterir. Temiz, iyi biçimlendirilmiş faturalar alan müşteriler daha hızlı öder, size daha fazla güvenir ve sizi tekrar işe alma olasılıkları artar. Sorun şu ki, çoğu faturalama yazılımı çoğu insanın hiç kullanmadığı özellikler için aylık ücret alır.</p>

        <p style={s.p}>Türkiye&apos;deki serbest çalışanlar ve küçük işletmeler için fatura düzeni özellikle önemlidir. Vergi beyannamesi hazırlarken düzenli, numaralandırılmış faturalar işleri çok kolaylaştırır. E-fatura zorunluluğu olan kurumsal müşteriler için bile profesyonel bir şablon işin başlangıç noktasıdır.</p>

        <h2 style={s.h2}>Her Faturada Olması Gerekenler</h2>
        <p style={s.p}>Faturanızda şu unsurlar mutlaka bulunmalıdır: işletme adınız ve iletişim bilgileriniz, müşterinin adı ve adresi, kayıtlarınız için benzersiz bir fatura numarası, düzenlenme tarihi ve ödeme vadesi, miktar ve birim fiyatlarla birlikte hizmet veya ürünlerin ayrıntılı listesi, vergiler dahil toplam tutar ve kabul ettiğiniz ödeme yöntemleri. Bunlardan herhangi birinin eksik olması karışıklık yaratır ve ödemeyi geciktirir.</p>

        <h2 style={s.h2}>Adım Adım Fatura Oluşturma</h2>
        <p style={s.p}><Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>Ücretsiz Fatura Oluşturucu</Link>&apos;yu açın — hesap gerekmez, yazılım yüklemenize gerek yok. Araç tarayıcınızda açılır ve her şeyi cihazınızda yerel olarak işler. Finansal verileriniz asla harici sunuculara gönderilmez.</p>

        <p style={s.p}>İşletme bilgilerinizi girin, logonuzu yükleyin ve müşteri bilgilerini ekleyin. Her hizmeti ayrı bir kalem olarak listeleyin — açıklama, miktar ve birim fiyat ile. Ödeme vadesi ve kabul ettiğiniz ödeme yöntemlerini belirleyin. Dışa aktar butonuna tıklayın ve faturanızı profesyonel bir PDF olarak indirin.</p>

        <h2 style={s.h2}>Daha Hızlı Ödeme İçin İpuçları</h2>
        <p style={s.p}>İşi teslim ettikten hemen sonra fatura gönderin — ne kadar beklerseniz öncelik o kadar düşer. Faturayla birlikte kısa bir teşekkür notu ekleyin. Vade tarihinde, sonrasında değil, nazikçe takip edin. Düzenli müşteriler için tutarlı bir faturalama takvimi belirlemeyi düşünün.</p>

        <p style={s.p}>Faturalarınızı bir <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>Sözleşme Şablonu Oluşturucu</Link> ile eşleştirerek iş başlamadan önce anlaşmaları resmileştirin. <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Birleştirici</Link> ile faturanızı proje özeti veya teslimat listesiyle birleştirin.</p>


        <Link href="/tools/invoice-generator" style={s.cta}>Ücretsiz Faturanızı Oluşturun →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
