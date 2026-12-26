import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marketing Mã QR: Hướng Dẫn Chiến Lược Toàn Diện 2026",
  description: "Học cách dùng mã QR cho marketing. Nhà hàng, danh thiếp, bao bì, sự kiện — với QR code generator miễn phí.",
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
        <h1 style={s.h1}>Marketing Mã QR: Hướng Dẫn Chiến Lược Toàn Diện 2026</h1>
        <p style={s.meta}>Tháng 12 2026 · 8 phút đọc</p>

        <p style={s.p}>Mã QR đã đi từ xu hướng mới sang thiết yếu trong đại dịch, và năm 2026 chúng là phần chuẩn của bộ công cụ marketing. Mọi camera smartphone đọc chúng tự nhiên — không cần ứng dụng. Cầu nối tức thì giữa thế giới vật lý và kỹ thuật số này làm mã QR đặc biệt mạnh mẽ cho doanh nghiệp. Tại Việt Nam, mã QR đã trở thành phương thức thanh toán chính — từ quán cà phê nhỏ đến siêu thị lớn đều sử dụng QR để thanh toán qua MoMo, ZaloPay và VNPay.</p>
        <h2 style={s.h2}>Nhà Hàng và Quán Cà Phê</h2>
        <p style={s.p}>Menu kỹ thuật số qua mã QR giảm chi phí in, cho phép cập nhật tức thì và cung cấp truy cập đa ngôn ngữ cho khách du lịch. Đặt mã QR trên mỗi bàn liên kết với menu hoặc trang đánh giá Google. Sau bữa ăn, mã QR thứ hai trên hóa đơn có thể liên kết với chương trình khách hàng thân thiết. Tạo bằng <Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Code Generator</Link> trong 10 giây. Tại Việt Nam, hầu hết nhà hàng và quán cà phê đã sử dụng QR code cho cả menu lẫn thanh toán.</p>
        <h2 style={s.h2}>Danh Thiếp và Networking</h2>
        <p style={s.p}>Mã QR trên danh thiếp loại bỏ việc nhập liên hệ thủ công. Liên kết với vCard để máy quét tự động lưu tên, điện thoại, email và website. Tốt hơn nữa: liên kết với portfolio, LinkedIn hoặc trang đặt lịch Calendly. Người quét chuyển từ gặp bạn sang lên lịch follow-up chỉ bằng một chạm.</p>
        <h2 style={s.h2}>Bao Bì Sản Phẩm</h2>
        <p style={s.p}>Thương hiệu e-commerce sử dụng mã QR trên bao bì cho giá trị hậu mua: hướng dẫn lắp ráp, video how-to, đăng ký bảo hành, link đặt lại hoặc thông tin tái chế. Mã QR trên bao bì thực phẩm có thể liên kết với công thức, chi tiết dinh dưỡng hoặc thông tin nguồn gốc. Cho thương hiệu Việt Nam bán trên Shopee và Lazada, mã QR trên bao bì giúp kết nối lại với khách hàng sau khi bán qua sàn.</p>
        <h2 style={s.h2}>Sự Kiện và Hội Nghị</h2>
        <p style={s.p}>Ban tổ chức sử dụng mã QR cho check-in (quét vé, bỏ qua hàng chờ), phản hồi (quét cuối buổi nói chuyện), networking (quét badge diễn giả cho bio và slides) và kích hoạt nhà tài trợ. Cho gian hàng triển lãm, mã QR liên kết với form thu thập lead thay thế bát danh thiếp — và dữ liệu đi thẳng vào CRM.</p>
        <h2 style={s.h2}>Bất Động Sản</h2>
        <p style={s.p}>Mã QR trên biển Bán/Cho Thuê, tờ rơi và tài liệu open house liên kết với tour ảo, sơ đồ mặt bằng, giá và form liên hệ. Người đi ngang quét mà không dừng, xem căn hộ trên điện thoại và đặt lịch xem — tất cả từ vỉa hè. Cho môi giới bất động sản Việt Nam, mỗi lần quét là một khách hàng tiềm năng.</p>
        <h2 style={s.h2}>Thực Hành Tốt Nhất Cho Thiết Kế QR</h2>
        <p style={s.p}>Kích thước quan trọng — ít nhất 2×2 cm để quét đáng tin cậy. Thêm call-to-action ngắn: &quot;Quét để xem menu&quot;, &quot;Quét để đặt lịch&quot;, &quot;Quét để giảm 10%&quot;. Test mỗi mã QR trên nhiều thiết bị trước khi in. Dùng URL rút gọn nếu đích có thể thay đổi. Và luôn liên kết tới trang tối ưu cho mobile.</p>
        <h2 style={s.h2}>Tạo Mã QR Miễn Phí</h2>
        <p style={s.p}><Link href="/tools/qr-code-generator" style={{ color: "#0D9488" }}>QR Code Generator</Link> tạo mã QR độ phân giải cao cho mọi URL trong vài giây. Tải dạng PNG cho sử dụng kỹ thuật số hoặc SVG cho in — SVG co giãn mọi kích thước không mất chất lượng. Không cần tài khoản, không watermark. Kết hợp với <Link href="/tools/barcode-generator" style={{ color: "#0D9488" }}>Barcode Generator</Link> cho quản lý kho sản phẩm.</p>

        <Link href="/tools/qr-code-generator" style={s.cta}>Tạo Mã QR Miễn Phí →</Link>
      </main>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 20px" }}><Footer /></div>
    </>
  );
}
