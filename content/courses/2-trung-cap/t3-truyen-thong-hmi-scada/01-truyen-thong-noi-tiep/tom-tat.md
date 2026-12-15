## Ý chính
- **Nối tiếp không đồng bộ:** gửi theo khung: bit start, 5–8 bit dữ liệu, parity (tùy chọn), 1 hoặc 2 bit stop.
- **Tốc độ bit** (bps) khác **baud** (số lần đổi trạng thái mỗi giây).
- **Parity:** thêm một bit để tổng số bit 1 luôn chẵn hoặc lẻ; bên thu kiểm lại.
- Hai thiết bị phải cài **giống hệt** tốc độ, số bit, parity, số bit stop.
- **RS-232:**
  - điểm – điểm, đơn cực (±3 V); đầu nối DE-9;
  - nối hai DTE cần cáp đảo chân; ngắn, chậm.
- **RS-485:**
  - vi sai (±200 mV), chống nhiễu đồng pha;
  - nhiều trạm, hai dây bán song công;
  - tới 1200 m; đi nối tiếp từng trạm, không hình sao;
  - chỉ là lớp điện, cần giao thức như Modbus.
- **Đấu RS-485:** A/B đảo không hỏng; nên có mass chung; cáp dài, tốc độ cao cần điện trở đầu cuối hai đầu.

## Công thức cần nhớ
```
Khung: start + dữ liệu + (parity) + stop
RS-232: 2 thiết bị, đơn cực      RS-485: nhiều trạm, vi sai, ≤ 1200 m
```

## Tự kiểm tra
1. Vì sao RS-485 chịu nhiễu tốt hơn RS-232?
2. Nối PLC với 6 biến tần cách xa 300 m. Chọn chuẩn nào, đi dây thế nào?
3. Truyền thông RS-485 mới lắp không chạy, cài đặt cổng đã khớp. Thử gì tiếp?
4. Khung 1 start, 8 dữ liệu, parity, 1 stop ở 9600 bps: mỗi giây gửi tối đa bao nhiêu khung?

<details><summary>Đáp án</summary>
1. Tín hiệu vi sai: nhiễu cảm ứng gần bằng nhau trên hai dây, bên thu chỉ đọc chênh lệch nên nhiễu triệt tiêu.<br>2. RS-485, một cặp dây xoắn đi nối tiếp qua từng biến tần, điện trở đầu cuối ở hai đầu nếu cần.<br>3. Đổi A/B, kiểm mass chung, điện trở đầu cuối, địa chỉ trạm.<br>4. Mỗi khung 11 bit → 9600 / 11 ≈ 872 khung/s.
</details>
