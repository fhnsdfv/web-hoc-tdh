## Ý chính
- **Nội suy** = điều khiển nhiều trục chung để đầu công cụ đi đúng đường (thẳng, cung). Chạy từng trục riêng không cho đường thẳng.
- **Nhóm trục (Omron):** tối đa 4 trục; servo ON → có gốc mọi trục → MC_GroupEnable → lệnh nội suy → MC_GroupDisable. Khi nhóm bật, không chạy lệnh đơn trục trên các trục đó.
- **Trạng thái nhóm:** Disabled, Standby, Moving, Stopping, ErrorStop (reset bằng MC_GroupReset).
- **Nội suy thẳng:** 2–4 trục; tốc độ đặt trên đường đi, chia ra từng trục theo tỉ lệ quãng.
- **Nội suy cung (Omron):** 2 trục, CW/CCW; CircMode: điểm đi qua, tâm, bán kính; trục phải ở Linear Mode.
- **Nối đường:** Buffer Mode cho nhóm trục; Omron 1 lệnh chạy + 7 lệnh đệm. Transition Mode 10 (Superimpose Corners) giảm sốc ở góc.

## Công thức cần nhớ
```
L   = √(ΔX² + ΔY²)
F_X = F × ΔX / L ;  F_Y = F × ΔY / L
```

## Tự kiểm tra
1. Bàn XY đi từ (0, 0) tới (90, 120) mm với F = 50 mm/s. Tính tốc độ từng trục.
2. Nhóm trục đang Standby nhưng một trục chưa homing. Lệnh nội suy có chạy được không?
3. Cung tròn khai báo bằng bán kính có nhược điểm gì so với khai báo điểm đi qua?
4. Muốn ra lệnh MC_MoveAbsolute cho trục X đang thuộc nhóm trục đang bật. Được không?

<details><summary>Đáp án</summary>
1. L = 150 mm; F_X = 50 × 90 / 150 = 30 mm/s; F_Y = 50 × 120 / 150 = 40 mm/s.<br>2. Không: nhóm chỉ sẵn sàng khi mọi trục servo ON, đã có gốc và không trục nào đang MC_Stop.<br>3. Cùng bán kính và chiều quay vẫn có hai cung (ngắn, dài), phải chọn đúng (Omron: dấu bán kính); ba điểm thì xác định duy nhất một cung.<br>4. Không: phải tắt nhóm (MC_GroupDisable) trước.
</details>
