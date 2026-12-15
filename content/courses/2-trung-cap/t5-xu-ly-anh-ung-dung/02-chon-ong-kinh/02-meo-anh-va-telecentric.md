---
title: "Méo ảnh và ống kính telecentric"
sources: [wiki-distortion-optics, wiki-telecentric-lens, wiki-camera-resectioning]
terms: [lens-distortion, telecentric-lens, camera-calibration]
verified: false
---

## Mục tiêu bài học
- Nhận biết méo hình thùng và méo hình gối.
- Hiểu vì sao phép đo cần chú ý méo và phối cảnh.
- Biết khi nào dùng ống kính telecentric.

## Lý thuyết

### Méo ống kính
Méo thường gặp nhất là **méo đối xứng xuyên tâm**:
- **Méo hình thùng** (barrel): độ phóng đại **giảm** khi ra xa tâm; đường thẳng không qua tâm bị cong ra ngoài.
- **Méo hình gối** (pincushion): độ phóng đại **tăng** khi ra xa tâm; đường thẳng cong vào trong.
- Hai loại tăng theo **bình phương khoảng cách** tới tâm ảnh: vật ở góc ảnh bị ảnh hưởng nhiều nhất.

Hệ quả cho phép đo: mm/pixel ở góc ảnh khác ở tâm ảnh. Đo chính xác cần **hiệu chuẩn** để sửa méo (chương 4.3), hoặc để vật cần đo gần tâm ảnh.

![Méo hình thùng và méo hình gối](../images/t5-meo-anh.svg)

### Phối cảnh
Với ống kính thường (entocentric), vật **gần hơn trông to hơn**. Nếu chiều cao vật thay đổi, mm/pixel thay đổi theo, phép đo sai dù đã hiệu chuẩn ở một độ cao.

### Ống kính telecentric
- Độ phóng đại **không phụ thuộc khoảng cách** tới vật (trong một dải) và góc nhìn không đổi trên toàn trường nhìn.
- Vì vậy được dùng cho **đo lường** bằng vision, khi cần kích thước, hình dạng chính xác bất kể vật nằm xa gần bao nhiêu.
- Loại **hai phía telecentric** (bi-telecentric) giữ độ phóng đại không đổi cả khi khoảng cách tới cảm biến thay đổi.
- Thông số chính: độ phóng đại, khoảng cách làm việc, kích thước cảm biến tối đa; ống telecentric thật không có vòng lấy nét.

Đánh đổi: thấu kính đầu tiên của ống telecentric phía vật phải **ít nhất bằng vật lớn nhất cần chụp**, nên thường lớn hơn nhiều so với ngàm camera; đây là một lý do ống telecentric to và đắt.

## Ví dụ trên máy thực tế
**Đo đường kính lỗ trên chi tiết có độ dày thay đổi ±2 mm:**
- Ống kính thường: mặt trên gần camera hơn khi chi tiết dày → lỗ trông to hơn → đo sai theo độ dày.
- Đổi sang ống kính telecentric + đèn nền: kích thước ảnh không đổi theo khoảng cách, cạnh sắc, đo ổn định.

## Lưu ý theo hãng
- Ống telecentric ghi độ phóng đại (ví dụ 0,5×) thay vì tiêu cự; FOV = kích thước cảm biến / độ phóng đại.
- Thông số méo (%) có trong datasheet ống kính.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
