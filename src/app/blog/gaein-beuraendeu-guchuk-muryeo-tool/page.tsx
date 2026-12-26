import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "무료 도구로 온라인 개인 브랜드 구축하는 방법 (2026년)",
  description: "무료 도구로 개인 브랜드 구축. 이메일 서명, 파비콘, QR코드, 이력서, SNS 콘텐츠까지.",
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
        <h1 style={s.h1}>무료 도구로 온라인 개인 브랜드 구축하는 방법 (2026년)</h1>
        <p style={s.meta}>2026년 12월 · 8분 읽기</p>

        <h2 style={s.h2}>개인 브랜드가 중요한 이유</h2>
        <p style={s.p}>개인 브랜드는 사람들이 당신의 이름을 검색할 때 찾는 것입니다. 2026년, 채용 담당자, 클라이언트, 협력자 모두 연락하기 전에 당신을 검색합니다. 한국에서는 링크드인뿐 아니라 브런치, 노션, 개인 블로그 등이 개인 브랜딩의 중요한 채널입니다. 전문적인 온라인 존재감을 구축하는 데 디자이너나 마케팅 예산은 필요 없습니다.</p>

        <h2 style={s.h2}>이메일 서명, 파비콘, 비주얼 아이덴티티</h2>
        <p style={s.p}><Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>이메일 서명 생성기</Link>로 이름, 직함, 전화번호, 웹사이트, SNS 링크가 포함된 HTML 서명을 만드세요. <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>파비콘 생성기</Link>로 브라우저 탭 아이콘을 만들어 웹사이트의 완성도를 높이세요. <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>컬러 팔레트 생성기</Link>로 브랜드 컬러 2~3색을 정하고 모든 채널에서 통일하세요.</p>

        <h2 style={s.h2}>프로필 이미지, 이력서, QR코드</h2>
        <p style={s.p}><Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>이미지 리사이저</Link>로 플랫폼별 적절한 크기로 프로필 사진을 조정하세요. <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>배경 제거</Link>로 깔끔한 프로필 사진을 만들고, <Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>이력서 빌더</Link>로 ATS 호환 이력서를 작성하세요. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR코드</Link>를 명함에 추가하여 포트폴리오나 링크드인으로 바로 연결되게 하세요.</p>

        <h2 style={s.h2}>SNS 콘텐츠와 일관성의 힘</h2>
        <p style={s.p}><Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>해시태그 생성기</Link>로 적절한 해시태그를 찾고, <Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>AI 프롬프트 생성기</Link>로 콘텐츠 아이디어를 발상하세요. <Link href="/tools/signature-generator" style={{ color: "#0D9488" }}>서명 생성기</Link>로 계약서와 제안서에 사용할 디지털 서명을 만드세요. 개인 브랜딩의 핵심은 화려함이 아니라 일관성입니다. 같은 색상, 같은 사진, 같은 톤을 모든 플랫폼에서 유지하세요. 이 무료 도구들로 비용 없이 전문적인 일관성을 달성할 수 있습니다.</p>

        <Link href="/tools/email-signature-generator" style={s.cta}>무료로 이메일 서명 만들기 →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
