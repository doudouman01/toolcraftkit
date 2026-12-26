import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "小規模事業者に必須の無料法律文書テンプレート7選",
  description: "プライバシーポリシー、利用規約、NDA、免責事項など、事業に必須の法律文書を無料で作成。",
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
        <h1 style={s.h1}>小規模事業者に必須の無料法律文書テンプレート7選</h1>
        <p style={s.meta}>2026年12月 · 8分で読めます</p>

        <h2 style={s.h2}>はじめに</h2>
        <p style={s.p}>適切な法律文書なしにビジネスを運営するのは、保険なしで車を運転するようなものです。問題が起きるまではすべて順調に見えます。弁護士にカスタム文書を依頼すると数十万円かかりますが、無料の法律文書ジェネレーターを使えば、数分でプロフェッショナルなテンプレートを作成でき、ビジネスを初日から保護できます。</p>

        <h2 style={s.h2}>1. プライバシーポリシー</h2>
        <p style={s.p}>ウェブサイトが個人データを収集する場合、プライバシーポリシーは法的義務です。日本の個人情報保護法、EUのGDPR、カリフォルニアのCCPAなど、各国の法律が違反に対して罰金を科します。<Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>プライバシーポリシージェネレーター</Link>は、あなたのデータ収集慣行に基づいた包括的なポリシーを2分以内に作成します。ウェブサイトのフッターに追加しましょう。</p>

        <h2 style={s.h2}>2. 利用規約 と 3. NDA（秘密保持契約）</h2>
        <p style={s.p}>利用規約は、ユーザーとの関係のルールを定めます。<Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>利用規約ジェネレーター</Link>で、あなたのビジネスタイプに合わせた文書を作成できます。また、パートナーや外注先と機密情報を共有する前に、<Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>NDAジェネレーター</Link>で秘密保持契約を作成しましょう。フリーランサーやエージェンシーにとって、クライアントの情報を保護するNDAは特に重要です。</p>

        <h2 style={s.h2}>4. 法的免責事項 と 5. GDPR対応</h2>
        <p style={s.p}>ブロガー、コンサルタント、アフィリエイトマーケターには免責事項が必要です。<Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>法的免責事項ジェネレーター</Link>で一般的な免責事項からアフィリエイト開示まで作成できます。欧州の顧客とビジネスする場合、<Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>GDPRリクエストジェネレーター</Link>でデータアクセス・削除要請への対応テンプレートを準備しておくことが法的に必要です。</p>

        <h2 style={s.h2}>6. 契約書テンプレート と 7. AI開示文</h2>
        <p style={s.p}>すべてのビジネス関係は書面の合意から始めるべきです。<Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>契約書テンプレートジェネレーター</Link>でフリーランス契約、サービス契約を作成できます。さらに2026年、AIツールの使用が標準化する中、<Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>AI開示文ジェネレーター</Link>で透明性のある開示文を作成することは、信頼構築と法的準備の両方に貢献します。</p>

        <h2 style={s.h2}>弁護士に相談すべきタイミング</h2>
        <p style={s.p}>無料の法律文書ジェネレーターは優れた出発点ですが、すべての状況で法的アドバイスの代わりにはなりません。複雑な知的財産問題、雇用紛争、重大な賠償責任、国際契約の管轄権問題など、財務的リスクが高い状況では弁護士への相談をお勧めします。それ以外の基本的な文書については、無料ジェネレーターでゼロコストで90%をカバーできます。</p>

        <Link href="/tools/privacy-policy-generator" style={s.cta}>無料でプライバシーポリシーを作成する →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
