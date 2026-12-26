import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF Rehberi: Ücretsiz Birleştirme, Bölme, Dönüştürme ve Sıkıştırma",
  description: "Ücretsiz araçlarla PDF iş akışlarında ustalaşın. Birleştirme, bölme, sıkıştırma ve dönüştürme — tarayıcınızda, güvenle.",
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
        <h1 style={s.h1}>PDF Rehberi: Birleştirme, Bölme, Dönüştürme ve Sıkıştırma</h1>
        <p style={s.meta}>Aralık 2026 · 7 dk okuma</p>

        <h2 style={s.h2}>PDF&apos;lerle Çalışmanın Zorlukları</h2>
        <p style={s.p}>PDF&apos;ler evrensel belge formatıdır — sözleşmeler, faturalar, raporlar ve formlar hep PDF olarak yaşar. Ancak onlarla çalışmak sinir bozucu olabilir: kolayca düzenleyemezsiniz, genellikle e-posta ile gönderilemeyecek kadar büyüklerdir ve sayfaları birleştirmek veya ayırmak genellikle pahalı yazılım gerektirir.</p>

        <h2 style={s.h2}>Birleştirme: Birden Fazla PDF&apos;yi Tek Dosyada Toplayın</h2>
        <p style={s.p}>En yaygın PDF görevi birleştirmedir. <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Birleştirici</Link> ile dosyalarınızı sürükleyip bırakın, küçük resimleri sürükleyerek yeniden sıralayın ve birleştirilmiş PDF&apos;yi indirin. Her şey tarayıcınızda işlenir — belgeleriniz cihazınızdan asla ayrılmaz.</p>

        <h2 style={s.h2}>Bölme ve Sıkıştırma</h2>
        <p style={s.p}>Büyük bir belgeden yalnızca birkaç sayfaya mı ihtiyacınız var? <Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>PDF Bölücü</Link> ile tek tek sayfaları veya sayfa aralıklarını ayıklayın. Büyük PDF&apos;ler e-posta ek sınırlarını aşar — <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>PDF Sıkıştırıcı</Link> ile dosya boyutlarını görünür kalite kaybı olmadan azaltın.</p>

        <h2 style={s.h2}>Dönüştürme: PDF&apos;den Word&apos;e ve Word&apos;den PDF&apos;ye</h2>
        <p style={s.p}>Bir PDF&apos;yi düzenlemeniz mi gerekiyor? Önce Word&apos;e dönüştürün. <Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF&apos;den Word&apos;e Dönüştürücü</Link> biçimlendirmeyi, tabloları ve görselleri koruyarak içeriği düzenlenebilir hale getirir. Ters yönde, <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word&apos;den PDF&apos;ye Dönüştürücü</Link> Word belgelerinizden evrensel olarak okunabilir PDF&apos;ler oluşturur.</p>

        <p style={s.p}><Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Görselden PDF&apos;ye Dönüştürücü</Link> ile taranan sayfaları ve fotoğrafları düzgün PDF dosyalarına çevirin. <Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>Metinden PDF&apos;ye Dönüştürücü</Link> ile düz metinden temiz PDF&apos;ler oluşturun.</p>

        <h2 style={s.h2}>Güvenlik: Neden Tarayıcı Tabanlı Araçlar Önemli</h2>
        <p style={s.p}>Çoğu çevrimiçi PDF aracı dosyalarınızı işlenmek üzere sunucularına yükler. Bu, gizli sözleşmelerinizin ve mali tablolarınızın internet üzerinden seyahat ettiği ve üçüncü taraf sunucularda durduğu anlamına gelir. Bizim PDF araçlarımız pdf-lib gibi JavaScript kütüphaneleri kullanarak her şeyi yerel olarak tarayıcınızda işler. Dosyalarınız cihazınızdan asla ayrılmaz.</p>


        <Link href="/tools/pdf-merge" style={s.cta}>PDF&apos;lerinizi Ücretsiz Birleştirin →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
