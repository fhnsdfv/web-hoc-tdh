---
title: "Hiệu chuẩn pixel sang mm"
sources: [wiki-camera-resectioning, wiki-distortion-optics, wiki-telecentric-lens]
terms: [camera-calibration, calibration-target, lens-distortion, gauging]
verified: false
---

## Mục tiêu bài học
- Hiểu hai mức hiệu chuẩn: hệ số tỉ lệ đơn giản và hiệu chuẩn camera đầy đủ.
- Biết thông số nội và thông số ngoại của camera.
- Lập được quy trình hiệu chuẩn và kiểm tra lại.

## Lý thuyết

### Mức 1: hệ số tỉ lệ
Đặt một **mẫu chuẩn** đã biết kích thước (ví dụ căn mẫu 20,000 mm) vào đúng mặt phẳng đo, đo bằng vision ra số pixel:
```
Hệ số (mm/pixel) = Kích thước thật / Số pixel đo được
```
Chỉ đúng khi: vật luôn nằm ở **cùng độ cao** với mẫu, camera **vuông góc** mặt phẳng đo, và **méo ống kính nhỏ** trong vùng đo (hoặc vật luôn gần tâm ảnh). Ống kính telecentric giúp hệ số không đổi khi độ cao thay đổi.

### Mức 2: hiệu chuẩn camera đầy đủ
Hiệu chuẩn hình học camera xác định:
- **Thông số nội** (intrinsic): định dạng ảnh của camera: tiêu cự, kích thước pixel, gốc ảnh; kèm hệ số méo.
- **Thông số ngoại** (extrinsic): **vị trí và hướng** của camera so với hệ tọa độ thế giới (ví dụ mặt băng tải).

Hiệu chuẩn cổ điển cần **vật mẫu đặc biệt** trong cảnh (Wikipedia): trong vision công nghiệp thường là **tấm hiệu chuẩn** có các dấu đã biết kích thước, vị trí; loại tấm và cách chụp theo phần mềm đang dùng. Kết quả cho phép **sửa méo** và đổi tọa độ pixel sang tọa độ mm trên mặt phẳng đo, kể cả khi camera hơi nghiêng.

![Hiệu chuẩn: tấm mẫu có dấu đã biết, thông số nội và ngoại](../images/t5-hieu-chuan.svg)

### Quy trình gợi ý
1. Cố định camera, ống kính (lấy nét, khẩu độ) **trước** khi hiệu chuẩn; đổi bất kỳ thứ gì thì phải hiệu chuẩn lại.
2. Hiệu chuẩn bằng tấm mẫu đặt đúng mặt phẳng đo.
3. **Kiểm tra lại** bằng một chi tiết chuẩn khác (không phải tấm mẫu): đo nhiều lần ở nhiều vị trí trong FOV, so với kích thước thật.
4. Ghi lại ngày, kết quả; kiểm định kỳ.

## Ví dụ trên máy thực tế
**Đo chiều dài chi tiết 60 mm, dung sai ±0,1 mm:**
- Hiệu chuẩn mức 1 với căn mẫu 50 mm ở tâm ảnh: đo chi tiết ở tâm đúng, nhưng ở góc ảnh lệch 0,15 mm do méo hình thùng.
- Chuyển sang hiệu chuẩn bằng tấm mẫu (mức 2), sửa méo: sai lệch ở góc giảm trong dung sai.
- Kiểm lại hằng tuần bằng chi tiết chuẩn 60,00 mm.

Các con số trong ví dụ là minh họa cho cách tiếp cận.

## Lưu ý theo hãng
- Phần mềm vision các hãng có công cụ hiệu chuẩn bằng tấm mẫu riêng; dùng đúng loại tấm mẫu hãng hỗ trợ.
- Hiệu chuẩn để robot dùng tọa độ camera (tay – mắt) học ở N4.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
