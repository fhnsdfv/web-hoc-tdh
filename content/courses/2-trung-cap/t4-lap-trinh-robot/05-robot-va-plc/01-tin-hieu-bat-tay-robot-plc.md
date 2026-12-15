---
title: "Tín hiệu bắt tay robot – PLC"
sources: [controlcom-robot-plc-handshake, abb-rapid-reference, wiki-industrial-robot]
terms: [handshake, motors-on, program-number, emergency-stop, ethernet-ip, profinet]
verified: false
---

## Mục tiêu bài học
- Biết các nhóm tín hiệu giữa PLC và robot.
- Hiểu nguyên tắc "lệnh đi, trạng thái về" của bắt tay.
- Thiết kế được bảng tín hiệu cơ bản cho một cell gắp – đặt.

## Lý thuyết

### Vì sao cần bắt tay
Robot, máy CNC không truy cập trực tiếp chương trình PLC; hai bên phối hợp qua các **tín hiệu bắt tay** (control.com). Tín hiệu đi qua dây I/O hoặc qua mạng (EtherNet/IP, PROFINET…) dưới dạng bit, word ánh xạ.

### Các nhóm tín hiệu (control.com)
1. **An toàn:** "dừng khẩn OK", "cửa an toàn đóng". Có thể nối cứng từ mạch an toàn. Với ABB, FANUC có thể đặt loại dừng khác nhau khi mở cửa hay nhấn dừng khẩn.
2. **Bật động cơ:** khi điều kiện an toàn đủ, PLC ra lệnh **motors on**; PLC phải **kiểm lại** động cơ đã bật thật. Khi lỗi, có lệnh tắt động cơ.
3. **Chọn và chạy chương trình:**
   - **Số chương trình nhị phân:** 8–16 đầu vào liên tiếp mã hóa số chương trình (FANUC gọi là PNS, KUKA là PGNO); robot trả lại số đó (echo) trên đầu ra.
   - **Số lệnh qua mạng:** robot chạy một vòng lặp chính, đọc số lệnh trong vùng dữ liệu vào, dùng câu lệnh chọn nhánh để gọi chương trình con, rồi trả echo.
   - Kiểu kết hợp: chương trình chính có số riêng (ví dụ PGNO 1), PLC gọi khi chuyển từ dạy sang tự động; sau đó gửi số lệnh.
4. **Trạng thái:** robot báo **đang chạy chương trình**, đang ở vòng chính.
5. **Hoàn tất:** cuối mỗi chương trình con, robot báo **xong việc**; PLC đặt lỗi nếu quá thời gian mà chưa xong.

Nguyên tắc chung: **mỗi lệnh gửi đi đều có một trạng thái xác nhận trả về**.

![Bắt tay PLC – robot: lệnh đi, echo và trạng thái về](../images/t4-bat-tay.svg)

### Bảng tín hiệu mẫu (cell gắp – đặt)
| PLC → Robot | Robot → PLC |
|---|---|
| Dừng khẩn OK, cửa đóng | Động cơ đã bật |
| Lệnh bật động cơ | Đang chạy chương trình |
| Số lệnh (word) + bit chạy lệnh | Echo số lệnh |
| Có phôi tại vị trí gắp | Đã gắp xong (PLC được nhả đồ gá) |
| Vị trí đặt sẵn sàng | Đã đặt xong, robot ra khỏi vùng chung |
| Reset lỗi | Lỗi robot, mã lỗi |

Tên, số lượng tín hiệu là minh họa; thực tế theo cấu hình I/O của robot và quy ước của dự án.

### Vùng chung
Khi robot và máy khác (băng tải, máy ép) cùng vào một vùng, cần tín hiệu **"robot đã ra khỏi vùng"** trước khi máy kia chạy, và ngược lại. PLC dùng tín hiệu này làm khóa liên động trong trình tự (khóa T1).

## Ví dụ trên máy thực tế
**Trình tự PLC gọi robot gắp (rút gọn):**
1. Có phôi, robot đang ở vòng chính, động cơ bật → PLC ghi số lệnh 10 ("gắp ở đồ gá").
2. Chờ echo = 10 → bật bit chạy lệnh.
3. Chờ "đã gắp xong" (timeout 8 s) → nhả kẹp đồ gá cho phôi tiếp theo.
4. Chờ "đã đặt xong, ra khỏi vùng" → cho băng tải chạy.

## Lưu ý theo hãng
- ABB cấu hình tín hiệu hệ thống (motors on, start…) và ánh xạ I/O trong cấu hình I/O của controller; FANUC, KUKA có nhóm tín hiệu riêng (PNS, PGNO…). Tra manual cấu hình I/O của robot.
- Tín hiệu an toàn (dừng khẩn, cửa) phải theo mạch an toàn của cell (khóa C4, N5), không chỉ là bit qua mạng thường.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
