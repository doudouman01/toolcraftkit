import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web画像最適化の完全ガイド（2026年版）",
  description: "ウェブサイトの画像を最適化する方法を解説。圧縮、リサイズ、フォーマット変換でCore Web Vitalsを改善。",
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
        <h1 style={s.h1}>Web画像最適化の完全ガイド（2026年版）</h1>
        <p style={s.meta}>2026年12月 · 8分で読めます</p>

        <h2 style={s.h2}>画像最適化が重要な理由</h2>
        <p style={s.p}>画像は平均的なWebページの総容量の50%以上を占めています。最適化されていない画像は、ページの読み込み速度を低下させ、Googleの検索順位を下げ、直帰率を上昇させる最大の原因です。GoogleはCore Web VitalsをランキングのVital指標として使用しており、LCP（Largest Contentful Paint）が2.5秒以下であれば「良好」と評価されます。4秒を超えると、ペナルティの対象になります。画像を最適化することは、コードに触れずにLCPを改善する最速の方法です。</p>

        <h2 style={s.h2}>ステップ1：画像を圧縮する</h2>
        <p style={s.p}><Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>画像圧縮ツール</Link>はスマートなアルゴリズムで不要なメタデータを削除し、カラーデータを最適化しながら、人間の目には同一に見える画質を維持します。ほとんどの写真は目に見える品質の劣化なしに60〜80%圧縮できます。バッチ処理機能で、フォルダ全体を一括で圧縮できます。日本のECサイトでは商品画像が多いため、一括圧縮は特に効果的です。</p>

        <h2 style={s.h2}>ステップ2：適切なサイズにリサイズする</h2>
        <p style={s.p}>800×600ピクセルの表示エリアに4000×3000ピクセルの画像をアップロードするのは、ユーザーが見ない余分なピクセルに帯域幅を浪費しています。<Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>画像リサイズツール</Link>でアスペクト比を維持しながら正確なサイズに変更しましょう。ブログ画像は幅1200px、サムネイルは400×400pxが適切です。</p>

        <h2 style={s.h2}>ステップ3：最適なフォーマットを選ぶ</h2>
        <p style={s.p}>JPEGは写真に最適で、グラデーションや複雑な色を小さなファイルサイズで処理できます。PNGは透明度のあるグラフィック（ロゴ、アイコン）に最適です。WebPはJPEGやPNGより25〜30%小さいファイルサイズで同等の品質を提供し、すべてのモダンブラウザでサポートされています。<Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>画像フォーマット変換ツール</Link>でフォーマット間を品質劣化なしに変換できます。iPhoneで撮影したHEIC画像は<Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>HEIC→JPG変換ツール</Link>でワンクリック変換できます。</p>

        <h2 style={s.h2}>最適化チェックリスト</h2>
        <p style={s.p}>画像をアップロードする前に確認してください：圧縮済みか？実際の表示サイズに合わせたか？最適なフォーマットか？説明的なファイル名か？alt属性を設定したか？すべてYesなら公開準備完了です。大量の画像を扱うサイトには、<Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>圧縮</Link>→<Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>リサイズ</Link>→フォーマット変換→リネーム→アップロードのワークフローがお勧めです。50枚の画像でも10分以内に完了できます。</p>

        <Link href="/tools/image-compressor" style={s.cta}>無料で画像を圧縮する →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
