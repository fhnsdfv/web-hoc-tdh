## Ý chính
- **Điều khiển bằng xung:** số xung = quãng đường, tần số xung = tốc độ.
- **Kiểu tín hiệu:** xung + hướng (phổ biến nhất), CW/CCW, A/B; PLC và driver phải cài cùng kiểu.
- **Công thức (ABB e530):** tốc độ (v/ph) = 60 × tần số xung / số xung mỗi vòng.
- **Tần số tối đa giới hạn tốc độ:** H5U 200 kHz; số xung mỗi vòng càng lớn thì càng mịn nhưng tốc độ tối đa càng thấp.
- **Giới hạn của xung:** đi dây nhiều; PLC không biết vị trí thực; phối hợp khoảng 2–4 trục. Vẫn cần I/O: servo ON, lỗi, reset.
- **EtherCAT:**
  - một khung đi qua lần lượt các thiết bị, mỗi thiết bị đọc/ghi khi khung đi qua, thiết bị cuối quay khung về;
  - chu kỳ ≤ 100 µs, jitter ≤ 1 µs (mục tiêu thiết kế);
  - PLC biết vị trí, tốc độ, mô-men mọi trục; phối hợp 8–16 trục.
- **Trục trong PLC:** thông số trục, biến trục, lệnh MC dạng FB theo PLCopen.

## Công thức cần nhớ
```
n (v/ph) = 60 · f (xung/s) / P (xung/vòng)
f cần   = n · P / 60
Quãng đường mỗi xung = bước cơ cấu / P
```

## Tự kiểm tra
1. Driver đặt 5000 xung/vòng, PLC phát 100 kHz. Động cơ quay bao nhiêu v/ph?
2. Cần 3000 v/ph, PLC tối đa 200 kHz. Số xung mỗi vòng lớn nhất được đặt là bao nhiêu?
3. Máy 3 trục xung, một trục bị kẹt cơ khí. Vì sao PLC có thể không biết?
4. Vì sao Modbus TCP không hợp để phối hợp nhiều trục chính xác?

<details><summary>Đáp án</summary>
1. 60 × 100 000 / 5000 = 1200 v/ph.<br>2. P = 60 · f / n = 60 × 200 000 / 3000 = 4000 xung/vòng.<br>3. Đường xung chỉ một chiều PLC → driver; PLC không nhận vị trí thực, chỉ biết khi driver báo lỗi qua tín hiệu I/O.<br>4. Các mạng Ethernet công nghiệp thông thường không đồng bộ giữa các trục (Motion Handbook); EtherCAT có chu kỳ ngắn, ổn định để đồng bộ.
</details>
