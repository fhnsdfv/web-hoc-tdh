## Ý chính
- **Timer** có giá trị đặt (SV), giá trị hiện tại (PV) và cờ hoàn thành (dùng làm tiếp điểm, ví dụ `T0`).
- **TIM (Omron CP1E):**
  - đếm lùi, đơn vị 0,1 s, SV dạng BCD `#0000`–`#9999` (tới 999,9 s); TIMX dùng giá trị nhị phân;
  - đầu vào OFF thì reset; OFF→ON thì đếm; PV về 0 thì cờ ON;
  - tắt giữa chừng thì đếm lại từ đầu, nên TIM hoạt động như rơ-le trễ khi có điện.
- **Các timer khác:** TIMH (10 ms), TMHH (1 ms), TTIM (cộng dồn, có nhớ), TIML (timer dài).
- **Trễ khi mất điện** dựng bằng TIM: đầu vào timer là tiếp điểm thường đóng của tín hiệu gốc; đầu ra là tín hiệu gốc HOẶC timer chưa xong.
- **CNT:**
  - đếm lùi; mỗi sườn lên của đầu vào đếm giảm PV 1; PV về 0 thì cờ `C` ON;
  - đầu vào reset đưa PV về SV;
  - CNT đếm 0–9 999 (BCD), CNTX đếm 0–65 535. CNTR đếm lên xuống.
- **Giữ giá trị:**
  - giá trị counter giữ qua mất điện khi có pin (chỉ CPU loại N/NA lắp được pin); muốn đếm lại từ đầu mỗi lần cấp điện thì OR cờ chu kỳ đầu `A200.11` vào đầu vào reset;
  - timer bị xóa khi đổi chế độ.

## Công thức cần nhớ
```
TIM N #SV : thời gian = SV × 0,1 s     (#0030 = 3,0 s)
TIMH N #SV: thời gian = SV × 0,01 s
CNT N #SV : cờ C ON sau SV sườn lên của đầu vào đếm
Off-delay: đầu vào TIM = NOT tín hiệu;  ra = tín hiệu OR NOT T
```

## Tự kiểm tra
1. Cần trễ 12,5 s bằng TIM. Đặt SV bao nhiêu?
2. Đầu vào TIM 0 bật 2 s rồi tắt, bật lại 4 s; SV = #0050. Cờ T0 có ON không?
3. Muốn đo tổng thời gian chạy của động cơ qua nhiều lần chạy, dùng timer nào?
4. CNT 0 #0010 đếm hộp. Sau khi mất điện rồi có điện lại, PV bao nhiêu? Muốn về 10 thì làm gì?

<details><summary>Đáp án</summary>
1. <code>#0125</code> (125 × 0,1 s).<br>2. Không: lần 1 tắt khi chưa đủ 5 s nên reset; lần 2 chỉ 4 s, vẫn chưa đủ 5 s.<br>3. TTIM (cộng dồn, có nhớ), hoặc cộng dồn vào một word vùng D.<br>4. PV được giữ như trước khi mất điện (nếu có pin). Muốn về 10 thì OR cờ chu kỳ đầu A200.11 vào đầu vào reset.
</details>
