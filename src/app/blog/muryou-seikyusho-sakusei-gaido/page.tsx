import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "5分で無料のプロフェッショナルな請求書を作成する方法",
  description: "無料で請求書を作成する方法をステップバイステップで解説。ロゴ追加、明細記載、PDF出力まで。",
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
        <h1 style={s.h1}>5分でプロフェッショナルな請求書を作成する方法（無料）</h1>
        <p style={s.meta}>2026年12月 · 8分で読めます</p>

        <h2 style={s.h2}>はじめに</h2>
        <p style={s.p}>プロフェッショナルな請求書は、単に支払いを請求するだけでなく、あなたがビジネスに真剣であることを伝えます。整った請求書を受け取ったクライアントは、より早く支払い、より信頼し、再び依頼する可能性が高くなります。多くの請求書ソフトは月額料金がかかりますが、無料ツールを使えば5分以内にプロフェッショナルな請求書を作成できます。</p>

        <h2 style={s.h2}>請求書に必要な要素</h2>
        <p style={s.p}>請求書には以下の要素が必要です：事業者名と連絡先、取引先の名前と住所、一意の請求書番号、発行日と支払期限、サービスや商品の明細（数量と単価）、税込み合計金額、そして支払い方法。日本のインボイス制度では、適格請求書発行事業者の登録番号も記載が必要です。これらの情報が欠けていると、混乱が生じて支払いが遅れます。</p>

        <h2 style={s.h2}>ステップ1〜3：基本情報の入力</h2>
        <p style={s.p}><Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>無料請求書ジェネレーター</Link>を開きましょう。アカウント登録不要で、すべてブラウザ内で処理されます。まず事業者名、住所、メールアドレス、電話番号を入力します。ロゴがあればアップロードしましょう。ロゴの有無は、アマチュアとプロフェッショナルの印象を分ける最大の違いです。次にクライアント情報を入力します。正確な請求先情報は、経理部門を通す際の遅延を防ぎます。</p>

        <h2 style={s.h2}>ステップ4〜6：明細と支払条件の設定</h2>
        <p style={s.p}>サービスや商品を個別の行として記載し、説明、数量、単価を入力します。「Webデザイン」より「ホームページデザイン（デスクトップ＋モバイル対応）」の方が明確です。支払期限は「月末締め翌月末払い」や「Net 30」が一般的です。銀行振込、PayPal、クレジットカードなど受け付ける支払方法を明記し、エクスポートボタンでPDFとしてダウンロードします。</p>

        <h2 style={s.h2}>早く支払ってもらうためのヒント</h2>
        <p style={s.p}>納品後すぐに請求書を送りましょう。待てば待つほど優先度が下がります。請求書にお礼のメッセージを添えると印象が良くなります。定期クライアントには毎月の請求スケジュールを設定しましょう。<Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>契約書テンプレートジェネレーター</Link>で事前に合意を文書化し、<Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QRコード</Link>で支払いページへの即座のアクセスを提供すれば、支払いまでの摩擦を最小限に抑えられます。</p>

        <Link href="/tools/invoice-generator" style={s.cta}>無料で請求書を作成する →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
