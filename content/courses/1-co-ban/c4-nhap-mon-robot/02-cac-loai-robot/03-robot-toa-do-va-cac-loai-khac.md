---
title: "Robot tọa độ Descartes và các loại khác"
sources: [ifr-industrial-robots, wiki-industrial-robot, wiki-scara]
terms: [cartesian-robot, prismatic-joint, revolute-joint, industrial-robot]
verified: false
---

## Mục tiêu bài học
- Hiểu robot tọa độ Descartes (gantry) và khi nào nên dùng.
- Biết robot trụ và robot cầu.
- Tổng hợp được bảng phân loại robot theo cấu trúc cơ khí của IFR.

## Lý thuyết

### Robot tọa độ Descartes
IFR định nghĩa: robot Descartes (còn gọi robot chữ nhật, robot gantry) là tay máy có **ba khớp trượt**, trục của chúng tạo thành hệ tọa độ Descartes X, Y, Z.
- Mỗi trục chạy thẳng, nên điều khiển đơn giản: tọa độ lệnh chính là vị trí của từng trục. Wikipedia nhận xét cách bố trí này làm đơn giản bài toán điều khiển tay máy.
- Loại có thanh ngang đỡ ở cả hai đầu gọi là **gantry**, trông giống cầu trục. Robot gantry thường lớn và mang được tải nặng.
- Ứng dụng tiêu biểu theo Wikipedia: robot gantry treo trên cao cấp và lấy phôi liên tục cho dây chuyền máy tiện CNC, gắp đặt 3 trục tải nặng với tốc độ cao.

### Robot trụ và robot cầu
Theo IFR:
- **Robot trụ:** có ít nhất một khớp quay và ít nhất một khớp trượt; trục của chúng tạo thành hệ tọa độ trụ.
- **Robot cầu (polar):** có hai khớp quay và một khớp trượt; trục tạo thành hệ tọa độ cầu.

### Bảng phân loại của IFR
| Loại | Cấu trúc |
|---|---|
| Descartes (gantry) | 3 khớp trượt |
| Trụ | ≥ 1 khớp quay + ≥ 1 khớp trượt |
| Cầu | 2 khớp quay + 1 khớp trượt |
| SCARA | 2 khớp quay song song, mềm trong một mặt phẳng |
| Khớp nối | ≥ 3 khớp quay |
| Song song, delta | Các tay tạo chuỗi khép kín |

![Bảng phân loại robot theo cấu trúc cơ khí: các khớp trượt (P) và khớp quay (R)](../images/c4-phan-loai.svg)

## Ví dụ trên máy thực tế
**Cấp phôi cho hai máy tiện CNC cạnh nhau, phôi 20 kg:**
- Robot gantry treo phía trên, chạy dọc theo cả hai máy.
- Không chiếm diện tích sàn trước máy; vùng chuyển động phía dưới vẫn phải được bảo vệ như mọi cell robot (chương 4).
- Ba trục thẳng X, Y, Z thêm một trục xoay tay kẹp nếu cần.

**Máy dán băng keo lên tấm phẳng:** chỉ cần X, Y và lên xuống Z → cụm 3 trục tịnh tiến là đủ, rẻ và dễ lập trình hơn robot 6 trục.

## Lưu ý theo hãng
- Robot Descartes cũng có thể được ghép từ các trục tịnh tiến, servo và bộ điều khiển chuyển động hoặc PLC (khóa T2).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
