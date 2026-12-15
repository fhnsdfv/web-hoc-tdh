---
title: "Vòng hở, vòng kín và điều khiển đóng/ngắt"
sources: [kuphaldt-lia-pid, wiki-pid-controller]
terms: [open-loop, closed-loop, process-variable, setpoint, controller-output, final-control-element, process-load, on-off-control]
verified: false
---

## Mục tiêu bài học
- Biết các thành phần của một vòng điều khiển quá trình.
- Phân biệt điều khiển vòng hở và vòng kín.
- Hiểu ưu, nhược của điều khiển đóng/ngắt.

## Lý thuyết

### Các thành phần của vòng
Kuphaldt dùng ví dụ bộ trao đổi nhiệt: hơi nóng làm nóng dòng chất lỏng, cần giữ nhiệt độ chất lỏng ra ổn định.
- **Giá trị quá trình (PV):** đại lượng đo được, cần điều khiển (nhiệt độ ra, do bộ truyền nhiệt độ đo).
- **Giá trị đặt (SP):** giá trị mong muốn.
- **Bộ điều khiển:** so PV với SP, quyết định đầu ra.
- **Đầu ra (MV):** lệnh tới **phần tử chấp hành cuối**, ở đây là van điều khiển hơi; phần tử khác có thể là bơm biến tốc, động cơ…
- **Nhiễu tải (load):** mọi biến không do vòng điều khiển nhưng ảnh hưởng PV, ví dụ nhiệt độ chất lỏng vào thay đổi.

![Vòng điều khiển nhiệt độ: cảm biến, bộ điều khiển, van, quá trình, nhiễu tải](../images/t6-vong-kin.svg)

### Vòng hở và vòng kín
- **Vòng hở:** đặt đầu ra cố định (ví dụ van mở 40 %) mà không đo lại; nhiễu tải làm PV lệch mà không ai sửa.
- **Vòng kín:** bộ điều khiển liên tục đo PV, so với SP và sửa đầu ra. Kuphaldt gọi đây là chế độ **tự động** với vòng phản hồi khép kín: cảm biến → bộ truyền → bộ điều khiển → phần tử chấp hành → quá trình → cảm biến.

### Điều khiển đóng/ngắt
Cách đơn giản nhất: PV thấp hơn ngưỡng dưới thì mở hết van, cao hơn ngưỡng trên thì đóng hết.
- PV **dao động** giữa hai ngưỡng, không bao giờ đứng yên ở SP, vì muốn đứng yên thì van phải ở giữa đóng và mở.
- Phần tử chấp hành đóng ngắt liên tục, mau mòn.
- Đủ cho điều khiển nhiệt độ trong nhà, nhưng không hợp với quá trình cần chính xác (Kuphaldt).

Muốn PV ổn định tại SP cần đầu ra **liên tục** (0–100 %): đó là điều khiển P, PI, PID (chương 3).

## Ví dụ trên máy thực tế
**Bể gia nhiệt nước cho máy rửa chai:**
- PV: nhiệt độ nước (cảm biến Pt100); SP: 60 °C.
- Phần tử chấp hành: van hơi điều khiển được độ mở.
- Nhiễu tải: lượng nước lạnh bổ sung, số chai đi qua.
- Đóng/ngắt (van mở hết hoặc đóng hết): nhiệt độ dao động quanh 60 °C, van đóng mở liên tục. Dùng PID điều khiển độ mở van liên tục: nhiệt độ ổn định hơn, van ít mòn hơn.

## Lưu ý theo hãng
- Nhiều PLC có lệnh PID sẵn (Omron CP1E: PIDAT, chương 3). Đầu ra PID là giá trị liên tục; cách đưa ra phần tử chấp hành (ví dụ analog 4–20 mA tới van) tùy phần cứng.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
