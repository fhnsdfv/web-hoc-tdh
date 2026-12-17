---
title: "Biến tần và các tham số cơ bản"
sources: [kuphaldt-lia, inovance-md200-guide]
terms: [frequency-inverter, vf-control, vector-control, acceleration-time, deceleration-time, command-source, frequency-source, induction-motor]
verified: false
---

## Mục tiêu bài học
- Hiểu cấu tạo ba khối của biến tần và vì sao điện áp phải thay đổi theo tần số.
- Phân biệt điều khiển V/f và điều khiển vector.
- Cài được các tham số cơ bản: nguồn lệnh, nguồn tần số, tần số lớn nhất, thời gian tăng giảm tốc, thông số động cơ.

## Lý thuyết

### Biến tần làm gì
Tốc độ động cơ không đồng bộ phụ thuộc **tần số** nguồn (bài 1). Muốn đổi tốc độ, phải đổi tần số. Kuphaldt gọi mạch công suất tạo ra nguồn có tần số thay đổi được cho động cơ AC là **biến tần** (variable-frequency drive, VFD).

### Ba khối
Theo Kuphaldt:
1. **Chỉnh lưu:** dùng diode đổi điện lưới xoay chiều thành một chiều.
2. **Lọc:** tụ điện làm phẳng điện áp một chiều, gọi là **bus DC**.
3. **Nghịch lưu:** cầu transistor đóng cắt rất nhanh, ghép điện áp bus DC thành điện xoay chiều có **tần số và điện áp** mong muốn.

Các xung vuông đóng cắt nhanh chứa nhiều thành phần tần số cao, có thể gây nhiễu điện từ. Vì vậy biến tần cần bộ lọc và cách đi dây phù hợp.

![Biến tần: chỉnh lưu, bus DC, nghịch lưu; điện áp tăng theo tần số](../images/c2-bien-tan.svg)

### Vì sao điện áp phải theo tần số
Kuphaldt giải thích: cuộn dây stato là cuộn cảm, cảm kháng tỉ lệ với tần số (X_L = 2πfL).
- Tần số thấp → cảm kháng nhỏ → nếu giữ nguyên điện áp, dòng stato sẽ quá lớn.
- Vì vậy biến tần giảm điện áp **tỉ lệ** với tần số, để dòng stato luôn trong giới hạn ở mọi tốc độ. Đây là ý tưởng của điều khiển **V/f**.

### Chế độ điều khiển
Manual Inovance MD200, tham số **F0-01**:
- **0: Điều khiển vector không cảm biến (SVC):** điều khiển vector vòng hở cho ứng dụng hiệu năng cao; **một biến tần chỉ chạy một động cơ**. Manual nêu ví dụ máy công cụ, máy ly tâm, máy kéo dây, máy ép nhựa.
- **2: Điều khiển V/f.**

### Các tham số cơ bản (MD200)
| Tham số | Tên | Ý nghĩa |
|---|---|---|
| F0-02 | Nguồn lệnh | Lệnh chạy, dừng, thuận, ngược, nhấp lấy từ đâu: **0** bàn phím, **1** đầu nối điều khiển (terminal), **2** truyền thông |
| F0-03 | Nguồn tần số chính | Tần số đặt lấy từ đâu: 0/1 đặt số (có hoặc không nhớ khi mất điện), **2 AI1** (analog), 5 xung, 6 nhiều cấp tốc độ, 7 PLC đơn giản, 8 PID, 9 truyền thông… |
| F0-08 | Tần số đặt sẵn | Dùng khi nguồn tần số là đặt số |
| F0-10 | Tần số lớn nhất | Giới hạn trên của dải tần số |
| F0-12, F0-14 | Giới hạn trên, giới hạn dưới | Giới hạn tần số làm việc |
| F0-17 | Thời gian tăng tốc 1 | Thời gian từ 0 lên tần số cơ sở tăng giảm tốc (F0-25), dải 0,0–6500,0 s |
| F0-18 | Thời gian giảm tốc 1 | Tương tự khi giảm tốc |
| F1-01…F1-05 | Thông số động cơ | Công suất, điện áp, dòng, tần số, tốc độ định mức trên nhãn |

Manual lưu ý về **thời gian tăng tốc**: phải giới hạn tốc độ tăng tần số để dòng lúc tăng tốc không vượt khả năng quá dòng của biến tần. Đặt quá ngắn thì biến tần báo lỗi quá dòng.

## Ví dụ trên máy thực tế
**Băng tải chạy bằng MD200: nút Start/Stop nối vào đầu vào số, tốc độ đặt bằng biến trở 0–10 V từ PLC:**
1. Nhập thông số nhãn động cơ vào F1-01 đến F1-05, chạy dò thông số động cơ nếu tải cho phép.
2. F0-01 = 0 (SVC) nếu một biến tần chạy một động cơ và cần điều khiển chất lượng cao (SVC chỉ có ở model MD200 ba pha); hoặc 2 (V/f) cho tải đơn giản hoặc khi một biến tần chạy nhiều động cơ.
3. F0-02 = **1** (lệnh từ đầu nối).
4. F0-03 = **2** (tần số từ AI1).
5. F0-10 = 50 Hz; F0-14 = tần số nhỏ nhất mà băng tải được phép chạy.
6. F0-17 = 5 s, F0-18 = 5 s; chạy thử. Nếu báo quá dòng khi tăng tốc thì tăng F0-17.

Manual MD200 có bảng "macro ngành" (industry macro) với các giá trị gợi ý; một trong các macro dùng đúng kiểu này: F0-02 = 1 (đầu nối), F0-03 = 2 (AI), F0-10 = 50 Hz.

## Lưu ý theo hãng
- **Inovance MD200:** đèn trên bàn phím cho biết nguồn lệnh: tắt là bàn phím, sáng là đầu nối, nhấp nháy là truyền thông. F0-01 và F0-03 chỉ đổi được khi biến tần đang dừng; F0-02 và F0-17 đổi được ngay.
- **Hãng khác** (Omron, Siemens, Mitsubishi…) có các tham số cùng ý nghĩa nhưng số và tên khác. Khi chuyển sang biến tần hãng khác, tìm đúng các nhóm: nguồn lệnh, nguồn tần số, giới hạn tần số, thời gian tăng giảm tốc, thông số động cơ.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
