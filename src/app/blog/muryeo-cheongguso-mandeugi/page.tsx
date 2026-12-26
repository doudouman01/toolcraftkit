import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "5분 만에 무료로 전문적인 청구서 만드는 방법",
  description: "무료로 전문적인 청구서를 만드는 단계별 가이드. 로고 추가, 항목 입력, PDF 내보내기까지.",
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
        <h1 style={s.h1}>5분 만에 무료로 전문적인 청구서 만드는 방법</h1>
        <p style={s.meta}>2026년 12월 · 8분 읽기</p>

        <h2 style={s.h2}>전문적인 청구서의 중요성</h2>
        <p style={s.p}>전문적인 청구서는 단순히 결제를 요청하는 것 이상입니다. 당신이 비즈니스에 진지하다는 것을 전달합니다. 깔끔하게 정리된 청구서를 받은 클라이언트는 더 빨리 결제하고, 더 신뢰하며, 재의뢰할 가능성이 높습니다. 대부분의 청구서 소프트웨어는 월 사용료를 부과하지만, 무료 도구를 사용하면 5분 이내에 전문적인 청구서를 만들 수 있습니다.</p>

        <h2 style={s.h2}>청구서 필수 요소</h2>
        <p style={s.p}>청구서에는 다음이 반드시 포함되어야 합니다: 사업자명과 연락처, 거래처 이름과 주소, 고유한 청구서 번호, 발행일과 결제 기한, 서비스나 상품의 항목별 목록(수량과 단가), 세금 포함 총액, 수령 가능한 결제 방법. 한국에서는 사업자등록번호와 세금계산서 관련 정보도 중요합니다. 이 정보 중 하나라도 빠지면 혼란이 생기고 결제가 지연됩니다.</p>

        <h2 style={s.h2}>단계별 작성 가이드</h2>
        <p style={s.p}><Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>무료 청구서 생성기</Link>를 여세요. 계정 등록이 필요 없고 모든 처리가 브라우저에서 이루어집니다. 사업자 정보를 입력하고 로고를 업로드하세요. 로고 유무가 아마추어와 프로페셔널의 인상을 가르는 가장 큰 차이입니다. 클라이언트 정보를 입력한 후, 각 서비스를 개별 항목으로 나열하세요. 구체적으로 작성하면 추가 질문이 줄어듭니다.</p>

        <h2 style={s.h2}>결제 조건과 빠른 결제를 위한 팁</h2>
        <p style={s.p}>결제 기한(Net 15 또는 Net 30)을 설정하고 결제 방법을 명시하세요. 납품 직후에 청구서를 보내세요. 오래 기다릴수록 우선순위가 낮아집니다. 정기 클라이언트에게는 월간 청구 일정을 설정하세요. <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>계약서 템플릿 생성기</Link>로 업무 시작 전 합의를 문서화하고, <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR코드</Link>로 결제 페이지 링크를 인쇄 청구서에 추가하면 결제까지의 마찰을 최소화할 수 있습니다.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>무료로 청구서 만들기 →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
