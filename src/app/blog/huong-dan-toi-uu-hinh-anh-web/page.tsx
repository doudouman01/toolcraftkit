import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hướng Dẫn Tối Ưu Hóa Hình Ảnh Cho Web (2026)",
  description: "Học cách tối ưu hình ảnh cho website nhanh hơn. Nén, thay đổi kích thước, chuyển đổi định dạng miễn phí.",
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
        <h1 style={s.h1}>Hướng Dẫn Toàn Diện Tối Ưu Hóa Hình Ảnh Cho Web (2026)</h1>
        <p style={s.meta}>Tháng 12 2026 · 7 phút đọc</p>

        <p style={s.p}>Hình ảnh chiếm hơn 50% tổng dung lượng của một trang web trung bình. Hình ảnh chưa được tối ưu là lý do số một khiến website tải chậm, xếp hạng thấp trên Google và mất khách truy cập do tỷ lệ thoát. Giải pháp rất đơn giản: nén, thay đổi kích thước và chuyển đổi hình ảnh trước khi tải lên. Hướng dẫn này đưa bạn qua toàn bộ quy trình sử dụng công cụ miễn phí — không cần Photoshop.</p>
        <h2 style={s.h2}>Tại Sao Tối Ưu Hình Ảnh Quan Trọng</h2>
        <p style={s.p}>Google sử dụng Core Web Vitals làm yếu tố xếp hạng, và Largest Contentful Paint (LCP) — thời gian để phần tử lớn nhất có thể nhìn thấy (thường là hình ảnh) tải xong — ảnh hưởng trực tiếp đến vị trí tìm kiếm. Trang tải trong 2,5 giây hoặc ít hơn được điểm &quot;Good&quot;. Trên 4 giây, bạn bị phạt. Tối ưu hình ảnh là cách nhanh nhất để cải thiện LCP mà không cần chạm vào code. Cho các sàn thương mại điện tử tại Việt Nam, tốc độ tải trang ảnh hưởng trực tiếp đến tỷ lệ chuyển đổi.</p>
        <h2 style={s.h2}>Bước 1: Nén Hình Ảnh</h2>
        <p style={s.p}>Nén giảm kích thước file mà không thay đổi chất lượng nhìn thấy được. <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link> sử dụng thuật toán thông minh để loại bỏ metadata không cần thiết và giảm dữ liệu màu trong khi giữ hình ảnh giống hệt với mắt thường. Hầu hết ảnh chụp có thể nén 60-80% mà không mất chất lượng. Xử lý hàng loạt cho phép nén cả thư mục cùng lúc.</p>
        <h2 style={s.h2}>Bước 2: Kích Thước Đúng</h2>
        <p style={s.p}>Upload ảnh 4000×3000 pixel cho vùng hiển thị 800×600 lãng phí băng thông vào pixel mà người dùng không bao giờ thấy. <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link> co giãn hình ảnh theo kích thước chính xác với tỷ lệ khung hình. Cho ảnh blog, 1200px chiều rộng là tối đa tốt. Cho thumbnail, 400×400px đáp ứng hầu hết nhu cầu.</p>
        <h2 style={s.h2}>Bước 3: Chọn Định Dạng Đúng</h2>
        <p style={s.p}>JPEG tốt nhất cho ảnh chụp — xử lý gradient và màu phức tạp tốt với kích thước nhỏ. PNG tốt nhất cho đồ họa có độ trong suốt — logo, icon, screenshot. WebP nhỏ hơn 25-30% so với JPEG và PNG với chất lượng tương đương, và được hỗ trợ bởi tất cả trình duyệt hiện đại. Dùng <Link href="/tools/image-format-converter" style={{ color: "#0D9488" }}>Image Format Converter</Link> để chuyển đổi giữa các định dạng. Cho hầu hết website Việt Nam năm 2026, WebP là lựa chọn tối ưu mặc định.</p>
        <h2 style={s.h2}>Bước 4: Trường Hợp Đặc Biệt</h2>
        <p style={s.p}>Ảnh iPhone dạng HEIC cần chuyển đổi trước khi dùng trên web — <Link href="/tools/heic-to-jpg" style={{ color: "#0D9488" }}>HEIC to JPG Converter</Link> xử lý chỉ bằng một cú click. File SVG cho icon và logo cần chuyển sang PNG bằng <Link href="/tools/svg-to-png" style={{ color: "#0D9488" }}>SVG to PNG Converter</Link> với tỷ lệ 2x hoặc 4x cho màn hình retina. Cho ảnh có nền rối, <Link href="/tools/background-remover" style={{ color: "#0D9488" }}>Background Remover</Link> tạo ảnh sản phẩm sạch, trong suốt.</p>
        <h2 style={s.h2}>Checklist Tối Ưu</h2>
        <p style={s.p}>Trước khi upload bất kỳ hình ảnh nào: Đã nén chưa? Kích thước đúng chưa (không lớn hơn vùng hiển thị)? Định dạng tối ưu chưa (WebP cho ảnh, PNG cho trong suốt, SVG cho icon)? Tên file mô tả chưa (không phải IMG_4523.jpg mà la giay-chay-bo-xanh.webp)? Có alt text cho SEO chưa? Nếu tất cả đều có, ảnh sẵn sàng.</p>
        <h2 style={s.h2}>Quy Trình Tối Ưu Hàng Loạt</h2>
        <p style={s.p}>Cho website lớn: gom tất cả ảnh vào một thư mục, nén hàng loạt bằng <Link href="/tools/image-compressor" style={{ color: "#0D9488" }}>Image Compressor</Link>, thay đổi kích thước hàng loạt bằng <Link href="/tools/image-resizer" style={{ color: "#0D9488" }}>Image Resizer</Link>, chuyển sang WebP khi phù hợp, đổi tên file với từ khóa, và upload. Toàn bộ quy trình cho 50 ảnh mất dưới 10 phút.</p>

        <Link href="/tools/image-compressor" style={s.cta}>Nén Hình Ảnh Miễn Phí →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
