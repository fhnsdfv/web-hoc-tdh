---
title: "Ánh sáng cấu trúc và stereo"
sources: [wiki-structured-light-scanner, wiki-computer-stereo-vision, wiki-3d-scanning]
terms: [structured-light, stereo-vision, disparity, point-cloud]
verified: false
---

## Mục tiêu bài học
- Hiểu nguyên lý máy quét ánh sáng cấu trúc.
- Hiểu nguyên lý stereo: ảnh hai camera, độ lệch, đám mây điểm.
- So sánh hai cách với tam giác laser.

## Lý thuyết

### Ánh sáng cấu trúc
Wikipedia:
- Chiếu **mẫu ánh sáng** (lưới, sọc) lên bề mặt vật; camera ghi lại **độ biến dạng** của mẫu; thuật toán tính ra hình dạng 3D.
- Một vạch sáng hẹp chiếu lên bề mặt 3D trông **bị méo** khi nhìn từ góc khác góc máy chiếu; phân tích độ méo để dựng lại bề mặt.
- Mẫu **sọc song song** là phổ biến nhất; độ dịch của sọc cho tọa độ 3D.
- Dùng nguồn sáng **không kết hợp** (khác máy quét laser).
- Không cần quét như tam giác laser: một lần chiếu (hoặc chuỗi vài mẫu) cho cả vùng → hợp vật **đứng yên**.

### Stereo
Wikipedia:
- Hai camera đặt **lệch nhau** (như hai mắt người), chụp hai góc nhìn.
- Đưa hai ảnh về cùng mặt phẳng (**chỉnh song song**, rectification), tìm điểm tương ứng → **bản đồ độ lệch** (disparity).
- Dùng thông số chiếu của camera, chuyển bản đồ độ lệch thành **đám mây điểm** có thang đo thật.
- Cốt lõi là **tìm được điểm tương ứng** giữa hai ảnh; vùng ảnh không có chi tiết phân biệt thì khó tìm tương ứng.

![Ánh sáng cấu trúc: sọc bị méo; stereo: hai camera, độ lệch](../images/n4-anh-sang-cau-truc-stereo.svg)

### So sánh
| | Tam giác laser | Ánh sáng cấu trúc | Stereo |
|---|---|---|---|
| Chiếu sáng | Vạch laser | Mẫu sọc, lưới | Không bắt buộc chiếu mẫu |
| Cần chuyển động quét | Có | Không | Không |
| Hợp | Vật chạy đều trên băng tải | Vật đứng yên, cần chi tiết | Vùng lớn, vật có vân |
| Khó | Chỗ laser hoặc camera không thấy | Vật chuyển động trong lúc chiếu chuỗi mẫu | Vùng không có chi tiết để tìm tương ứng |

Bảng là tổng hợp từ nguyên lý mô tả ở trên, dùng để định hướng; chọn thiết bị phải thử trên mẫu thật.

## Ví dụ trên máy thực tế
**Robot gắp chi tiết kim loại xếp lộn xộn trong thùng (bin picking):**
- Camera ánh sáng cấu trúc đặt trên thùng, chụp khi robot ra khỏi vùng nhìn.
- Đám mây điểm → phần mềm so khớp mô hình 3D của chi tiết → tư thế 6 bậc tự do → robot gắp (cần hiệu chuẩn tay – mắt, chương 1).

## Lưu ý theo hãng
- Camera 3D bán kèm phần mềm tạo đám mây điểm; định dạng dữ liệu, tốc độ, dải đo khác nhau theo hãng; tra datasheet và thử với vật thật.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
