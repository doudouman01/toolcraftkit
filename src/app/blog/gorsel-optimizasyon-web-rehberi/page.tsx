import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web İçin Görsel Optimizasyonu: Kapsamlı Rehber (2026)",
  description: "Daha hızlı web siteleri için görselleri optimize etmeyi öğrenin. Sıkıştırma, yeniden boyutlandırma, format dönüştürme — ücretsiz araçlarla.",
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
        <h1 style={s.h1}>Web İçin Görsel Optimizasyonu: Kapsamlı Rehber (2026)</h1>
        <p style={s.meta}>Aralık 2026 · 7 dk okuma</p>

        <h2 style={s.h2}>Görsel Optimizasyonu Neden Önemli</h2>
        <p style={s.p}>Görseller ortalama bir web sayfasının toplam boyutunun %50&apos;sinden fazlasını oluşturur. Optimize edilmemiş görseller web sitelerinin yavaş yüklenmesinin, Google&apos;da düşük sıralama almanın ve ziyaretçilerin hemen çıkmasının bir numaralı nedenidir. Google, Core Web Vitals&apos;ı sıralama faktörü olarak kullanır ve en büyük görünür öğenin yüklenme süresi doğrudan arama konumunuzu etkiler.</p>

        <p style={s.p}>Yükleme süresindeki her saniye dönüşümleri %7 azaltır. Ayda 100.000 TL ciro yapan bir e-ticaret sitesi için bu, yalnızca yavaş görsellerden kaynaklanan 7.000 TL kayıp gelir demektir.</p>

        <h2 style={s.h2}>Adım 1: Görsellerinizi Sıkıştırın</h2>
        <p style={s.p}>Sıkıştırma, görünür kaliteyi değiştirmeden dosya boyutunu azaltır. <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Görsel Sıkıştırıcı</Link>, gereksiz meta verileri ve renk verilerini kaldırırken görselin insan gözüne aynı görünmesini sağlar. Çoğu fotoğraf fark edilmez kalite kaybıyla %60-80 oranında sıkıştırılabilir. Toplu işleme ile tüm klasörleri bir seferde sıkıştırın.</p>

        <h2 style={s.h2}>Adım 2: Doğru Boyutlara Yeniden Boyutlandırın</h2>
        <p style={s.p}>800×600 piksel görüntüleme alanı için 4000×3000 piksel fotoğraf yüklemek, kullanıcının hiç görmediği pikseller için bant genişliği israf eder. <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Görsel Yeniden Boyutlandırıcı</Link>, en boy oranını koruyarak görselleri tam boyutlara ölçeklendirir. Blog görselleri için 1200 piksel genişlik iyi bir maksimum değerdir.</p>

        <h2 style={s.h2}>Adım 3: Doğru Formatı Seçin</h2>
        <p style={s.p}>JPEG fotoğraflar için en iyisidir — gradyanları ve karmaşık renkleri küçük dosya boyutlarında iyi işler. PNG şeffaflığı olan grafikler için en iyisidir. WebP, benzer kalitede JPEG ve PNG&apos;den %25-30 daha küçük dosyalar sunar. <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Görsel Format Dönüştürücü</Link> ile kalite kaybı olmadan formatlar arasında geçiş yapın.</p>

        <p style={s.p}>iPhone fotoğrafları HEIC formatında olduğundan web kullanımı için dönüştürme gerektirir — <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>HEIC&apos;den JPG&apos;ye Dönüştürücü</Link> bunu tek tıklamayla halleder. Dikkat dağıtıcı arka planları olan görseller için <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Arka Plan Kaldırıcı</Link> temiz, şeffaf ürün görselleri oluşturur.</p>


        <Link href="/tools/image-compressor" style={s.cta}>Görsellerinizi Ücretsiz Sıkıştırın →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
