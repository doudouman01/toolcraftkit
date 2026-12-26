import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hướng Dẫn PDF: Gộp, Tách, Chuyển Đổi và Nén PDF Miễn Phí",
  description: "Làm chủ quy trình PDF với công cụ miễn phí. Gộp, tách, nén và chuyển đổi — tất cả trong trình duyệt.",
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
        <h1 style={s.h1}>Hướng Dẫn PDF: Gộp, Tách, Chuyển Đổi và Nén</h1>
        <p style={s.meta}>Tháng 12 2026 · 7 phút đọc</p>

        <p style={s.p}>PDF là định dạng tài liệu phổ quát — hợp đồng, hóa đơn, báo cáo, bài thuyết trình và biểu mẫu đều tồn tại dưới dạng PDF. Nhưng làm việc với chúng có thể gây khó chịu: không thể chỉnh sửa dễ dàng, thường quá lớn để gửi email, và gộp hay trích xuất trang thường cần phần mềm đắt tiền. Hướng dẫn này cho bạn thấy cách xử lý mọi tác vụ PDF phổ biến bằng công cụ miễn phí trong trình duyệt giữ tài liệu riêng tư.</p>
        <h2 style={s.h2}>Gộp: Kết Hợp Nhiều PDF</h2>
        <p style={s.p}>Tác vụ PDF phổ biến nhất là gộp. <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>PDF Merge</Link> xử lý ngay lập tức. Kéo thả file, sắp xếp lại bằng thumbnail và tải PDF đã gộp. Mọi thứ xử lý trong trình duyệt — tài liệu không bao giờ rời thiết bị.</p>
        <h2 style={s.h2}>Tách: Trích Xuất Trang</h2>
        <p style={s.p}>Đôi khi bạn chỉ cần vài trang từ tài liệu lớn. <Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>PDF Split</Link> cho phép trích xuất trang đơn hoặc dải trang. Chọn trực quan, tách và tải. Không cần in và scan.</p>
        <h2 style={s.h2}>Nén: Giảm Kích Thước</h2>
        <p style={s.p}>PDF lớn vượt giới hạn email và làm chậm hệ thống quản lý tài liệu. <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>PDF Compressor</Link> giảm kích thước bằng cách tối ưu ảnh nhúng. Tài liệu scan 20 MB có thể giảm xuống 3 MB mà không mất chất lượng.</p>
        <h2 style={s.h2}>Chuyển Đổi: PDF sang Word và Word sang PDF</h2>
        <p style={s.p}>Cần chỉnh sửa PDF? Chuyển sang Word trước. <Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF to Word Converter</Link> giữ định dạng, bảng và hình ảnh trong khi cho phép chỉnh sửa. Ngược lại, <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word to PDF Converter</Link> tạo PDF có thể đọc phổ quát — thiết yếu cho deliverable cuối cùng và tài liệu chính thức.</p>
        <h2 style={s.h2}>Tạo: Ảnh và Văn Bản Thành PDF</h2>
        <p style={s.p}><Link href="/tools/image-to-pdf" style={{ color: "#0D9488" }}>Image to PDF Converter</Link> biến ảnh chụp tài liệu và screenshot thành file PDF chính thức. Cho tài liệu văn bản nhanh, <Link href="/tools/text-to-pdf" style={{ color: "#0D9488" }}>Text to PDF Converter</Link> tạo PDF sạch từ văn bản thuần. Và cho người dùng Markdown, <Link href="/tools/markdown-to-pdf" style={{ color: "#0D9488" }}>Markdown to PDF Converter</Link> render tài liệu có định dạng.</p>
        <h2 style={s.h2}>Bảo Mật: Tại Sao Công Cụ Trình Duyệt Quan Trọng</h2>
        <p style={s.p}>Hầu hết công cụ PDF online upload file lên server của họ. Điều này nghĩa là hợp đồng bí mật, báo cáo tài chính và tài liệu cá nhân đi qua internet. Công cụ PDF của chúng tôi xử lý mọi thứ cục bộ trong trình duyệt bằng thư viện JavaScript. File không bao giờ rời thiết bị — đặc biệt quan trọng cho doanh nghiệp Việt Nam tuân thủ Luật An ninh mạng.</p>
        <h2 style={s.h2}>Bộ Công Cụ PDF Đầy Đủ</h2>
        <p style={s.p}>Lưu bookmark những công cụ này và bạn không bao giờ cần phần mềm PDF đắt tiền nữa. <Link href="/tools/pdf-merge" style={{ color: "#0D9488" }}>Gộp PDF</Link> để kết hợp tài liệu. <Link href="/tools/pdf-split" style={{ color: "#0D9488" }}>Tách PDF</Link> để trích xuất trang. <Link href="/tools/pdf-compressor" style={{ color: "#0D9488" }}>Nén PDF</Link> để giảm kích thước. <Link href="/tools/pdf-to-word" style={{ color: "#0D9488" }}>PDF sang Word</Link> để chỉnh sửa. <Link href="/tools/word-to-pdf" style={{ color: "#0D9488" }}>Word sang PDF</Link> để hoàn thiện. Tất cả miễn phí, tất cả trong trình duyệt.</p>

        <Link href="/tools/pdf-merge" style={s.cta}>Gộp PDF Miễn Phí →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
