---
title: "Định nghĩa TCP và hệ tọa độ phôi"
sources: [robodk-general, abb-rapid-reference, abb-irb120-product-manual]
terms: [tool-center-point, tcp-calibration, work-object-frame, payload]
verified: false
---

## Mục tiêu bài học
- Biết cách định nghĩa TCP bằng phương pháp chạm điểm.
- Biết cách định nghĩa hệ tọa độ phôi bằng 3 điểm.
- Hiểu vì sao phải khai báo tải đúng.

## Lý thuyết

### Định nghĩa TCP bằng chạm một điểm
RoboDK mô tả cách phổ biến nhất (cũng là cách có sẵn trên tay dạy của đa số robot):
1. Đặt một mũi nhọn cố định trong vùng làm việc.
2. Đưa đầu dụng cụ chạm đúng mũi nhọn đó với **nhiều hướng khác nhau** của dụng cụ.
3. Bộ điều khiển tính ra vị trí TCP so với mặt bích.

RoboDK khuyên dùng **8 điểm trở lên** để định nghĩa TCP chính xác (3 điểm nếu không cần chính xác) và ước lượng được sai số TCP. Cách khác: chạm một mặt phẳng với nhiều hướng (hợp khi TCP là tâm một viên bi).

![Định nghĩa TCP bằng cách chạm một điểm với nhiều hướng](../images/t4-tcp.svg)

### Định nghĩa hệ tọa độ phôi bằng 3 điểm
RoboDK liệt kê các cách dạy hệ tọa độ: hai kiểu **3 điểm** (kiểu điểm thứ 3 nằm về phía trục Y dương; kiểu điểm thứ nhất là gốc) và kiểu 6 điểm. RoboDK cũng ghi bộ điều khiển robot thường cho dạy hệ tọa độ theo một kiểu 3 điểm ngay trên tay dạy.

Một cách hay dùng: điểm 1 ở gốc, điểm 2 trên trục X, điểm 3 trong mặt phẳng XY phía Y dương. Thứ tự, ý nghĩa từng điểm tra theo manual robot đang dùng.

RoboDK lưu ý: phải **định nghĩa TCP đúng trước** khi định nghĩa hệ tọa độ, vì các điểm chạm được tính qua TCP và động học robot.

### Khai báo tải
`tooldata` của ABB có phần tải (khối lượng, trọng tâm của dụng cụ). Tải khai báo sai ảnh hưởng chuyển động và bảo vệ của robot; manual IRB 120 nhắc kiểm tra tải trước khi chạy (khóa C4). Khi robot gắp phôi nặng, nhiều hãng cho khai báo thêm tải của phôi.

## Ví dụ trên máy thực tế
**Thay đầu gắp mới, dài hơn 15 mm:**
- Định nghĩa lại TCP (chạm điểm 8 hướng), khai báo lại khối lượng.
- Hệ tọa độ đồ gá **không** phải dạy lại nếu đồ gá không đổi.
- Các điểm gắp, đặt dạy theo hệ đồ gá và TCP mới vẫn đúng, vì robot tự tính lại tư thế mặt bích từ TCP mới.

## Lưu ý theo hãng
- Mỗi hãng có trình đơn định nghĩa TCP, hệ tọa độ trên tay dạy (ABB: tooldata, wobjdata; UR: TCP và feature trong cài đặt). Tên phương pháp và số điểm tối thiểu tra manual hãng.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
