import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hướng Dẫn Bảo Mật Mật Khẩu: Bảo Vệ Tài Khoản Năm 2026",
  description: "Học cách tạo mật khẩu mạnh và bảo vệ tài khoản khỏi bị xâm nhập. Password generator miễn phí và mẹo bảo mật.",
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
        <Link href="/blog" style={{ fontSize: 13, color: "#0D9488", textDecoration: "none", marginBottom: 16, display: "block" }}>← Quay lại Blog</Link>
        <h1 style={s.h1}>Hướng Dẫn Bảo Mật Mật Khẩu: Bảo Vệ Tài Khoản Của Bạn Năm 2026</h1>
        <p style={s.meta}>Tháng 12 2026 · 7 phút đọc</p>

        <p style={s.p}>Năm 2026, người dùng trung bình quản lý hơn 100 tài khoản online. Email, ngân hàng, mạng xã hội, mua sắm, streaming, công cụ làm việc — mỗi tài khoản là điểm xâm nhập tiềm năng cho hacker. Rò rỉ dữ liệu đã phơi bày hơn 6 tỷ bản ghi trong năm qua, và vector tấn công phổ biến nhất vẫn là đơn giản nhất: mật khẩu yếu hoặc dùng lại. Hướng dẫn này giải thích cách bảo vệ bản thân. Tại Việt Nam, số vụ tấn công mạng nhắm vào người dùng cá nhân và doanh nghiệp nhỏ tăng mạnh.</p>
        <h2 style={s.h2}>Tại Sao Hầu Hết Mật Khẩu Thất Bại</h2>
        <p style={s.p}>Mật khẩu phổ biến nhất năm 2026 vẫn là &quot;123456&quot;, &quot;password&quot; và &quot;qwerty&quot;. Chúng có thể bị bẻ trong chưa đầy một giây. Ngay cả mật khẩu có vẻ thông minh như &quot;MatKhau123!&quot; cũng bị phá trong vài phút bằng tấn công từ điển. Vấn đề cơ bản là con người có thể dự đoán được — chúng ta dùng tên, ngày sinh và mẫu có vẻ ngẫu nhiên với mình nhưng tầm thường với máy tính.</p>
        <h2 style={s.h2}>Điều Gì Làm Mật Khẩu Mạnh</h2>
        <p style={s.p}>Mật khẩu mạnh có ba thuộc tính: độ dài (ít nhất 16 ký tự), tính ngẫu nhiên (không từ điển, tên hoặc mẫu) và tính duy nhất (không bao giờ dùng lại). <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link> tạo mật khẩu đáp ứng tiêu chí này ngay lập tức. Tạo mật khẩu duy nhất cho mỗi tài khoản.</p>
        <h2 style={s.h2}>Giải Pháp Password Manager</h2>
        <p style={s.p}>Không ai có thể nhớ 100 mật khẩu ngẫu nhiên 16 ký tự. Đó là lý do password manager tồn tại. Công cụ như Bitwarden (miễn phí), 1Password hoặc trình quản lý tích hợp trong Chrome, Safari và Firefox lưu mật khẩu trong vault mã hóa, tự động điền trên trang đăng nhập và đồng bộ giữa các thiết bị. Bạn nhớ một mật khẩu chính mạnh, manager lo phần còn lại.</p>
        <h2 style={s.h2}>Xác Thực Hai Yếu Tố (2FA)</h2>
        <p style={s.p}>Ngay cả mật khẩu mạnh nhất cũng có thể bị xâm phạm nếu dịch vụ bị rò rỉ. 2FA thêm lớp thứ hai: sau mật khẩu, bạn xác nhận danh tính bằng mã từ ứng dụng authenticator (Google Authenticator, Authy), khóa phần cứng (YubiKey) hoặc SMS. Bật 2FA trên mọi tài khoản hỗ trợ — đặc biệt email, ngân hàng và mạng xã hội.</p>
        <h2 style={s.h2}>Phải Làm Gì Sau Khi Bị Rò Rỉ</h2>
        <p style={s.p}>Nếu dịch vụ thông báo rò rỉ dữ liệu, hành động ngay: đổi mật khẩu bằng <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link> cho mật khẩu ngẫu nhiên mới. Nếu dùng mật khẩu giống ở nơi khác, đổi ở mọi nơi. Bật 2FA. Kiểm tra haveibeenpwned.com. Và theo dõi tài khoản cho hoạt động bất thường.</p>
        <h2 style={s.h2}>Tương Lai Với Passkey</h2>
        <p style={s.p}>Passkey là thay thế mật khẩu đang nổi lên — khóa mật mã lưu trên thiết bị xác thực bằng sinh trắc học (vân tay, nhận diện khuôn mặt). Google, Apple và Microsoft hỗ trợ passkey. Chúng không thể bị đánh cắp, dùng lại hoặc brute-force. Cho đến khi được áp dụng hoàn toàn, mật khẩu mạnh duy nhất + 2FA vẫn là tiêu chuẩn vàng.</p>
        <h2 style={s.h2}>Bộ Công Cụ Bảo Mật</h2>
        <p style={s.p}>Mã hóa văn bản nhạy cảm trước khi chia sẻ bằng <Link href="/tools/text-encryption" style={{ color: "#0D9488" }}>Text Encryption</Link> — dùng mã hóa AES-256-GCM ngay trong trình duyệt. Tạo mật khẩu mạnh bằng <Link href="/tools/password-generator" style={{ color: "#0D9488" }}>Password Generator</Link>. Và bảo vệ dữ liệu khách truy cập bằng <Link href="/tools/privacy-policy-generator" style={{ color: "#0D9488" }}>Chính Sách Bảo Mật</Link> phù hợp.</p>

        <Link href="/tools/password-generator" style={s.cta}>Tạo Mật Khẩu Mạnh Miễn Phí →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
