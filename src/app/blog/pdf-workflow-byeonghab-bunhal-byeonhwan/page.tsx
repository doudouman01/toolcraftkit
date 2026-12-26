import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF 워크플로우 가이드: 병합, 분할, 변환, 압축",
  description: "무료 도구로 PDF를 병합, 분할, 압축, 변환하는 방법. 브라우저 내 처리로 안전하고 간편.",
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
        <h1 style={s.h1}>PDF 워크플로우 완벽 가이드: 병합, 분할, 변환, 압축</h1>
        <p style={s.meta}>2026년 12월 · 8분 읽기</p>

        <h2 style={s.h2}>PDF 작업이 어려운 이유</h2>
        <p style={s.p}>PDF는 보편적인 문서 포맷입니다. 계약서, 청구서, 보고서, 발표 자료가 모두 PDF입니다. 하지만 편집이 어렵고, 파일이 너무 커서 이메일로 보내지 못하는 경우가 많습니다. 이 가이드에서는 무료 브라우저 기반 도구로 모든 PDF 작업을 안전하게 처리하는 방법을 소개합니다.</p>

        <h2 style={s.h2}>병합과 분할</h2>
        <p style={s.p}><Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF 병합</Link>으로 여러 문서를 하나로 합치세요. 드래그&드롭으로 순서를 변경하고 다운로드합니다. 모든 처리가 브라우저에서 이루어져 파일이 외부 서버로 전송되지 않습니다. <Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>PDF 분할</Link>로 필요한 페이지만 추출할 수 있습니다. 매뉴얼의 특정 섹션이나 계약서의 일부를 별도 PDF로 저장하세요.</p>

        <h2 style={s.h2}>압축과 변환</h2>
        <p style={s.p}><Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>PDF 압축기</Link>로 파일 크기를 대폭 줄일 수 있습니다. 20MB 스캔 문서를 3MB까지 축소하는 것도 가능합니다. <Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF→Word 변환</Link>으로 편집 가능하게 변환하고, <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word→PDF 변환</Link>으로 최종 납품물을 만드세요. <Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>이미지→PDF</Link>와 <Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>텍스트→PDF</Link>로 다양한 형식을 PDF화할 수 있습니다.</p>

        <h2 style={s.h2}>보안: 브라우저 기반 처리의 중요성</h2>
        <p style={s.p}>대부분의 온라인 PDF 도구는 파일을 서버에 업로드하여 처리합니다. 기밀 계약서나 재무제표가 인터넷을 통해 제3자 서버에 저장될 수 있습니다. 우리의 PDF 도구는 pdf-lib 라이브러리를 사용하여 브라우저 내에서 직접 처리합니다. 파일이 디바이스를 떠나지 않으므로, 한국의 개인정보보호법 관점에서도 가장 안전한 선택입니다.</p>

        <Link href="/tools/pdf-merge" style={s.cta}>무료로 PDF 병합하기 →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
