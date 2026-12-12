// Thanh toán (Phase 6, 12/12/2026): CHƯA NỐI CỔNG THANH TOÁN. Không có endpoint nào gọi file này.
// TODO chủ dự án trước khi bật FEATURE_PRICING:
//  1. Chọn nhà cung cấp (ví dụ cổng nội địa hỗ trợ QR/thẻ) và lấy khoá ở môi trường test.
//  2. Tạo đơn ở server: giá lấy từ cấu hình server (KHÔNG tin giá trình duyệt gửi lên), lưu vv:order:<id> { uid, plan, amount, status }.
//  3. Nhận webhook có kiểm chữ ký, đổi trạng thái đơn, cộng quyền gói cho tài khoản (vv:user:<id>.plan, hết hạn).
//  4. Hoàn tiền và đối soát theo mục "Phí, hủy gói và hoàn tiền" trên trang Điều khoản.
//  5. Hạn mức AI theo gói phải đếm ở server (rateLimit theo uid), không dựa vào bộ đếm trên trình duyệt.
export class PaymentsNotReady extends Error {
  constructor() { super('Thanh toán chưa mở.'); this.status = 501; }
}
export async function createCheckout(/* { uid, plan } */) { throw new PaymentsNotReady(); }
export async function handleWebhook(/* req */) { throw new PaymentsNotReady(); }
