---
title: "Tự giữ và khóa chéo trên PLC"
sources: [kuphaldt-lia, omron-w483-cp1e-instructions]
terms: [seal-in, interlock, ladder-diagram, normally-closed-contact, reversing, rung]
verified: false
---

## Mục tiêu bài học
- Viết được mạch khởi động – dừng có tự giữ trên PLC, có rơ-le nhiệt.
- Viết được khóa chéo cho động cơ hai chiều trong chương trình.
- Hiểu vì sao vẫn cần khóa chéo phần cứng khi đã có khóa trong chương trình.

## Lý thuyết

### Mạch tự giữ trong ladder
Kuphaldt gọi đây là ứng dụng rất phổ biến của PLC: chương trình khởi động – dừng có tự giữ để điều khiển động cơ bằng nút nhấn nhả. Cấu trúc giống hệt mạch rơ-le của khóa C1, chỉ khác là tiếp điểm và cuộn dây là **ảo**:

```
LD   0.00      ; START (nút thường mở)
OR   100.00    ; tự giữ bằng chính đầu ra
AND  0.01      ; STOP (nút thật thường đóng → tiếp điểm thường mở)
AND  0.02      ; OL (95-96 thật thường đóng → tiếp điểm thường mở)
OUT  100.00    ; MOTOR
```

![Ladder tự giữ có Stop và quá tải; khóa chéo hai chiều](../images/c3-tu-giu-khoa-cheo.svg)

Lưu ý:
- **Stop và OL** nối tiếp **sau** cụm Start ∥ tự giữ, nên luôn thắng Start.
- Cả nút Stop và tiếp điểm 95-96 thật đều là **thường đóng**, nên viết bằng **tiếp điểm thường mở** (bài tiếp điểm và cuộn dây).
- Kuphaldt chỉ ra một điểm tinh tế: tiếp điểm tự giữ đọc đầu ra từ **chu kỳ trước**, nên nó chỉ "đóng" sau một lần quét.

Cách khác là dùng `SET`/`RSET` hoặc `KEEP` (chương 3). Với `KEEP`, nhớ là reset được ưu tiên, giống mạch trên.

### Khóa chéo hai chiều
Động cơ hai chiều có hai đầu ra `100.00` (thuận) và `100.01` (ngược). Trong chương trình:
- nhánh thuận có thêm tiếp điểm **thường đóng** của `100.01`;
- nhánh ngược có thêm tiếp điểm **thường đóng** của `100.00`.

Như vậy hai đầu ra không bao giờ cùng ON trong chương trình.

### Vẫn phải khóa bằng phần cứng
Khóa chéo trong chương trình **không thay** khóa chéo phần cứng của khóa C1 (tiếp điểm phụ thường đóng và khóa cơ khí giữa hai contactor), vì:
- đầu ra PLC có thể hỏng ở trạng thái ON (ví dụ transistor bị đánh thủng, tiếp điểm rơ-le dính);
- người bảo trì có thể ép bit (force) khi thử máy (chế độ MONITOR);
- PLC không biết tiếp điểm chính của contactor có bị dính hay không.

Quy tắc: khóa chéo **cả** trong chương trình **và** trên mạch điện.

## Ví dụ trên máy thực tế
**Thêm đèn báo và dừng khi quá tải cho mạch tự giữ:**
- Đèn chạy `100.02` = `100.00`.
- Đèn quá tải `100.03` = **KHÔNG** `0.02` (95-96 mở thì bit `0.02` OFF).
- Khi quá tải, `0.02` OFF → nhánh MOTOR mất điều kiện → động cơ dừng, tự giữ mất. Sau khi reset rơ-le nhiệt phải nhấn Start lại mới chạy.

**Động cơ đảo chiều cần dừng hẳn trước khi đổi chiều:** thêm vào mỗi nhánh tiếp điểm thường đóng của một timer đang đếm sau khi chiều kia vừa tắt (dùng TIM, chương 4). Như vậy đảo chiều luôn có thời gian chờ.

## Lưu ý theo hãng
- **Omron CP1E:** viết được bằng LD/OR/AND/OUT hoặc KEEP; CX-Programmer hiển thị cả ladder và mã lệnh.
- Các chức năng an toàn như dừng khẩn cấp không đặt riêng trong chương trình PLC thường; chúng dùng mạch và thiết bị an toàn riêng (khóa C1 chương 5, khóa N5).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
