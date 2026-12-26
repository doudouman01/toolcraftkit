import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "프리랜서에게 필수인 무료 AI 도구 10선 (2026년)",
  description: "프리랜서의 작업 시간을 절약하는 무료 AI 도구 10가지. 콘텐츠 작성, 청구서, 이미지 편집 등.",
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
        <h1 style={s.h1}>프리랜서에게 필수인 무료 AI 도구 10선 (2026년)</h1>
        <p style={s.meta}>2026년 12월 · 8분 읽기</p>

        <h2 style={s.h2}>프리랜서에게 AI 도구가 중요한 이유</h2>
        <p style={s.p}>2026년 프리랜서는 작가, 디자이너, 회계사, 마케터, 프로젝트 매니저의 모든 역할을 혼자 수행해야 합니다. AI 기반 무료 도구를 활용하면 반복적인 작업을 자동화하고, 클라이언트가 실제로 비용을 지불하는 창의적 작업에 집중할 수 있습니다. 한국의 프리랜서 시장은 빠르게 성장하고 있으며, 크몽, 숨고 등의 플랫폼에서 활동하는 프리랜서들에게 효율화 도구는 필수입니다. 구독료 없이 사용할 수 있는 10가지 필수 도구를 소개합니다.</p>

        <h2 style={s.h2}>1-3. 콘텐츠 작성과 청구서</h2>
        <p style={s.p}><Link href="/tools/ai-content-rewriter" style={{ color: "#0D9488" }}>AI 콘텐츠 리라이터</Link>로 초안을 다듬어 더 깔끔한 문장과 적절한 표현을 제안받을 수 있습니다. <Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>AI 프롬프트 생성기</Link>로 블로그, 이메일, SNS 콘텐츠에 최적화된 구조적 프롬프트를 만들 수 있습니다. <Link href="/tools/invoice-generator" style={{ color: "#0D9488" }}>청구서 생성기</Link>로 로고가 포함된 전문적인 청구서를 몇 초 만에 만들어 PDF로 내보낼 수 있습니다. 깔끔한 청구서는 전문성을 보여주는 첫 번째 단계입니다.</p>

        <h2 style={s.h2}>4-6. 이미지, 보안, QR코드</h2>
        <p style={s.p}><Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>이미지 압축기</Link>는 눈에 보이는 품질 저하 없이 파일 크기를 최대 80%까지 줄여줍니다. <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>비밀번호 생성기</Link>로 각 계정에 고유한 강력한 비밀번호를 만들어 보안을 강화하세요. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR코드 생성기</Link>로 명함에 포트폴리오 링크를, 견적서에 결제 링크를 추가할 수 있습니다. 네이버, 카카오 등 한국 플랫폼의 프로필에도 QR코드가 유용합니다.</p>

        <h2 style={s.h2}>7-10. 문서, 이력서, 텍스트 비교, AI 공개</h2>
        <p style={s.p}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF 병합</Link>으로 제안서, 계약서, 포트폴리오를 하나로 합칠 수 있습니다. <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>이력서 빌더</Link>로 ATS 호환 이력서를 만들어 더 좋은 프로젝트를 확보하세요. <Link href="/tools/text-compare" style={{ color: "#0D9488" }}>텍스트 비교 도구</Link>로 클라이언트의 수정 사항을 한눈에 파악할 수 있습니다. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>AI 공개문 생성기</Link>로 AI 사용에 대한 투명한 공개문을 작성하세요.</p>

        <h2 style={s.h2}>무료 도구가 프리랜서에게 중요한 이유</h2>
        <p style={s.p}>구독료는 쌓이면 큰 금액이 됩니다. 월 5,000원짜리 도구 여러 개가 모이면 수익을 압박합니다. 계정 등록 없이 사용하는 무료 도구는 비용 부담 없이 효율적으로 작업할 수 있게 해줍니다. 여기 소개한 10가지 도구는 프리랜서의 시간을 가장 많이 소비하는 작업을 커버합니다. 북마크해두고 매일 활용하세요.</p>

        <Link href="/tools/invoice-generator" style={s.cta}>무료로 청구서 만들기 →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
