---
title: "Cơ bản về truyền thông nối tiếp"
sources: [kuphaldt-lia-networks, wiki-rs-485]
terms: [serial-communication, bit-rate, parity]
verified: false
---

## Mục tiêu bài học
- Hiểu truyền thông nối tiếp không đồng bộ: khung dữ liệu, bit start, stop.
- Phân biệt tốc độ bit và baud.
- Biết vì sao hai thiết bị phải cài giống nhau mọi thông số cổng.

## Lý thuyết

### Nối tiếp không đồng bộ
Truyền thông nối tiếp gửi **từng bit một** trên một đường. Trong mạng công nghiệp, dữ liệu nối tiếp thường gửi **không đồng bộ**: bên phát và bên thu không cần đồng hồ chung. Để làm được vậy, dữ liệu được gửi theo **khung**:
- **Bit start** báo bắt đầu một khung;
- các **bit dữ liệu** (thường 7 hoặc 8 bit);
- có thể có **bit chẵn lẻ** (parity);
- **bit stop** (1 hoặc 2) báo kết thúc khung.

![Một khung nối tiếp: start, 8 bit dữ liệu, parity, stop](../images/t3-khung-noi-tiep.svg)

### Tốc độ bit và baud
- **Tốc độ bit** (bps): số bit truyền mỗi giây. Ví dụ phần mềm terminal cho chọn từ 300 tới 230 400 bps.
- **Baud:** số lần đổi trạng thái điện áp (hoặc dòng) mỗi giây.

Kuphaldt lưu ý hai khái niệm này **không giống nhau**, dù hay bị dùng lẫn.

### Bit chẵn lẻ
Parity là cách kiểm lỗi đơn giản: thêm một bit cuối khung để tổng số bit 1 luôn **lẻ** (odd) hoặc luôn **chẵn** (even). Bên thu đếm lại; sai tính chẵn lẻ thì biết khung bị lỗi.

### Phải cài giống nhau
Với chuẩn như RS-232, người dùng chọn được tốc độ bit, số bit dữ liệu (5–8), số bit stop (1 hoặc 2), parity. **Mọi thiết bị trên đường truyền phải cài giống hệt nhau**; lệch một thông số là không đọc được dữ liệu.

## Ví dụ trên máy thực tế
**PLC đọc biến tần qua cổng nối tiếp:**
- Biến tần cài: 9600 bps, 8 bit dữ liệu, parity chẵn, 1 bit stop.
- Cổng PLC cài 9600 bps, 8 bit, **không parity**, 1 bit stop → biến tần không trả lời hoặc báo lỗi khung.
- Sửa cổng PLC thành parity chẵn → truyền thông được.

Khi truyền thông không chạy, việc đầu tiên là so từng thông số cổng của hai bên.

## Lưu ý theo hãng
- Thông số cổng nối tiếp của PLC cài trong phần mềm lập trình; của biến tần, cân, đồng hồ đo cài bằng tham số thiết bị. Tra manual cả hai bên.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
