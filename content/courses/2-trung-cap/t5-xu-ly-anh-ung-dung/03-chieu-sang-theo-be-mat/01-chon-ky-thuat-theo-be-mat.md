---
title: "Chọn kỹ thuật chiếu sáng theo bề mặt vật"
sources: [ni-mv-lighting, keyence-what-is-mv]
terms: [machine-vision-lighting, backlight, diffuse-lighting, bright-field, dark-field, contrast]
verified: false
---

## Mục tiêu bài học
- Phân loại bề mặt vật theo độ phản xạ và độ phẳng.
- Chọn kỹ thuật chiếu sáng theo bề mặt và yêu cầu kiểm tra.
- Lập được quy trình phân tích chiếu sáng trước khi mua đèn.

## Lý thuyết

### Hai đặc tính bề mặt quyết định
NI đưa ra sơ đồ chọn kỹ thuật chiếu sáng theo hai đặc tính chính của bề mặt:
- **Độ phản xạ:** mờ (matte), gương (mirror), hỗn hợp.
- **Độ phẳng và kết cấu:** phẳng, có nổi lõm, cong.

Càng về phía bề mặt bóng và nhiều nổi lõm, càng cần kiểu chiếu sáng chuyên dụng. Bề mặt **phẳng và mờ** gần như **không kén** hình học: kỹ thuật nào cũng có thể dùng được, miễn đạt các yêu cầu khác (khoảng cách, độ sáng…).

![Chọn kỹ thuật chiếu sáng theo độ phản xạ và độ phẳng bề mặt](../images/t5-chon-chieu-sang.svg)

### Gợi ý theo bề mặt (NI)
| Bề mặt, yêu cầu | Kỹ thuật |
|---|---|
| Cần bóng vật, đo kích thước, kiểm lỗ, khe | **Chiếu nền**; muốn tìm cạnh dưới pixel thì dùng ánh sáng đơn sắc (đỏ, lục, lam) |
| Cong, bóng (ví dụ chi tiết ô tô) | **Vòm khuếch tán**, đặt gần vật |
| Phẳng, bóng hoặc có kết cấu nổi lõm nhỏ | **Khuếch tán đồng trục** (on-axis) |
| Cần tương phản chung, làm rõ nổi lõm, bề mặt không quá bóng | **Trường sáng** có hướng |
| Vết xước, mép, chữ dập trên mặt bóng phẳng | **Trường tối** góc thấp |

### Quy trình phân tích (NI)
NI gợi ý trình tự phân tích làm danh mục kiểm tra:
1. **Môi trường kiểm tra:** chỗ cho camera, ống kính, đèn trong không gian 3 chiều; khoảng cách làm việc, FOV tối thiểu, tối đa.
2. **Đặc điểm vật:** đứng yên, di chuyển hay cấp theo bước? Tốc độ, chu kỳ? Có cần đèn chớp (tần số, thời gian bật)?
3. **Bề mặt:** phản xạ, hình dạng, màu, vật liệu.
4. Chọn kỹ thuật, màu ánh sáng, kính lọc; **thử trên mẫu thật**, gồm cả mẫu xấu nhất.

Mục tiêu chung (khóa C5): tăng tương phản ở chỗ cần kiểm, giảm tương phản chỗ khác, và ổn định khi vật, môi trường thay đổi.

## Ví dụ trên máy thực tế
| Bài toán | Bề mặt | Kỹ thuật |
|---|---|---|
| Đo đường kính vòng đệm thép | Phẳng, đo biên ngoài | Chiếu nền, đèn đỏ đơn sắc |
| Đọc mã in trên đáy lon | Cong, bóng | Vòm khuếch tán |
| Kiểm vết xước mặt kính điện thoại | Phẳng, gương | Trường tối góc thấp |
| Đọc mã dập (dot peen) trên kim loại | Phẳng, có lõm | Trường tối góc thấp |

## Lưu ý theo hãng
- Keyence liệt kê các loại đèn thường gặp: đèn vùng, đèn nền, đèn vòng, đèn hồng ngoại. Đèn vòm, đèn đồng trục là loại chuyên dụng; tra catalog hãng đèn để chọn đúng kích thước.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
