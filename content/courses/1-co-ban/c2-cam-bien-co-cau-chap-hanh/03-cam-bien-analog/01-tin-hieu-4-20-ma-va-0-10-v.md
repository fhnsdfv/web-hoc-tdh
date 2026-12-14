---
title: "Tín hiệu 4–20 mA và 0–10 V"
sources: [kuphaldt-lia, kuphaldt-liec]
terms: [analog-signal, current-loop, transmitter, scaling, sensor, voltage, electric-current]
verified: false
---

## Mục tiêu bài học
- Hiểu vì sao tín hiệu dòng 4–20 mA chống nhiễu, chống sai số đường dây tốt hơn tín hiệu áp.
- Hiểu ý nghĩa của "điểm 0 sống" (4 mA).
- Quy đổi được giữa dòng điện, phần trăm và giá trị đo.

## Lý thuyết

### Tín hiệu analog là gì
Cảm biến ON/OFF chỉ báo có hay không. Cảm biến **analog** báo **bao nhiêu**: áp suất 3,2 bar, nhiệt độ 85 °C, mức nước 60 %. Thiết bị đo rồi chuyển thành tín hiệu điện gọi là **transmitter** (bộ chuyển đổi tín hiệu).

### Tín hiệu áp 0–10 V
Theo *Lessons in Electric Circuits*, một chuẩn tín hiệu áp phổ biến là **0–10 V**: 0 V là 0 %, 10 V là 100 %, 5 V là 50 %.
- **Ưu điểm:** rất đơn giản.
- **Nhược điểm:** dây dẫn có điện trở. Dòng nhỏ chạy qua dây làm **sụt áp**, nên điện áp tới đầu đo thấp hơn điện áp ở transmitter. Phần sụt áp đó chính là **sai số đo**, dây càng dài càng sai.

### Tín hiệu dòng 4–20 mA
Transmitter, dây và đầu vào bộ điều khiển mắc **nối tiếp** thành một **vòng dòng**. Trong mạch nối tiếp, dòng điện qua mọi phần tử **bằng nhau** (chương 1 của khóa C1). Vì vậy:
- dòng ở đầu đo đúng bằng dòng ở transmitter, dù dây có điện trở;
- *Lessons in Electric Circuits* gọi đây là ưu điểm quyết định của tín hiệu dòng: **không suy giảm tín hiệu** do điện trở dây.

*Lessons in Industrial Automation* ghi 4–20 mA DC là chuẩn truyền tín hiệu hiện trường phổ biến nhất trong công nghiệp hiện nay.

| Dòng | Phần trăm |
|---|---|
| 4 mA | 0 % |
| 8 mA | 25 % |
| 12 mA | 50 % |
| 16 mA | 75 % |
| 20 mA | 100 % |

### Điểm 0 sống
Thang bắt đầu từ **4 mA**, không phải 0 mA. Kuphaldt gọi đó là **điểm 0 sống** (live zero):
- 4 mA là giá trị đo 0 % hợp lệ;
- **0 mA nghĩa là có sự cố**, ví dụ đứt dây.

Nhờ vậy PLC phân biệt được "mức nước bằng 0" với "dây cảm biến bị đứt".

![Quan hệ tuyến tính giữa dòng 4–20 mA và giá trị đo; dưới 4 mA là vùng báo lỗi](../images/c2-4-20ma.svg)

### Quy đổi thang đo
Quan hệ giữa dòng và giá trị đo là **đường thẳng**:

```
Giá trị = Min + (I − 4) / (20 − 4) × (Max − Min)
I = 4 + (Giá trị − Min) / (Max − Min) × 16
```

Kuphaldt nhấn mạnh: thang đo của bên gửi và bên nhận **phải khớp nhau**, và điều này không tự xảy ra. Người làm phải chỉnh thang đo của transmitter và đặt đúng thang trong PLC hoặc đồng hồ hiển thị.

## Ví dụ trên máy thực tế
**Transmitter nhiệt độ, thang 50–250 °C** (ví dụ trong sách của Kuphaldt):
- PLC đọc 12 mA → 50 % → 50 + 0,5 × 200 = **150 °C**.
- PLC đọc 7,2 mA → (7,2 − 4) / 16 = 20 % → 50 + 0,2 × 200 = **90 °C**.
- PLC đọc 0 mA → không phải "50 °C", mà là **lỗi**: kiểm tra dây và nguồn của transmitter.

**Chọn tín hiệu cho cảm biến áp suất cách tủ 80 m:** chọn 4–20 mA. Dây dài làm sụt áp, nếu dùng 0–10 V thì giá trị đọc được bị lệch.

## Lưu ý theo hãng
- Module analog của PLC (Omron, Inovance, Siemens…) thường cho chọn kiểu đầu vào (4–20 mA, 0–20 mA, 0–10 V, ±10 V) bằng cấu hình hoặc cách đấu dây. Giá trị số mà PLC trả về cho 4 mA và 20 mA khác nhau giữa các hãng và các module; tra manual module.
- Nhiều module có báo lỗi khi dòng dưới một ngưỡng (đứt dây). Dùng bit báo lỗi này trong chương trình, đừng chỉ đọc giá trị.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
