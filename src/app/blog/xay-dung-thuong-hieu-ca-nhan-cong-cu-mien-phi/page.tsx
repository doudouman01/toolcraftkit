import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cách Xây Dựng Thương Hiệu Cá Nhân Online Với Công Cụ Miễn Phí (2026)",
  description: "Xây dựng thương hiệu cá nhân miễn phí — logo, QR code, chữ ký email, CV và nội dung mạng xã hội.",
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
        <h1 style={s.h1}>Cách Xây Dựng Thương Hiệu Cá Nhân Online Với Công Cụ Miễn Phí (2026)</h1>
        <p style={s.meta}>Tháng 12 2026 · 8 phút đọc</p>

        <p style={s.p}>Thương hiệu cá nhân là điều người ta tìm thấy khi tìm kiếm tên bạn. Năm 2026, điều này quan trọng hơn bao giờ hết — nhà tuyển dụng, khách hàng và cộng tác viên đều Google bạn trước khi liên hệ. Tin tốt là xây dựng sự hiện diện online chuyên nghiệp không cần designer, developer hay ngân sách marketing. Đây là cách làm với công cụ miễn phí, bắt đầu ngay hôm nay. Tại Việt Nam, nơi thị trường freelance và kinh doanh online đang bùng nổ, thương hiệu cá nhân là chìa khóa để nổi bật.</p>
        <h2 style={s.h2}>Bước 1: Chữ Ký Email Chuyên Nghiệp</h2>
        <p style={s.p}>Mỗi email là cơ hội branding. Chữ ký email chuyên nghiệp bao gồm tên, chức danh, điện thoại, website và link mạng xã hội. <Link href="/tools/email-signature-generator" style={{ color: "#0D9488" }}>Email Signature Generator</Link> tạo chữ ký HTML hoạt động trong Gmail, Outlook, Apple Mail và mọi email client lớn. Mất 2 phút và nâng cấp ngay mọi tin nhắn bạn gửi.</p>
        <h2 style={s.h2}>Bước 2: Favicon Cho Website</h2>
        <p style={s.p}>Favicon — icon nhỏ trong tab trình duyệt — là yếu tố branding bị đánh giá thấp nhất trên web. Không có nó, website trông chưa hoàn thiện. <Link href="/tools/favicon-generator" style={{ color: "#0D9488" }}>Favicon Generator</Link> tạo tất cả kích thước icon cần thiết từ một ảnh duy nhất.</p>
        <h2 style={s.h2}>Bước 3: Nội Dung Hình Ảnh Có Thương Hiệu</h2>
        <p style={s.p}>Nhận diện hình ảnh nhất quán xây dựng sự nhận biết. Dùng <Link href="/tools/color-palette" style={{ color: "#0D9488" }}>Color Palette Generator</Link> để xác định màu thương hiệu — chọn 2-3 màu và dùng nhất quán. <Link href="/tools/css-gradient-generator" style={{ color: "#0D9488" }}>CSS Gradient Generator</Link> tạo background tùy chỉnh cho header. Và <Link href="/tools/font-generator" style={{ color: "#0D9488" }}>Font Generator</Link> giúp tạo kiểu chữ đặc biệt.</p>
        <h2 style={s.h2}>Bước 4: Tối Ưu Ảnh Hồ Sơ</h2>
        <p style={s.p}>Ảnh hồ sơ xuất hiện trên mọi nền tảng. Dùng <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link> cho kích thước riêng từng platform (400×400 cho LinkedIn, 500×500 cho Twitter). <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Background Remover</Link> cho headshot nền trong suốt sạch. Và <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link> đảm bảo ảnh tải nhanh.</p>
        <h2 style={s.h2}>Bước 5: CV và Portfolio</h2>
        <p style={s.p}><Link href="/tools/resume-builder" style={{ color: "#0D9488" }}>Resume Builder</Link> tạo CV chuyên nghiệp, tương thích ATS. Xuất PDF. Cho người sáng tạo, gộp công việc tốt nhất thành portfolio bằng <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> — gộp case study, screenshot dự án và lời chứng thực thành một tài liệu hoàn chỉnh.</p>
        <h2 style={s.h2}>Bước 6: Mã QR Trên Vật Liệu Vật Lý</h2>
        <p style={s.p}>Danh thiếp, badge hội nghị, portfolio in — vật liệu vật lý vẫn quan trọng. <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>Mã QR</Link> trên danh thiếp liên kết tới portfolio, LinkedIn hoặc trang đặt lịch. Kết nối gặp gỡ trực tiếp với kết nối online. Đặc biệt hữu ích tại các sự kiện networking ở TP.HCM và Hà Nội.</p>
        <h2 style={s.h2}>Bước 7: Nội Dung Mạng Xã Hội</h2>
        <p style={s.p}>Đăng bài nhất quán xây dựng uy tín. Dùng <Link href="/tools/hashtag-generator" style={{ color: "#0D9488" }}>Hashtag Generator</Link> cho hashtag phù hợp. <Link href="/tools/ai-prompt-generator" style={{ color: "#0D9488" }}>AI Prompt Generator</Link> giúp brainstorm ý tưởng nội dung. Và <Link href="/tools/meme-generator" style={{ color: "#0D9488" }}>Meme Generator</Link> tạo nội dung hình ảnh chia sẻ được tăng engagement.</p>
        <h2 style={s.h2}>Nhất Quán Là Chiến Lược</h2>
        <p style={s.p}>Cùng màu sắc, cùng ảnh, cùng định dạng tên, cùng tông chuyên nghiệp — trên mọi nền tảng, mọi tài liệu, mọi tương tác. Xây dựng thương hiệu cá nhân không phải nổi bật — mà là được nhận ra và đáng tin cậy. Những công cụ miễn phí này giúp sự nhất quán đó trở nên khả thi mà không cần chi cho designer hoặc agency branding. Bắt đầu với bước có tác động lớn nhất ngay lập tức.</p>

        <Link href="/tools/email-signature-generator" style={s.cta}>Tạo Chữ Ký Email Miễn Phí →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
