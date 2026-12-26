import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Şifre Güvenliği Rehberi: 2026'da Hesaplarınızı Nasıl Korursunuz",
  description: "Güçlü şifreler oluşturmayı ve hesaplarınızı veri ihlallerinden korumayı öğrenin. Ücretsiz şifre oluşturucu ve güvenlik ipuçları.",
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
        <h1 style={s.h1}>Şifre Güvenliği Rehberi: 2026&apos;da Hesaplarınızı Nasıl Korursunuz</h1>
        <p style={s.meta}>Aralık 2026 · 7 dk okuma</p>

        <h2 style={s.h2}>Neden Çoğu Şifre Yetersiz</h2>
        <p style={s.p}>2026&apos;da en yaygın şifreler hâlâ &quot;123456&quot;, &quot;password&quot; ve &quot;qwerty&quot;. Bunlar bir saniyenin altında kırılabilir. &quot;P@ssw0rd!&quot; veya &quot;Yaz2026&quot; gibi görünüşte akıllı şifreler bile yaygın karakter değişikliklerini test eden sözlük saldırılarına dakikalar içinde düşer.</p>

        <p style={s.p}>Temel sorun, insanların öngörülebilir olmasıdır — isimler, tarihler, kalıplar ve bize rastgele gelen ama bilgisayarlar için önemsiz olan kelimeler kullanırız.</p>

        <h2 style={s.h2}>Güçlü Şifre Nasıl Olmalı</h2>
        <p style={s.p}>Güçlü bir şifrenin üç özelliği vardır: uzunluk (en az 16 karakter), rastgelelik (sözlük kelimeleri, isimler veya kalıplar yok) ve benzersizlik (hesaplar arasında asla tekrar kullanılmaz). <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Şifre Oluşturucu</Link> bu kriterlere uyan şifreleri anında oluşturur. Her hesap için benzersiz bir tane oluşturun.</p>

        <h2 style={s.h2}>Şifre Yöneticisi ve İki Faktörlü Kimlik Doğrulama</h2>
        <p style={s.p}>Kimse 100 benzersiz 16 karakterlik rastgele şifre ezberleyemez. Bu yüzden şifre yöneticileri var. Bitwarden (ücretsiz), 1Password veya Chrome, Safari ve Firefox&apos;un yerleşik yöneticileri şifrelerinizi şifreli bir kasada saklar, giriş sayfalarında otomatik doldurur ve cihazlarınız arasında senkronize eder.</p>

        <p style={s.p}>En güçlü şifre bile hizmetin kendisi ihlal edildiğinde tehlikeye girebilir. İki faktörlü kimlik doğrulama ikinci bir katman ekler. Destekleyen her hesapta — özellikle e-posta, bankacılık ve sosyal medya — 2FA&apos;yı etkinleştirin.</p>

        <h2 style={s.h2}>Veri İhlali Sonrası Ne Yapmalı</h2>
        <p style={s.p}>Kullandığınız bir hizmet veri ihlali duyurursa hemen harekete geçin: o hizmetteki şifrenizi <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Şifre Oluşturucu</Link> ile yeni bir rastgele şifre oluşturarak değiştirin. Aynı şifreyi başka yerlerde kullandıysanız orada da değiştirin. 2FA&apos;yı henüz etkinleştirmediyseniz etkinleştirin. haveibeenpwned.com&apos;u kontrol edin.</p>

        <p style={s.p}>Hassas metni paylaşmadan önce <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>Metin Şifreleme</Link> aracıyla şifreleyin — doğrudan tarayıcınızda AES-256-GCM şifreleme kullanır.</p>


        <Link href="/tools/password-generator" style={s.cta}>Güçlü Şifre Oluşturun →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
