import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QRコードマーケティング完全戦略ガイド（2026年版）",
  description: "QRコードをマーケティングに活用する方法。飲食店メニュー、名刺、商品パッケージ、イベントでの活用法。",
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
        <h1 style={s.h1}>QRコードマーケティング完全戦略ガイド（2026年版）</h1>
        <p style={s.meta}>2026年12月 · 8分で読めます</p>

        <h2 style={s.h2}>2026年にQRコードが効果的な理由</h2>
        <p style={s.p}>QRコードはパンデミックをきっかけに日本で爆発的に普及し、2026年には標準的なマーケティングツールになりました。すべてのスマートフォンカメラがネイティブに読み取れるため、アプリのインストールは不要です。物理的な世界からデジタルプレゼンスへの即座のスキャン・トゥ・アクション接続は、QRコードならではの強みです。日本はQRコード発祥の地であり、決済からマーケティングまで世界で最も活用が進んでいる市場です。</p>

        <h2 style={s.h2}>活用例1：飲食店とカフェ</h2>
        <p style={s.p}>QRコードによるデジタルメニューは、印刷コストを削減し、メニューの即座更新を可能にし、外国人観光客向けの多言語対応を実現します。各テーブルにQRコードを設置して、メニュー、注文システム、Googleレビューページにリンクさせましょう。食後にはレシートにQRコードを印刷し、LINEの友だち追加やポイントカード登録へ誘導できます。<Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QRコードジェネレーター</Link>なら10秒で作成できます。</p>

        <h2 style={s.h2}>活用例2：名刺・ネットワーキング と 3：商品パッケージ</h2>
        <p style={s.p}>名刺のQRコードは手動の連絡先入力を不要にします。vCard（デジタル名刺）にリンクさせれば、スキャンした人が即座に名前、電話、メール、ウェブサイトを保存できます。ポートフォリオ、LinkedIn、予約ページへのリンクも効果的です。商品パッケージでは、組み立て手順、使い方動画、保証登録、再注文リンク、リサイクル情報などにQRコードを活用できます。食品パッケージならレシピや産地情報へのリンクも可能です。</p>

        <h2 style={s.h2}>活用例4-5：イベント・不動産 と デザインのベストプラクティス</h2>
        <p style={s.p}>イベントではチェックイン、セッションフィードバック、登壇者情報の共有にQRコードが活躍します。不動産では物件看板にQRコードを設置して、バーチャルツアーや間取り図にリンクさせれば、通りがかりの人がスマートフォンで即座に物件情報を閲覧できます。デザイン面では、QRコードは最低2×2cm（約0.8×0.8インチ）のサイズが必要です。「メニューを見る」「予約する」「10%オフ」などの短いCTAを添えましょう。印刷前に複数デバイスでテストし、リンク先はモバイル対応ページにしてください。<Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QRコードジェネレーター</Link>でPNG（デジタル用）またはSVG（印刷用）としてダウンロードできます。</p>

        <Link href="/tools/qr-code-generator" style={s.cta}>無料でQRコードを生成する →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
