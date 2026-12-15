## Ý chính
- **Tỉ số bánh răng điện tử** đổi đơn vị lệnh (mm, độ) sang xung động cơ, để chương trình ra lệnh theo đơn vị của máy.
- **Servo EtherCAT (Omron W507):** đặt trong thông số trục.
  - Số xung mỗi vòng động cơ = độ phân giải encoder.
  - Quãng đường mỗi vòng trục ra.
  - Work/Motor Gear Ratio theo hộp số.
- **Bàn xoay:** Count Mode = Rotary, dải 0–360; quãng đường mỗi vòng tự bằng dải modulo.
- **Servo xung:** tỉ số đặt trên driver (e530: P04.14, hoặc P04.15/P04.16); phải khớp số xung mỗi vòng khai báo ở phía PLC.
- **Quãng đường mỗi vòng:** vít me = bước; puly đai = số răng × bước răng; bánh răng thanh răng = π × đường kính chia; bàn xoay = 360°.
- **Hộp số i:** tốc độ động cơ = tốc độ trục ra × i; quán tính tải phải quy đổi về trục động cơ.
- Luôn kiểm bằng cách chạy một quãng đã biết rồi đo thực tế.

## Công thức cần nhớ
```
Tỉ số điện tử = (Xung/vòng động cơ × Motor Gear Ratio) / (Quãng đường/vòng × Work Gear Ratio)
n_động cơ (v/ph) = v_tải (mm/s) × 60 × i / quãng đường mỗi vòng trục ra (mm)
```

## Tự kiểm tra
1. Vít me bước 20 mm, nối trực tiếp, servo 23 bit. Bao nhiêu xung ứng với 1 mm?
2. Puly 30 răng, đai bước 3 mm, không hộp số, cần 450 mm/s. Động cơ quay bao nhiêu v/ph?
3. Trục chạy được một nửa quãng đường lệnh. Nghi ngờ gì đầu tiên?
4. Bàn xoay qua hộp số 1:4, đơn vị độ. Đặt Work Gear Ratio, Motor Gear Ratio thế nào?

<details><summary>Đáp án</summary>
1. 8 388 608 / 20 ≈ 419 430 xung/mm.<br>2. Quãng đường mỗi vòng 90 mm → 450 / 90 = 5 v/s = 300 v/ph.<br>3. Số xung mỗi vòng trên driver và phía PLC không khớp (tỉ số bánh răng điện tử sai).<br>4. Work Gear Ratio = 1, Motor Gear Ratio = 4; Count Mode Rotary, dải 0–360.
</details>
