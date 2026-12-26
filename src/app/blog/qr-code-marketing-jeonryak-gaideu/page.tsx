import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QR코드 마케팅 완벽 전략 가이드 (2026년)",
  description: "QR코드를 마케팅에 활용하는 방법. 음식점 메뉴, 명함, 제품 패키지, 이벤트 활용법.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← 블로그로 돌아가기</Link>
        <h1 style={s.h1}>QR코드 마케팅 완벽 전략 가이드 (2026년)</h1>
        <p style={s.meta}>2026년 12월 · 8분 읽기</p>

        <h2 style={s.h2}>2026년 QR코드가 효과적인 이유</h2>
        <p style={s.p}>QR코드는 팬데믹 이후 한국에서 일상의 일부가 되었습니다. 카카오페이, 네이버페이 등 모바일 결제와 결합되어 소비자에게 매우 익숙합니다. 모든 스마트폰 카메라가 네이티브로 읽을 수 있어 앱 설치가 필요 없습니다. 오프라인에서 온라인으로의 즉각적인 연결은 QR코드만의 강점입니다.</p>

        <h2 style={s.h2}>활용 사례: 음식점, 명함, 패키지</h2>
        <p style={s.p}>디지털 메뉴는 인쇄 비용을 줄이고 즉시 업데이트가 가능합니다. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR코드 생성기</Link>로 각 테이블에 메뉴 링크를 배치하세요. 명함에 QR코드를 넣으면 vCard로 연결하여 이름, 전화번호, 이메일을 즉시 저장할 수 있습니다. 카카오톡 오픈채팅이나 네이버 예약 링크로 연결하는 것도 효과적입니다. 제품 패키지에는 조립 설명서, 사용법 동영상, 보증 등록 링크를 QR코드로 제공할 수 있습니다.</p>

        <h2 style={s.h2}>활용 사례: 이벤트와 부동산</h2>
        <p style={s.p}>이벤트에서 QR코드는 체크인, 세션 피드백, 연사 정보 공유, 스폰서 활성화에 활용됩니다. 부동산에서는 매물 간판에 QR코드를 부착하여 가상 투어, 평면도, 가격 정보에 연결하면 지나가는 사람이 스마트폰으로 즉시 매물 정보를 확인할 수 있습니다.</p>

        <h2 style={s.h2}>디자인 베스트 프랙티스</h2>
        <p style={s.p}>QR코드는 최소 2×2cm 크기여야 안정적으로 스캔됩니다. 짧은 CTA를 옆에 추가하세요: "메뉴 보기", "예약하기", "10% 할인". 인쇄 전 여러 기기에서 테스트하고, 랜딩 페이지는 반드시 모바일 최적화해야 합니다. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR코드 생성기</Link>로 PNG(디지털용) 또는 SVG(인쇄용)로 다운로드하세요. <Link href="/tools/barcode-generator" style={{ color: "#0D9488" }}>바코드 생성기</Link>와 함께 사용하면 제품 재고 관리에도 활용할 수 있습니다.</p>

        <Link href="/tools/qr-code-generator" style={s.cta}>무료로 QR코드 만들기 →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
