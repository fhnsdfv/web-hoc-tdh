---
title: "Cấu tạo một hệ thống robot"
sources: [abb-s4cplus-spec, abb-irb120-product-manual, ifr-industrial-robots, lynch-park-modern-robotics]
terms: [manipulator, robot-controller, teach-pendant, end-effector, joint, degree-of-freedom, enabling-device, emergency-stop]
verified: false
---

## Mục tiêu bài học
- Kể được các thành phần của một hệ thống robot và nhiệm vụ của từng phần.
- Hiểu trục, khớp và bậc tự do.
- Nhận ra các bộ phận chính trên tay dạy.

## Lý thuyết

### Bốn phần chính
| Phần | Nhiệm vụ |
|---|---|
| **Tay máy** (manipulator) | Phần cơ khí chuyển động: đế, các khâu, khớp, động cơ và hộp số ở từng khớp |
| **Tủ điều khiển** (controller) | Máy tính điều khiển chuyển động, bộ khuếch đại cho động cơ, mạch an toàn, I/O và truyền thông |
| **Tay dạy** (teach pendant) | Thiết bị cầm tay để chạy tay robot, dạy điểm, viết và chạy thử chương trình |
| **Dụng cụ cuối tay** (end effector) | Thứ gắn ở mặt bích cuối: tay kẹp, giác hút, mỏ hàn, đầu phun… (chương 3) |

Ví dụ hệ robot ABB nhỏ: manual sản phẩm IRB 120 mô tả tay máy IRB 120 làm việc với tủ điều khiển IRC5 và tay dạy FlexPendant.

![Hệ thống robot: tay máy, tủ điều khiển, tay dạy, dụng cụ cuối tay, PLC của máy](../images/c4-he-thong-robot.svg)

### Trục, khớp và bậc tự do
- **Khớp quay** cho chuyển động quay, **khớp trượt** (tịnh tiến) cho chuyển động thẳng. Tay máy là chuỗi các khâu nối bằng khớp (định nghĩa của IFR).
- Mỗi khớp có động cơ riêng thường được gọi là một **trục** của robot.
- **Bậc tự do** của một vật rắn trong không gian là **6**: 3 tịnh tiến (X, Y, Z) và 3 quay (sách *Modern Robotics* của Lynch và Park). Muốn đặt dụng cụ ở vị trí bất kỳ với hướng bất kỳ trong vùng làm việc, robot cần ít nhất 6 trục. Đó là lý do robot 6 trục phổ biến (chương 2).

### Tay dạy
Đặc tả bộ điều khiển ABB S4Cplus liệt kê các bộ phận của tay dạy:
- màn hình hiển thị thông báo, lỗi;
- phím menu, phím chức năng, phím di chuyển;
- **cần điều khiển** (joystick) để chạy tay robot mà không phải nhìn xuống tìm phím;
- **nút dừng khẩn cấp**;
- **nút cho phép** (enabling device) và nút giữ để chạy (hold-to-run);
- cáp nối với tủ điều khiển.

Nút cho phép là thiết bị an toàn quan trọng nhất trên tay dạy (chương 4).

### Robot và PLC của máy
Trong một cell, robot thường **không** đứng một mình. PLC của máy điều khiển băng tải, kẹp phôi, cảm biến, và trao đổi tín hiệu với tủ điều khiển robot: "phôi đã sẵn sàng", "robot đã gắp xong", "robot đang ở vị trí an toàn"… Cách bắt tay giữa robot và PLC học ở khóa T4.

## Ví dụ trên máy thực tế
**Cell gắp phôi từ băng tải bỏ vào máy ép:**
- Tay máy 6 trục, tải trọng vừa đủ cho phôi cộng tay kẹp.
- Tủ điều khiển robot đặt ngoài hàng rào.
- Tay kẹp khí nén có cảm biến báo đã kẹp; van khí do robot điều khiển qua I/O của tủ robot.
- PLC của máy ép gửi "sẵn sàng nhận phôi" cho robot, robot gửi "đã đặt phôi, đã ra khỏi máy" cho PLC.

## Lưu ý theo hãng
- **ABB:** tủ IRC5, tay dạy FlexPendant (đời cũ hơn là tủ S4Cplus với tay dạy có joystick); manual sản phẩm của từng tay máy liệt kê tủ điều khiển đi kèm.
- Mỗi hãng đặt tên tay dạy khác nhau (ABB gọi là FlexPendant), nhưng chức năng chính và các thiết bị an toàn trên tay dạy tương tự nhau.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
