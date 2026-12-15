---
title: "Độ chính xác và độ lặp lại"
sources: [iso-9283, bonev-repeatability, wiki-robot-calibration, abb-irb120-product-manual]
terms: [repeatability, absolute-accuracy, tcp-calibration]
verified: false
---

## Mục tiêu bài học
- Phân biệt độ lặp lại và độ chính xác tuyệt đối.
- Biết con số độ lặp lại trong catalog nghĩa là gì.
- Hiểu vì sao dạy điểm trực tiếp thường đủ chính xác, còn lập trình offline cần hiệu chuẩn.

## Lý thuyết

### Độ lặp lại
Tiêu chuẩn **ISO 9283** định nghĩa **độ lặp lại vị trí** là mức độ gần nhau giữa các vị trí robot đạt được sau *n* lần đi tới **cùng một tư thế lệnh**, **theo cùng một hướng**.
- Đây là chỉ tiêu vị trí duy nhất mà các hãng robot ghi trong catalog, thường từ **0,010 mm đến 0,100 mm** (bài của Bonev trên Robohub).
- Ví dụ đo thực tế trong bài: ABB IRB 120 ghi 0,010 mm, đo được trung bình 0,013 mm; FANUC LR Mate 200iC ghi 0,020 mm, đo được đúng 0,020 mm.

### Độ chính xác tuyệt đối
**Độ chính xác** cho biết vị trí thật của robot gần **vị trí tính theo mô hình toán học** tới đâu: ra lệnh tới tọa độ (300, 200, 150) mm thì TCP thật cách điểm đó bao nhiêu.

Wikipedia (robot calibration) mô tả robot công nghiệp **lặp lại rất tốt nhưng không chính xác** nếu chưa hiệu chuẩn. Hiệu chuẩn robot xác định lại các thông số cấu trúc động học, nhờ đó vị trí thật khớp hơn với vị trí tính toán.

![Độ lặp lại và độ chính xác: bốn trường hợp](../images/t4-chinh-xac-lap-lai.svg)

### Hệ quả khi lập trình
| Cách lập trình | Phụ thuộc vào | Ghi chú |
|---|---|---|
| **Dạy điểm trên tay dạy** (đưa robot tới tận nơi rồi lưu) | Độ lặp lại | Robot quay lại đúng chỗ đã dạy; sai số mô hình không ảnh hưởng nhiều |
| **Lập trình offline**, điểm tính từ bản vẽ, CAD | Độ chính xác | Sai số mô hình, TCP, hệ tọa độ đều cộng vào; cần hiệu chuẩn robot, TCP, hệ tọa độ |

Wikipedia ghi hiệu chuẩn cải thiện đáng kể độ chính xác của robot lập trình offline (khóa N3).

## Ví dụ trên máy thực tế
**Robot đặt linh kiện vào lỗ có dung sai ±0,1 mm:**
- Dạy điểm trực tiếp: độ lặp lại 0,02 mm là đủ, nếu đồ gá giữ linh kiện lặp lại tốt.
- Nếu lấy tọa độ lỗ từ bản vẽ (offline): phải hiệu chuẩn TCP và hệ tọa độ đồ gá; nếu không, sai số có thể lớn hơn nhiều so với 0,02 mm.

## Lưu ý theo hãng
- Catalog ghi độ lặp lại theo ISO 9283 ở điều kiện thử nhất định (tải, tốc độ, vị trí trong vùng làm việc). Chạy nhanh, tải nặng, nhiệt độ thay đổi thì kết quả thực tế có thể khác.
- Nền đặt robot ảnh hưởng độ lặp lại: manual IRB 120 có yêu cầu độ phẳng của nền.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
