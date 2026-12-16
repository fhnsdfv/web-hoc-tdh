---
title: "ISO 10218 và an toàn cell robot"
sources: [wiki-iso-10218, abb-s4cplus-spec, ur-collaborative-safety-functions, pilz-functional-safety-poster]
terms: [safeguarded-space, enabling-device, manual-reduced-speed, safety-function, light-curtain]
verified: false
---

## Mục tiêu bài học
- Biết cấu trúc ISO 10218: phần cho robot, phần cho ứng dụng và cell.
- Áp dụng đánh giá rủi ro và chức năng an toàn cho một cell robot.
- Biết trách nhiệm của nhà sản xuất robot và người tích hợp.

## Lý thuyết

### ISO 10218
Wikipedia:
- Tiêu chuẩn quốc tế về **an toàn robot công nghiệp**, bản đầu năm 2011, gồm hai phần.
- Bản **2025** (tháng 2/2025):
  - **Phần 1:2025** – robot công nghiệp (thay bản 2011, lần xuất bản thứ ba);
  - **Phần 2:2025** – **ứng dụng robot công nghiệp và cell robot** (lần xuất bản thứ hai).

Theo tên gọi hai phần:
- **Phần 1** nói về **robot công nghiệp** (yêu cầu cho chính robot, do nhà sản xuất robot đáp ứng);
- **Phần 2** nói về **ứng dụng và cell robot** (thiết kế cell, thiết bị bảo vệ, phối hợp với máy khác: việc của người tích hợp).

Tài liệu UR cũng nhấn mạnh: phần lớn ISO/TS 15066 nhắm tới **người tích hợp**, không phải nhà sản xuất robot; **tính cộng tác là của ứng dụng** khi chạy tự động, không chỉ của robot.

### Chức năng an toàn thường có trong cell
| Chức năng | Ví dụ (khóa C4, T4) |
|---|---|
| Dừng khẩn | Nút trên tay dạy và quanh cell |
| Dừng vùng bảo vệ | Cửa an toàn mở hoặc màn sáng bị chắn → robot dừng |
| Chế độ tay giảm tốc | ≤ 250 mm/s, nút cho phép 3 vị trí (ABB S4Cplus) |
| Khóa liên động với máy khác | Máy ép chỉ chạy khi robot báo đã ra khỏi vùng chung |

Mỗi chức năng được gán PLr qua đánh giá rủi ro (chương 3) và thiết kế đạt PL (chương 4).

![Cell robot: rào, cửa có khóa liên động, màn sáng, dừng khẩn, mạch an toàn](../images/n5-cell-robot.svg)

### Quy trình cho người tích hợp
1. Đánh giá rủi ro cho **toàn cell** (robot, dụng cụ, phôi, máy xung quanh, mọi chế độ: tự động, dạy, bảo trì).
2. Xác định chức năng an toàn và PLr.
3. Chọn biện pháp: rào, cửa, màn sáng, chức năng an toàn của robot, mạch an toàn (rơ-le, PLC an toàn).
4. Kiểm chứng PL đạt được, **kiểm thử** từng chức năng an toàn khi chạy thử (khóa T1: bước 5).
5. Lập hồ sơ, hướng dẫn sử dụng.

## Ví dụ trên máy thực tế
**Cell robot gắp phôi từ băng tải vào máy ép:**
- Rào kín, cửa có công tắc an toàn hai kênh → dừng vùng bảo vệ của robot và dừng máy ép.
- Cửa cấp phôi mở: màn sáng; người thò tay vào → robot dừng.
- Dừng khẩn trên tay dạy, trên tủ, ở cửa: nối vào mạch an toàn chung.
- Kiểm thử: mở cửa khi robot chạy, chắn màn sáng, nhấn từng nút dừng khẩn; ghi biên bản.

## Lưu ý theo hãng
- Chức năng an toàn của robot (dừng, giới hạn vùng, tốc độ an toàn) và đầu vào an toàn khác nhau theo hãng, theo tùy chọn; tra manual an toàn của robot.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
