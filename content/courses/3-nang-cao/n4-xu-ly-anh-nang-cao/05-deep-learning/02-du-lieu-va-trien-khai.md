---
title: "Dữ liệu và triển khai deep learning trên dây chuyền"
sources: [wiki-anomaly-detection, wiki-machine-vision, wiki-cnn]
terms: [anomaly-detection, training-data, inference, deep-learning]
verified: false
---

## Mục tiêu bài học
- Phân biệt học có giám sát và phát hiện bất thường.
- Biết quy trình thu dữ liệu, huấn luyện, kiểm chứng, triển khai.
- Biết theo dõi mô hình sau khi đưa vào sản xuất.

## Lý thuyết

### Có giám sát hay phát hiện bất thường
**Phát hiện bất thường** là tìm các mẫu hiếm, **khác đáng kể** so với đa số dữ liệu (Wikipedia). Ba kiểu:
- **Có giám sát:** cần tập dữ liệu gán nhãn "bình thường" và "bất thường", huấn luyện bộ phân loại. Ít dùng vì thường **thiếu dữ liệu lỗi có nhãn**.
- **Bán giám sát:** thường dựng mô hình của **hành vi bình thường** từ dữ liệu bình thường, rồi xem mẫu mới có khớp mô hình không.
- **Không giám sát:** dữ liệu không nhãn; dùng phổ biến nhất.

Trên dây chuyền, **ảnh hàng tốt** thường dễ thu hơn ảnh lỗi (lỗi hiếm). Vì vậy cách học từ hàng tốt rồi báo "khác thường" hợp với giai đoạn đầu; khi đã gom đủ ảnh lỗi thì có thể huấn luyện phân loại có giám sát để biết **loại lỗi**.

![Có giám sát: học cả tốt và lỗi; bất thường: học hàng tốt, báo khác thường](../images/n4-giam-sat-bat-thuong.svg)

### Quy trình
1. **Cố định phần "vật lý":** camera, ống kính, chiếu sáng ổn định như vision thường; deep learning không thay được ảnh xấu không ổn định.
2. **Thu ảnh:** đủ biến thể thật (lô vật liệu, ca, mùa); tách riêng **tập kiểm tra độc lập**.
3. **Gán nhãn** (nếu có giám sát): thống nhất tiêu chí lỗi với bộ phận chất lượng.
4. **Huấn luyện**, rồi đánh giá trên tập kiểm tra: tỉ lệ lỗi bị bỏ sót, tỉ lệ hàng tốt bị loại nhầm.
5. **Triển khai suy luận** trên phần cứng đủ mạnh, kiểm thời gian xử lý so với chu kỳ máy.
6. **Theo dõi:** lưu ảnh bị loại và ảnh nghi ngờ; khi đổi sản phẩm, đổi nhà cung cấp vật liệu, đổi chiếu sáng thì đánh giá lại, bổ sung dữ liệu.

### Ghép với PLC
Kết quả trả về PLC giống vision thường (khóa C5, T3): đạt/không đạt, mã loại lỗi, độ tin cậy. PLC xử lý loại hàng, đếm, báo động như trước.

## Ví dụ trên máy thực tế
**Kiểm vết bẩn trên nắp nhựa trắng:**
- Tuần đầu: thu 2000 ảnh nắp tốt, huấn luyện mô hình bất thường; mọi nắp "khác thường" bị loại và lưu ảnh.
- Bộ phận QC xem ảnh bị loại, gán nhãn: vết bẩn, trầy, nắp tốt bị loại nhầm.
- Sau đó huấn luyện phân loại có giám sát để báo đúng loại lỗi, giảm loại nhầm.

Các con số là minh họa.

## Lưu ý theo hãng
- Định dạng mô hình, cách xuất sang thiết bị chạy suy luận, yêu cầu GPU tùy công cụ của từng hãng.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
