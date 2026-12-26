import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDFワークフロー完全ガイド：結合・分割・変換・圧縮",
  description: "無料ツールでPDFを結合、分割、圧縮、変換する方法。ブラウザ内処理で安全・簡単。",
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
        <h1 style={s.h1}>PDFワークフロー完全ガイド：結合・分割・変換・圧縮</h1>
        <p style={s.meta}>2026年12月 · 8分で読めます</p>

        <h2 style={s.h2}>はじめに</h2>
        <p style={s.p}>PDFは普遍的な文書フォーマットです。契約書、請求書、報告書、プレゼン資料、申請書など、あらゆるビジネス文書がPDFとして存在します。しかし、PDFの編集は難しく、ファイルサイズが大きすぎてメールで送れないこともあります。このガイドでは、無料のブラウザベースツールを使って、あらゆるPDFタスクを安全に処理する方法を紹介します。</p>

        <h2 style={s.h2}>結合：複数のPDFを1つにまとめる</h2>
        <p style={s.p}>最も一般的なPDFタスクは結合です。<Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF結合ツール</Link>にファイルをドラッグ&ドロップし、サムネイルをドラッグして順序を変更し、結合されたPDFをダウンロードするだけです。すべてブラウザ内で処理されるため、文書が外部サーバーに送信されることはありません。契約書、財務書類、個人情報を含む文書も安心して扱えます。</p>

        <h2 style={s.h2}>分割と圧縮</h2>
        <p style={s.p}><Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>PDF分割ツール</Link>で必要なページだけを抽出できます。マニュアルの特定セクション、契約書の一部、レポートのグラフなど、視覚的にページを選択して別のPDFとして保存できます。大きなPDFはメールの添付制限を超え、ストレージを圧迫します。<Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>PDF圧縮ツール</Link>は、埋め込み画像を最適化してファイルサイズを大幅に削減します。20MBのスキャン文書を3MBまで縮小することも可能です。</p>

        <h2 style={s.h2}>変換：PDFとWordの相互変換</h2>
        <p style={s.p}>PDFを編集したい場合は、まずWordに変換しましょう。<Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF→Word変換ツール</Link>はフォーマット、テーブル、画像を保持しながら編集可能にします。逆に、<Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word→PDF変換ツール</Link>は最終納品物や公式文書の作成に不可欠です。さらに、<Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>画像→PDF変換ツール</Link>でスキャンした書類を、<Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>テキスト→PDF変換ツール</Link>でメモや指示書をPDF化できます。</p>

        <h2 style={s.h2}>セキュリティ：ブラウザベース処理の重要性</h2>
        <p style={s.p}>ほとんどのオンラインPDFツールは、ファイルをサーバーにアップロードして処理します。つまり、あなたの機密文書がインターネットを経由し、第三者のサーバーに数時間から数日間保存される可能性があります。当社のPDFツールは、pdf-libライブラリを使用してブラウザ内で直接処理するため、ファイルがデバイスから離れることはありません。日本の個人情報保護法やGDPRの観点からも、ローカル処理は最も安全な選択です。</p>

        <Link href="/tools/pdf-merge" style={s.cta}>無料でPDFを結合する →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
