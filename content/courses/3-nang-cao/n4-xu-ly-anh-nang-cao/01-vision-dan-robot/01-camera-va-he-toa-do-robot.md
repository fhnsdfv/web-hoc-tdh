---
title: "Camera và hệ tọa độ robot"
sources: [wiki-machine-vision, wiki-camera-resectioning, robodk-general]
terms: [vision-guided-robot, eye-in-hand, eye-to-hand, camera-calibration, coordinate-frame]
verified: false
---

## Mục tiêu bài học
- Hiểu bài toán vision dẫn robot: đổi kết quả từ pixel sang tọa độ robot.
- Phân biệt camera cố định và camera gắn trên robot.
- Biết chuỗi biến đổi pixel → mm → hệ tọa độ robot.

## Lý thuyết

### Bài toán
Wikipedia: vision thường cung cấp **vị trí và hướng** của vật cho robot để robot gắp đúng; cũng dùng dẫn hướng cho trục chuyển động đơn giản hơn (1–2 trục). Camera cho kết quả theo **pixel trong ảnh**; robot cần **tọa độ trong hệ tọa độ của robot** (khóa T4). Cầu nối giữa hai bên là **hiệu chuẩn**.

### Hai cách lắp camera
| | Camera cố định (eye-to-hand) | Camera gắn trên robot (eye-in-hand) |
|---|---|---|
| Lắp | Trên khung máy, nhìn vùng gắp | Trên cổ tay robot, đi cùng dụng cụ |
| Chụp | Robot phải ra khỏi tầm nhìn khi chụp | Robot đưa camera tới vị trí chụp |
| Cần biết | Quan hệ camera – đế robot (hoặc hệ thế giới) | Quan hệ camera – mặt bích robot |
| Hợp cho | Gắp từ băng tải, pallet cố định | Chi tiết lớn, nhiều vị trí, cần nhìn gần |

![Camera cố định và camera gắn trên robot](../images/n4-lap-camera.svg)

### Chuỗi biến đổi
1. **Pixel → mm trên mặt phẳng làm việc:** hiệu chuẩn camera (thông số nội và ngoại, khóa T5), đổi điểm ảnh ra tọa độ trên mặt phẳng.
2. **Hệ camera/mặt phẳng → hệ robot:** biết vị trí, hướng của hệ đó trong hệ tọa độ robot.
3. Robot dùng tọa độ đó làm điểm đích, thường **dạy điểm gắp tương đối** so với vị trí vật (hệ tọa độ phôi, khóa T4).

Với bài toán **2D trên một mặt phẳng** (vật nằm trên băng tải, cùng độ cao), cách đơn giản: định nghĩa **hệ tọa độ phôi của robot trùng mặt phẳng làm việc** (dạy 3 điểm bằng TCP, RoboDK), rồi đo các dấu hiệu chuẩn bằng cả camera và robot để tìm quan hệ hai hệ.

### Kiểm tra lại
Sau hiệu chuẩn, đặt vật ở nhiều vị trí, góc khác nhau trong vùng nhìn; robot đi tới điểm vision tính ra, đo sai lệch. Phải đạt dung sai gắp **trên toàn vùng**, không chỉ ở giữa ảnh.

## Ví dụ trên máy thực tế
**Robot gắp nắp chai đổ lộn xộn trên băng tải dừng:**
- Camera cố định nhìn xuống băng tải; robot ra khỏi vùng nhìn khi chụp.
- Vision so khớp mẫu → (x, y, góc) trên mặt băng tải (mm).
- Gửi cho robot qua mạng (khóa T3); robot đi tới điểm gắp = vị trí vật + điểm gắp dạy tương đối.
- Kiểm: đặt 9 nắp ở 9 ô khắp vùng nhìn, đo sai lệch gắp.

## Lưu ý theo hãng
- Nhiều phần mềm vision và robot có công cụ hiệu chuẩn camera – robot riêng; định dạng tư thế (góc Euler, quaternion) khác nhau theo hãng robot (khóa N3).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
