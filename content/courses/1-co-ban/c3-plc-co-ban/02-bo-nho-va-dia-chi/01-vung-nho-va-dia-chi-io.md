---
title: "Vùng nhớ và địa chỉ vào ra"
sources: [omron-w480-cp1e-software, kuphaldt-lia, inovance-h5u-guide]
terms: [memory-area, digital-input, digital-output, internal-relay, data-memory, retentive, timer, counter]
verified: false
---

## Mục tiêu bài học
- Hiểu bit, word và cách PLC đánh địa chỉ.
- Đọc được địa chỉ vào ra và các vùng nhớ của Omron CP1E, địa chỉ X, Y của Inovance H5U.
- Biết vùng nhớ nào bị xóa, vùng nào được giữ khi đổi chế độ hoặc mất điện.

## Lý thuyết

### Bản đồ bộ nhớ
Sách của Kuphaldt nói: lập trình PLC bắt đầu từ việc hiểu cách đánh địa chỉ cho **đầu vào, đầu ra** và **vùng nhớ nội** (bit, số nguyên, timer, counter). Mỗi hệ PLC có một **bản đồ bộ nhớ** công bố trong tài liệu: vùng nào dùng cho việc gì, địa chỉ nào nối với điểm vào ra nào.

Mỗi hãng, thậm chí mỗi đời PLC, có kiểu đánh địa chỉ riêng. Kuphaldt khuyên: luôn tra tài liệu của đúng hệ PLC đang lập trình.

### Bit và word
- **Bit:** một ô nhớ ON/OFF, ứng với một đầu vào, một đầu ra, hay một rơ-le nội.
- **Word:** một nhóm bit liền nhau (ở Omron là 16 bit, bit 00 đến 15), dùng để chứa số: giá trị timer, kết quả analog…

Omron viết địa chỉ bit theo dạng **word.bit**: `1.02` là bit 02 của word 1.

![Vùng CIO của Omron CP1E: word đầu vào từ 0, word đầu ra từ 100; mỗi word 16 bit](../images/c3-vung-nho-omron.svg)

### Vùng nhớ của Omron CP1E
Theo manual W480:

| Vùng | Địa chỉ | Dùng cho |
|---|---|---|
| CIO – bit đầu vào | CIO 0 đến CIO 99 | Đầu vào thật, ví dụ `0.00`, `0.01`… |
| CIO – bit đầu ra | CIO 100 đến CIO 199 | Đầu ra thật, ví dụ `100.00`, `100.01`… |
| Work (W) | W0 đến W99 | Bit nội dùng tự do trong chương trình (không nối ra ngoài) |
| Holding (H) | H0 đến H49 | Bit nội được giữ khi đổi chế độ |
| Data Memory (D) | D0 đến D2047 (CPU loại E), D0 đến D8191 (loại N/NA) | Lưu số liệu theo word |
| Timer (T) | T0 đến T255 | Giá trị hiện tại và cờ hoàn thành của timer |
| Counter (C) | C0 đến C255 | Giá trị hiện tại và cờ hoàn thành của counter |

Word đầu vào và bit đầu ra chưa được gán cho phần cứng nào có thể dùng làm bit nội. Với CPU loại NA, đầu vào analog có sẵn là CIO 90, CIO 91 và đầu ra analog là CIO 190.

### Giữ hay xóa
Manual W480 phân biệt rõ khi **đổi chế độ** (ví dụ từ RUN sang PROGRAM):

| Bị xóa | Được giữ |
|---|---|
| Bit I/O, bit W (work) | Vùng H (holding) |
| Giá trị hiện tại và cờ của timer | Vùng D (DM) |
| | Giá trị hiện tại và cờ của counter |

Khi **mất điện**: vùng D (trừ các word đã sao lưu EEPROM), vùng H và giá trị counter có thể bị **mất ổn định nếu không lắp pin**; pin chỉ lắp được cho CPU loại N/NA, CPU loại E thì không. Một số word vùng D có thể sao lưu vào EEPROM bên trong bằng một bit ở vùng Auxiliary.

Quy tắc chọn vùng nhớ:
- trạng thái **phải nhớ** qua lần mất điện (ví dụ tổng số sản phẩm trong ca) → vùng giữ (H, D, counter) và kiểm tra pin hoặc sao lưu;
- trạng thái **phải mất** khi mất điện (ví dụ lệnh chạy động cơ) → vùng không giữ (W), để máy không tự chạy khi có điện lại.

### Địa chỉ vào ra của Inovance H5U
Manual H5U đặt tên đầu vào là **X**, đầu ra là **Y**. Ví dụ CPU H5U có:
- đầu vào tốc độ cao X0–X3, tốc độ trung bình X4–X7, đầu vào thường X10–X17;
- đầu ra Y0 trở đi.

Để ý: sau X7 là **X10**, không có X8, X9. Đầu vào được đánh số theo **hệ bát phân** (0 đến 7 rồi sang 10).

## Ví dụ trên máy thực tế
**Bảng gán I/O (I/O list) cho băng tải dùng Omron CP1E:**

| Địa chỉ | Tên | Thiết bị |
|---|---|---|
| 0.00 | START | Nút Start, thường mở |
| 0.01 | STOP | Nút Stop, **thường đóng** |
| 0.02 | OL | Rơ-le nhiệt 95-96 |
| 0.03 | SENSOR | Cảm biến đếm hộp |
| 100.00 | MOTOR | Cuộn contactor băng tải |
| 100.01 | LAMP_RUN | Đèn chạy |
| W0.00 | RUN_CMD | Bit nội: lệnh chạy |
| C0 | COUNT | Counter đếm hộp |

Lập bảng này **trước khi viết chương trình**, đặt tên gợi nhớ cho từng địa chỉ trong phần mềm. Đọc chương trình bằng tên dễ hơn nhiều so với đọc số.

## Lưu ý theo hãng
- **Omron CP1E:** địa chỉ bit viết `word.bit` (16 bit mỗi word, bit 00–15); vùng H, D, counter được giữ khi đổi chế độ. Dung lượng vùng D khác nhau giữa CPU loại E và loại N/NA.
- **Omron CP1H:** cùng kiểu địa chỉ CIO, W, H, D, T, C nhưng dải địa chỉ lớn hơn; tra manual W450/W451 của CP1H.
- **Inovance H5U:** đầu vào X, đầu ra Y, đánh số bát phân. Các vùng nhớ nội khác của H5U xem trong tài liệu tập lệnh của Inovance.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
