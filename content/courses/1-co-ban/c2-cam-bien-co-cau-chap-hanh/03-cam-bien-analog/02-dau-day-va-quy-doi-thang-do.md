---
title: "Đấu dây cảm biến analog và quy đổi thang đo"
sources: [kuphaldt-lia, kuphaldt-liec]
terms: [transmitter, current-loop, analog-signal, scaling, power-supply, resistance]
verified: false
---

## Mục tiêu bài học
- Phân biệt transmitter 2 dây (cấp nguồn qua vòng) và 4 dây (nguồn riêng).
- Hiểu vai trò của điện trở 250 Ω và điện áp tối thiểu cho transmitter 2 dây.
- Biết cách dò lỗi một vòng dòng 4–20 mA.

## Lý thuyết

### Transmitter 4 dây
Transmitter 4 dây có **nguồn nuôi riêng** (2 dây) và **tín hiệu ra riêng** (2 dây). Nó tự tạo ra dòng 4–20 mA, như một nguồn dòng. Kuphaldt ghi nhược điểm: phải kéo thêm dây nguồn từ xa, tốn dây, ống luồn lớn hơn, nhiều điểm đấu hơn trong tủ.

### Transmitter 2 dây
Transmitter 2 dây (cấp nguồn qua vòng) dùng **chung hai dây** cho cả nguồn nuôi lẫn tín hiệu:
- nguồn 24 VDC, transmitter và đầu vào bộ điều khiển mắc nối tiếp;
- transmitter không phải nguồn dòng, mà là **bộ điều chỉnh dòng**: nó giới hạn dòng trong vòng ở giá trị ứng với phép đo;
- nó tự nuôi mạch bên trong bằng phần điện áp và dòng còn lại ở hai đầu của nó (dòng nhỏ nhất là 4 mA). Cách này chỉ dùng được cho cảm biến công suất nhỏ.

![Transmitter 2 dây và 4 dây: nguồn, transmitter, điện trở 250 Ω trong một vòng nối tiếp](../images/c2-2-day-4-day.svg)

### Điện áp cho transmitter 2 dây
Kuphaldt lấy ví dụ:
- nguồn 24 VDC, đầu vào bộ điều khiển là điện trở 250 Ω;
- ở 20 mA, sụt áp trên điện trở là 20 mA × 250 Ω = **5 V**;
- vậy transmitter luôn còn ít nhất **24 − 5 = 19 V** ở hai đầu.

Mỗi transmitter có điện áp tối thiểu riêng ghi trong datasheet. Nếu nối thêm đồng hồ, dây dài, hoặc điện trở đầu vào lớn hơn, phải kiểm tra lại tổng sụt áp.

### Đổi dòng thành áp
Một số bộ điều khiển chỉ nhận tín hiệu áp. Khi đó mắc một **điện trở chính xác** qua đầu vào:
- 250 Ω biến 4–20 mA thành **1–5 V** (4 mA × 250 Ω = 1 V; 20 mA × 250 Ω = 5 V);
- 1–5 V là chuẩn tín hiệu áp thường dùng theo Kuphaldt.

## Ví dụ trên máy thực tế
**Dò lỗi: PLC báo áp suất bằng 0 mà máy vẫn có khí.**
1. Đo dòng trong vòng (mắc đồng hồ nối tiếp, hoặc dùng ampe kìm mA):
   - **0 mA:** vòng bị hở; kiểm tra đứt dây, cầu chì, nguồn 24 V;
   - **4 mA:** vòng tốt, transmitter thật sự đo 0 %; kiểm tra phía cơ (van, ống lấy áp);
   - **giá trị hợp lý:** lỗi nằm ở phía PLC, thường do đặt sai thang đo hoặc sai kiểu đầu vào.
2. Với transmitter 2 dây, đo điện áp giữa hai đầu transmitter: nếu thấp hơn mức tối thiểu trong datasheet thì transmitter không làm việc đúng.

**Thêm đồng hồ hiển thị tại chỗ vào vòng 2 dây có sẵn:** mắc đồng hồ **nối tiếp** vào vòng. Cộng điện trở đầu vào của đồng hồ vào tổng sụt áp, rồi kiểm tra transmitter còn đủ điện áp không.

## Lưu ý theo hãng
- Datasheet transmitter ghi điện áp nguồn cho phép và điện trở tải lớn nhất; module analog của PLC ghi điện trở đầu vào kiểu dòng. Hai thông số này dùng để tính vòng có làm việc được không.
- Một số module analog cấp sẵn nguồn cho vòng 2 dây, một số thì không; đọc kỹ sơ đồ đấu dây trong manual trước khi đấu.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
