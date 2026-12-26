import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "웹 이미지 최적화 완벽 가이드 (2026년)",
  description: "웹사이트 이미지 최적화 방법. 압축, 리사이즈, 포맷 변환으로 Core Web Vitals 개선.",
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
        <h1 style={s.h1}>웹 이미지 최적화 완벽 가이드 (2026년)</h1>
        <p style={s.meta}>2026년 12월 · 8분 읽기</p>

        <h2 style={s.h2}>이미지 최적화가 중요한 이유</h2>
        <p style={s.p}>이미지는 평균 웹페이지 용량의 50% 이상을 차지합니다. 최적화되지 않은 이미지는 페이지 로딩 속도를 저하시키고, 구글 검색 순위를 떨어뜨리며, 이탈률을 높이는 가장 큰 원인입니다. 구글은 Core Web Vitals를 순위 요소로 사용하며, LCP(Largest Contentful Paint)가 2.5초 이하여야 '양호' 판정을 받습니다. 네이버와 다음 같은 한국 검색엔진도 페이지 속도를 중요시합니다. 로딩 시간 1초 지연은 전환율을 7% 감소시킵니다.</p>

        <h2 style={s.h2}>1단계: 이미지 압축</h2>
        <p style={s.p}><Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>이미지 압축기</Link>는 불필요한 메타데이터를 제거하고 컬러 데이터를 최적화하면서 육안으로는 동일하게 보이는 품질을 유지합니다. 대부분의 사진은 눈에 보이는 품질 저하 없이 60~80% 압축할 수 있습니다. 배치 처리로 폴더 전체를 한 번에 압축하세요.</p>

        <h2 style={s.h2}>2-3단계: 리사이즈와 포맷 선택</h2>
        <p style={s.p}>800×600 표시 영역에 4000×3000 이미지를 업로드하면 사용자가 볼 수 없는 픽셀에 대역폭을 낭비합니다. <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>이미지 리사이저</Link>로 종횡비를 유지하면서 적절한 크기로 조정하세요. JPEG는 사진에, PNG는 투명 그래픽에, WebP는 JPEG/PNG보다 25-30% 작은 파일로 동일 품질을 제공합니다. <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>이미지 포맷 변환기</Link>로 포맷 간 변환이 가능합니다. iPhone HEIC 사진은 <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>HEIC→JPG 변환기</Link>로 원클릭 변환하세요.</p>

        <h2 style={s.h2}>최적화 체크리스트</h2>
        <p style={s.p}>업로드 전 확인: 압축했는가? 실제 표시 크기에 맞췄는가? 최적 포맷인가? 설명적 파일명인가? alt 텍스트를 설정했는가? 대량 이미지는 <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>압축</Link> → <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>리사이즈</Link> → 포맷 변환 → 리네임 → 업로드 순서로 처리하세요. 50장도 10분이면 완료됩니다.</p>

        <Link href="/tools/image-compressor" style={s.cta}>무료로 이미지 압축하기 →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
