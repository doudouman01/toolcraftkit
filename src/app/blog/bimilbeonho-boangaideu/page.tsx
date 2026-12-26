import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "비밀번호 보안 가이드: 2026년 계정을 보호하는 방법",
  description: "강력한 비밀번호 만드는 법과 계정 보호 방법. 무료 비밀번호 생성기와 보안 모범 사례.",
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
        <h1 style={s.h1}>비밀번호 보안 가이드: 2026년 계정을 보호하는 방법</h1>
        <p style={s.meta}>2026년 12월 · 8분 읽기</p>

        <h2 style={s.h2}>현재 보안 상황</h2>
        <p style={s.p}>2026년 평균적인 사람은 100개 이상의 온라인 계정을 관리합니다. 이메일, 뱅킹, SNS, 쇼핑, 스트리밍, 업무 도구 — 각각이 해커의 침입구가 될 수 있습니다. 지난 1년간 60억 건 이상의 기록이 데이터 유출로 노출되었으며, 가장 흔한 공격 방법은 여전히 약한 비밀번호와 비밀번호 재사용입니다.</p>

        <h2 style={s.h2}>강력한 비밀번호의 조건</h2>
        <p style={s.p}>가장 많이 사용되는 비밀번호는 여전히 "123456", "password", "qwerty"입니다. 1초 이내에 뚫립니다. 강력한 비밀번호는 길이(16자 이상), 무작위성(사전 단어나 패턴 없음), 고유성(계정 간 재사용 금지)이 필요합니다. <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>비밀번호 생성기</Link>로 이 조건을 충족하는 비밀번호를 즉시 생성하세요. 비밀번호 관리자(Bitwarden 무료)와 함께 사용하면 마스터 비밀번호 하나만 기억하면 됩니다.</p>

        <h2 style={s.h2}>이중 인증(2FA)과 패스키</h2>
        <p style={s.p}>최강의 비밀번호도 서비스 자체가 침해되면 위험합니다. 이중 인증(2FA)으로 두 번째 보안 계층을 추가하세요. 인증 앱(Google Authenticator), 하드웨어 키(YubiKey), SMS 코드를 모든 지원 계정에서 활성화하세요. 패스키는 비밀번호의 미래입니다. 디바이스에 저장된 암호화 키와 생체 인증으로 인증합니다. 피싱, 재사용, 무차별 대입이 불가능합니다.</p>

        <h2 style={s.h2}>데이터 유출 시 대처법</h2>
        <p style={s.p}>사용하는 서비스에서 데이터 유출이 발생하면 즉시 행동하세요: <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>비밀번호 생성기</Link>로 새 비밀번호를 생성하세요. 같은 비밀번호를 다른 곳에서도 사용했다면 모두 변경하세요. 2FA를 활성화하고, haveibeenpwned.com에서 이메일을 확인하세요. <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>텍스트 암호화</Link>로 민감한 텍스트를 보호하고, <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>개인정보처리방침</Link>으로 웹사이트 방문자의 데이터 취급을 설명하세요.</p>

        <Link href="/tools/password-generator" style={s.cta}>무료로 강력한 비밀번호 생성 →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
