import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "パスワードセキュリティガイド：2026年にアカウントを守る方法",
  description: "強力なパスワードの作り方とアカウント保護の方法を解説。無料パスワードジェネレーターとセキュリティ対策。",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← ブログに戻る</Link>
        <h1 style={s.h1}>パスワードセキュリティガイド：2026年にアカウントを守る方法</h1>
        <p style={s.meta}>2026年12月 · 8分で読めます</p>

        <h2 style={s.h2}>はじめに</h2>
        <p style={s.p}>2026年、平均的な人は100以上のオンラインアカウントを管理しています。メール、銀行、SNS、ショッピング、動画配信、業務ツール — それぞれがハッカーの侵入口になり得ます。過去1年間で60億件以上のレコードがデータ漏洩で流出しており、最も一般的な攻撃方法は依然として最もシンプルなもの：弱いパスワードまたは使い回しのパスワードです。</p>

        <h2 style={s.h2}>なぜ多くのパスワードが破られるのか</h2>
        <p style={s.p}>2026年でも最も一般的なパスワードは「123456」「password」「qwerty」です。これらは1秒以内に突破されます。日本では「sakura」「nihon」「anata」なども危険です。「P@ssw0rd!」のような一見巧妙なパスワードでも、一般的な置換パターンをテストする辞書攻撃には数分で突破されます。人間の行動は予測可能で、私たちは名前、日付、パターンを使いがちです。</p>

        <h2 style={s.h2}>強力なパスワードの条件</h2>
        <p style={s.p}>強力なパスワードには3つの特性があります：長さ（16文字以上）、ランダム性（辞書の単語、名前、パターンを含まない）、一意性（アカウント間で使い回さない）。<Link href="/tools/password-generator" style={{ color: "#0D9488" }}>パスワードジェネレーター</Link>でこれらの条件を満たすパスワードを即座に生成しましょう。パスワードマネージャー（Bitwardenは無料）と組み合わせれば、1つのマスターパスワードを覚えるだけで済みます。</p>

        <h2 style={s.h2}>二要素認証（2FA）とパスキーの未来</h2>
        <p style={s.p}>最強のパスワードでも、サービス自体が侵害された場合は危険です。二要素認証（2FA）は第二の防御層を追加します。認証アプリ（Google Authenticator、Authy）、ハードウェアキー（YubiKey）、またはSMSでのコード確認をすべての対応アカウントで有効にしましょう。パスキーはパスワードの後継技術で、デバイスに保存された暗号鍵と生体認証で認証します。フィッシング、使い回し、総当たり攻撃が不可能です。Google、Apple、Microsoftが対応済みです。</p>

        <h2 style={s.h2}>セキュリティツールキット</h2>
        <p style={s.p}><Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>テキスト暗号化ツール</Link>でAES-256-GCM暗号化により機密テキストを保護できます。<Link href="/tools/password-generator" style={{ color: "#0D9488" }}>パスワードジェネレーター</Link>で強力なパスワードを生成し、<Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>プライバシーポリシー</Link>でウェブサイト訪問者のデータ取り扱いを適切に説明しましょう。漏洩が発生した場合は、すぐにパスワードを変更し、2FAを有効にし、haveibeenpwned.comで確認してください。</p>

        <Link href="/tools/password-generator" style={s.cta}>無料で強力なパスワードを生成する →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
