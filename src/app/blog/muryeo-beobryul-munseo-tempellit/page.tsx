import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "소규모 사업자를 위한 필수 무료 법률 문서 템플릿 7선",
  description: "개인정보처리방침, 이용약관, NDA, 면책조항 등 사업에 필수인 법률 문서를 무료로 생성.",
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
        <h1 style={s.h1}>소규모 사업자를 위한 필수 무료 법률 문서 템플릿 7선</h1>
        <p style={s.meta}>2026년 12월 · 8분 읽기</p>

        <h2 style={s.h2}>법률 문서가 필요한 이유</h2>
        <p style={s.p}>적절한 법률 문서 없이 사업을 운영하는 것은 보험 없이 차를 운전하는 것과 같습니다. 문제가 생기기 전까지는 괜찮아 보입니다. 변호사에게 맞춤 문서를 의뢰하면 수백만 원이 들지만, 무료 법률 문서 생성기를 사용하면 몇 분 만에 전문적인 템플릿을 만들 수 있습니다.</p>

        <h2 style={s.h2}>1-3. 개인정보처리방침, 이용약관, NDA</h2>
        <p style={s.p}>웹사이트가 개인정보를 수집한다면 개인정보처리방침은 법적 의무입니다. 한국의 개인정보보호법, EU의 GDPR 등이 위반에 대해 과태료를 부과합니다. <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>개인정보처리방침 생성기</Link>로 2분 이내에 포괄적인 정책을 만드세요. <Link href="/tools/terms-of-service-generator" style={{ color: "#0D9488" }}>이용약관 생성기</Link>로 사용자와의 규칙을 정의하고, <Link href="/tools/nda-generator" style={{ color: "#0D9488" }}>NDA 생성기</Link>로 비밀유지계약을 작성하세요.</p>

        <h2 style={s.h2}>4-5. 면책조항과 GDPR 대응</h2>
        <p style={s.p}>블로거, 컨설턴트, 제휴 마케터에게 면책조항은 필수입니다. <Link href="/tools/legal-disclaimer-generator" style={{ color: "#0D9488" }}>면책조항 생성기</Link>로 일반 면책, 제휴 공개, 의료 면책 등을 콘텐츠 유형에 맞게 생성하세요. 유럽 고객과 거래한다면 <Link href="/tools/gdpr-request-generator" style={{ color: "#0D9488" }}>GDPR 요청 생성기</Link>로 데이터 접근·삭제 요청에 대한 응답 템플릿을 준비해야 합니다.</p>

        <h2 style={s.h2}>6-7. 계약서와 AI 공개문</h2>
        <p style={s.p}>모든 비즈니스 관계는 서면 합의로 시작해야 합니다. <Link href="/tools/contract-template-generator" style={{ color: "#0D9488" }}>계약서 템플릿 생성기</Link>로 프리랜서 계약, 서비스 계약을 작성하세요. <Link href="/tools/ai-disclosure-generator" style={{ color: "#0D9488" }}>AI 공개문 생성기</Link>로 AI 사용에 대한 투명한 공개문을 만들어 신뢰를 구축하세요. 변호사 상담이 필요한 경우: 복잡한 지식재산권 문제, 고용 분쟁, 국제 계약 등 재무적 위험이 큰 상황에서는 전문가 도움을 받으세요.</p>

        <Link href="/tools/privacy-policy-generator" style={s.cta}>무료로 개인정보처리방침 만들기 →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
