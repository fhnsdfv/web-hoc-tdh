---
title: "Vùng an toàn và vùng làm việc trong cell"
sources: [abb-s4cplus-spec, robodk-collision-avoidance, controlcom-robot-plc-handshake, wiki-cobot]
terms: [safeguarded-space, manual-reduced-speed, enabling-device, interlock]
verified: false
---

## Mục tiêu bài học
- Phân biệt vùng bảo vệ của cell và vùng làm việc của robot.
- Biết các biện pháp tránh va chạm trong cell.
- Hiểu phối hợp an toàn giữa PLC và robot.

## Lý thuyết

### Vùng bảo vệ
Vùng bảo vệ (safeguarded space) là vùng được rào chắn, có cửa an toàn; khi cửa mở trong chế độ tự động thì robot dừng (ABB S4Cplus: dừng vùng bảo vệ, khóa C4). Người vào cell phải dùng chế độ tay, giảm tốc 250 mm/s, nút cho phép 3 vị trí.

### Tránh va chạm trong vùng làm việc
- **Mô phỏng trước:** RoboDK có chức năng phát hiện va chạm, kiểm đường đi của robot với các vật trong cell trước khi chạy thật.
- **Điểm tiếp cận và chuyển động thẳng** khi vào vùng chật (chương 3).
- **Vùng chung có khóa liên động** với PLC: máy kia chỉ chạy khi robot báo đã ra khỏi vùng (chương 5.1).

### Nhiều robot trong một cell
control.com lưu ý: ở một số nơi, mỗi cell chỉ được **một robot ở chế độ dạy** tại một thời điểm; cần thêm logic trong phần an toàn. Luôn đánh giá an toàn nội bộ cho từng cell.

### Cobot
Cobot được thiết kế để làm việc gần người hơn, với các chế độ cộng tác (khóa C4). Dù vậy vẫn phải đánh giá rủi ro cho ứng dụng cụ thể (dụng cụ sắc, phôi nặng) (khóa N5).

![Cell robot: rào, cửa an toàn, vùng làm việc, vùng chung với băng tải](../images/t4-cell.svg)

## Ví dụ trên máy thực tế
**Cell gắp từ băng tải đặt vào máy ép:**
- Rào kín, một cửa an toàn có khóa; mở cửa khi tự động → robot dừng, máy ép dừng.
- Vùng chung trong máy ép: máy ép chỉ ép khi robot báo "đã ra khỏi máy ép"; robot chỉ vào khi máy ép báo "khuôn mở, sẵn sàng".
- Đường đi kiểm bằng mô phỏng, rồi chạy chậm ở chế độ tay trước khi chạy tự động.

## Lưu ý theo hãng
- Chức năng an toàn mở rộng của robot (giới hạn vùng, tốc độ an toàn) là tùy chọn theo hãng, theo đời bộ điều khiển; tra manual.
- Yêu cầu an toàn cụ thể cho cell robot học ở N5 (ISO 10218, đánh giá rủi ro).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
