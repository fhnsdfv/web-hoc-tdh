---
title: "Đo lường chính xác với ống kính telecentric"
sources: [wiki-telecentric-lens, ni-mv-lighting, wiki-camera-resectioning]
terms: [telecentric-lens, backlight, subpixel, camera-calibration, field-of-view]
verified: false
---

## Mục tiêu bài học
- Hiểu sâu vì sao ống telecentric giúp đo chính xác.
- Biết các thông số chọn ống telecentric.
- Thiết kế được trạm đo dùng telecentric và đèn nền.

## Lý thuyết

### Nhắc lại (khóa T5)
Ống kính thường (entocentric): vật gần hơn trông to hơn. Ống **telecentric phía vật**: độ phóng đại **không phụ thuộc khoảng cách** tới vật (trong một dải) và **góc nhìn không đổi** trên toàn trường nhìn. Vì vậy dùng cho **đo lường**: xác định kích thước, hình dạng chính xác bất kể vật xa gần.

### Thêm vài đặc điểm (Wikipedia)
- **Hai phía telecentric** (bi-telecentric): độ phóng đại không đổi cả khi khoảng cách vật **và** khoảng cách tới cảm biến thay đổi → đo chính xác hơn.
- Thông số đặc trưng: **độ phóng đại**, **khoảng cách làm việc**, **vòng ảnh hoặc kích thước cảm biến tối đa**.
- Ống telecentric thật **không có vòng lấy nét**.
- Thấu kính đầu tiên phải **ít nhất bằng vật lớn nhất** cần chụp; thường lớn hơn nhiều so với ngàm camera.
- Ống telecentric to hơn **không** "nhanh" hơn (không thu nhiều sáng hơn) như ống kính thường to hơn.

![Ống kính thường và telecentric: ảnh kích thước thay đổi và không đổi theo khoảng cách](../images/n4-telecentric.svg)

### Trường nhìn
```
FOV = Kích thước cảm biến / Độ phóng đại
```
Ví dụ cảm biến rộng 11,3 mm, ống 0,25× → FOV ≈ 45 mm.

### Ghép với đèn nền
NI khuyên dùng **chiếu nền**, ánh sáng **đơn sắc**, khi cần tìm cạnh dưới pixel (khóa T5). Kết hợp telecentric + đèn nền cho bóng vật sắc cạnh, kích thước không đổi theo độ cao → cấu hình hay gặp trong đo kích thước chi tiết.

### Vẫn cần hiệu chuẩn
Telecentric giảm lỗi phối cảnh nhưng vẫn cần hiệu chuẩn hệ số mm/pixel và sửa méo (khóa T5) bằng mẫu chuẩn.

## Ví dụ trên máy thực tế
**Đo đường kính chốt 8 mm ±0,01 mm, chốt nằm lệch độ cao ±1 mm trên đồ gá:**
- Ống telecentric 0,5×, cảm biến 11,3 mm → FOV ≈ 22,6 mm; camera 4096 pixel ngang → ≈ 0,0055 mm/pixel.
- Đèn nền đơn sắc; tìm cạnh dưới pixel.
- Độ cao lệch ±1 mm không làm đổi kích thước ảnh (nếu nằm trong dải telecentric).

Các con số là ví dụ tính; độ chính xác thật phải kiểm bằng mẫu chuẩn.

## Lưu ý theo hãng
- Datasheet ống telecentric ghi độ phóng đại, khoảng cách làm việc, dải độ sâu, kích thước cảm biến tối đa, độ méo; chọn ống khớp cảm biến camera.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
