---
title: "Màu ánh sáng, kính lọc và ánh sáng môi trường"
sources: [ni-mv-lighting, basler-shutter-types]
terms: [optical-filter, polarizer, strobe-lighting, contrast]
verified: false
---

## Mục tiêu bài học
- Chọn màu ánh sáng để tăng tương phản giữa vật và nền.
- Chống ảnh hưởng của ánh sáng môi trường.
- Biết đánh đổi khi dùng kính phân cực.

## Lý thuyết

### Màu ánh sáng
NI:
- Vật **cùng màu** ánh sáng thì sáng lên, màu **đối diện** trên vòng màu thì tối đi. Chọn màu để vật và nền chênh nhau nhiều nhất.
- Ánh sáng trắng làm nổi mọi màu nhưng có thể là "thỏa hiệp" về tương phản.
- **Hồng ngoại:** phản xạ phụ thuộc vật liệu hơn màu → xóa khác biệt màu khi không cần; xuyên nhựa tốt hơn.
- **Ánh sáng xanh lam** xuyên ít → hợp chi tiết nông trên bề mặt (vết khắc laser, cao su đen).
- Cảm biến CMOS nhạy hồng ngoại hơn CCD; nên chọn đỉnh phổ của đèn trùng vùng nhạy của cảm biến.

### Ánh sáng môi trường
NI nêu ba cách chủ động xử lý ánh sáng môi trường:
1. **Đèn chớp công suất cao, thời gian ngắn:** lấn át ánh sáng môi trường (nhưng có nhược điểm về công thái học, chi phí).
2. **Che chắn vật lý** (vỏ, tấm chắn).
3. **Kính lọc bước sóng:** ví dụ đèn LED đỏ 660 nm + kính lọc 660 nm chặn được đèn trần.

Đèn chớp còn có lợi cho vật chạy nhanh (chương 1.2) và bắt buộc với camera màn trập GRR (Basler).

### Kính lọc và kính phân cực
- Camera màu thường có sẵn kính lọc chặn hồng ngoại (cho qua dưới 700 nm), vì hồng ngoại làm sai màu.
- **Kính phân cực** theo cặp (trước đèn, trước ống kính) giảm chói, phát hiện ứng suất trong vật trong suốt; nhưng làm giảm ánh sáng tới **2½ f-stop**. NI khuyên thử đổi hình học hoặc kiểu đèn trước.

![Màu ánh sáng đổi tương phản; kính lọc chặn ánh sáng môi trường](../images/t5-mau-loc.svg)

## Ví dụ trên máy thực tế
**Kiểm nhãn đỏ trên hộp trắng, cạnh cửa sổ xưởng:**
- Camera đơn sắc + đèn xanh lục: nhãn đỏ thành tối, hộp trắng sáng → tương phản cao.
- Ánh nắng thay đổi trong ngày làm kết quả không ổn định → thêm kính lọc khớp màu đèn và tấm che.
- Kiểm bằng mẫu ở các giờ khác nhau, kể cả lúc nắng gắt.

## Lưu ý theo hãng
- Kính lọc lắp ren trước ống kính; bước sóng của kính lọc phải khớp bước sóng đèn (tra datasheet đèn và kính lọc).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
