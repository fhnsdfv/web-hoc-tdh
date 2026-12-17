## Ý chính
- **Truyền thống** cần "khác biệt đơn giản" (lỗi tối, hàng tốt sáng); không tạo được thì bài toán khó.
- **Deep learning** bỏ yêu cầu đó, học từ nhiều ảnh (huấn luyện), rồi chạy suy luận; cần năng lực xử lý cao hơn. **CNN** tự học bộ lọc thay cho bộ lọc thiết kế bằng tay.
- **Chọn:** đo, định vị, đọc mã → truyền thống; lỗi đa dạng trên bề mặt tự nhiên, biến thể lớn → deep learning; thường kết hợp.
- **Phát hiện bất thường:** có giám sát (cần nhãn tốt/lỗi, ít dùng vì thiếu dữ liệu lỗi), bán giám sát (mô hình hành vi bình thường), không giám sát (phổ biến nhất).
- **Quy trình:** cố định phần vật lý → thu ảnh, tách tập kiểm tra → gán nhãn → huấn luyện, đánh giá bỏ sót và loại nhầm → triển khai, kiểm thời gian → theo dõi, bổ sung dữ liệu.

## Công thức cần nhớ
```
Truyền thống: kỹ sư chọn công cụ + ngưỡng
Deep learning: dữ liệu + huấn luyện → suy luận
Đánh giá: tỉ lệ bỏ sót lỗi, tỉ lệ loại nhầm hàng tốt
```

## Tự kiểm tra
1. Đo đường kính lỗ ±0,02 mm: deep learning hay truyền thống?
2. Vì sao học từ ảnh hàng tốt hợp với giai đoạn đầu?
3. Deep learning có thay được chiếu sáng kém không ổn định không?

<details><summary>Đáp án</summary>
1. Truyền thống (tìm cạnh, đo, hiệu chuẩn): kết quả số, kiểm chứng được.<br>2. Lỗi hiếm, thiếu ảnh lỗi có nhãn; ảnh hàng tốt dễ thu.<br>3. Không: phần chụp ảnh vẫn phải ổn định; dữ liệu thay đổi thì mô hình cần đánh giá lại.
</details>
