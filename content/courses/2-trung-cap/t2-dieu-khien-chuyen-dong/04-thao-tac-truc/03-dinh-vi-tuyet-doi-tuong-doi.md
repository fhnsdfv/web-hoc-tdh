---
title: "Định vị tuyệt đối và tương đối"
sources: [omron-w507-nj-nx-motion, ad-motion-handbook, inovance-h5u-app-guidance]
terms: [absolute-positioning, relative-positioning, trapezoidal-profile, in-position, command-unit]
verified: false
---

## Mục tiêu bài học
- Phân biệt định vị tuyệt đối và tương đối, chọn đúng cho từng việc.
- Hiểu biên dạng chuyển động hình thang và chữ S.
- Biết khi nào lệnh định vị báo xong.

## Lý thuyết

### Tuyệt đối và tương đối
| | Tuyệt đối (MC_MoveAbsolute) | Tương đối (MC_MoveRelative) |
|---|---|---|
| Đích | Tọa độ tuyệt đối **so với gốc** | Quãng đường **so với vị trí hiện tại** |
| Cần gốc | Có | Không bắt buộc |
| Chạy lại hai lần cùng giá trị | Lần hai không đi (đã ở đó) | Đi thêm lần nữa |
| Dùng khi | Các điểm cố định: chờ, gắp, đặt | Bước đều: cấp phôi từng bước, chia khoảng |

Trên bàn xoay (chế độ Rotary), W507 cho phép định vị tuyệt đối theo **đường ngắn nhất** bằng cách chọn chiều chuyển động.

![Định vị tuyệt đối tới 150 mm và tương đối +50 mm từ vị trí 100 mm](../images/t2-tuyet-doi-tuong-doi.svg)

### Biên dạng chuyển động
Motion Handbook mô tả hai kiểu cơ bản:
- **Hình thang:** tăng tốc tuyến tính tới tốc độ đặt, chạy đều, giảm tốc tuyến tính về 0 khi gần đích. Ba thông số: tốc độ, gia tốc, giảm tốc.
- **Chữ S:** gia tốc tăng dần rồi giảm dần thay vì đổi đột ngột. Giảm **giật** (jerk) cho tải và máy, giảm rung, nảy của tải.

Lệnh định vị nhận vị trí hoặc quãng đường, tốc độ, gia tốc, giảm tốc theo đơn vị lệnh (ví dụ mm, mm/s, mm/s²); tên chính xác các biến vào của Omron tra W508.

### Khi nào lệnh xong
Với lệnh có vị trí đích, W507 cho biết Done phụ thuộc thông số **In-position Check Time**:
- khác 0: Done bật ở chu kỳ sau khi **định vị hoàn tất** (trục đã vào vùng tới vị trí);
- bằng 0: Done bật ở chu kỳ sau khi **phát lệnh xong**, trục thực có thể chưa tới hẳn.

Trình tự cần trục đứng yên chính xác trước khi gắp thì không nên để thời gian kiểm tra bằng 0.

## Ví dụ trên máy thực tế
**Cấp phôi từng bước 25 mm trên trục dẫn:**
- Mỗi chu kỳ: MC_MoveRelative `Distance := 25.0`.
- Sau 1000 chu kỳ, vị trí tuyệt đối đã là 25 000 mm; với trục tuyến tính, số này cứ tăng mãi. W507 có lưu ý tràn số đếm ở chế độ tuyến tính làm mất gốc, nên với trục chạy một chiều mãi nên cân nhắc chế độ Rotary (W507 cho phép quãng đường tương đối vượt dải đếm vòng).

**Gắp đặt giữa hai điểm cố định 0 mm và 350 mm:** dùng MC_MoveAbsolute; dù trước đó trục dừng giữa chừng vì lỗi, lệnh tuyệt đối vẫn đưa về đúng điểm.

## Lưu ý theo hãng
- **Omron NJ/NX:** MC_MoveAbsolute, MC_MoveRelative, MC_Move (W507 mục 9-1, chi tiết biến vào ở W508).
- **Inovance H5U:** MC_MoveAbsolute, MC_MoveRelative dùng cho cả trục xung và trục EtherCAT; `CurveType` 0 = đường T, 1 = đường S; `Direction` (chỉ ở chế độ quay) 0 = dương, 1 = âm, 2 = ngắn nhất, 3 = chiều hiện tại (H5U Application Guidance).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
