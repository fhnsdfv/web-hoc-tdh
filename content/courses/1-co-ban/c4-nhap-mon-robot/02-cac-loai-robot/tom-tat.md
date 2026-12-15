## Ý chính
- **Phân loại theo cấu trúc cơ khí (IFR):**
  - Descartes: 3 khớp trượt;
  - trụ: có khớp quay và khớp trượt;
  - cầu: 2 khớp quay + 1 khớp trượt;
  - SCARA: 2 khớp quay song song;
  - khớp nối: từ 3 khớp quay trở lên;
  - song song (delta): các tay tạo chuỗi khép kín.
- **Robot 6 trục:**
  - ba trục chính (đế, vai, khuỷu) đưa cổ tay tới vị trí; ba trục cổ tay chỉnh hướng dụng cụ;
  - rất đa năng: hàn, sơn, lắp ráp, cấp phôi;
  - tủ điều khiển phải đổi tọa độ sang góc khớp, và có điểm kỳ dị.
- **SCARA:** mềm theo X–Y, cứng theo Z ("độ mềm chọn lọc"), hợp cho lắp ráp. Ra đời năm 1981.
- **Delta:** ba tay song song, mọi động cơ ở đế, tay nhẹ nên rất nhanh (tới 300 lần gắp mỗi phút); hình bình hành giữ hướng dụng cụ. Dùng cho vật nhỏ, nhẹ, ví dụ trong đóng gói.
- **Descartes (gantry):** điều khiển đơn giản; loại gantry lớn, mang được tải nặng, hay dùng cấp phôi cho máy CNC.

## Công thức cần nhớ
```
Descartes PPP | Trụ R+P | Cầu RRP | SCARA RR∥ | Khớp nối ≥3R | Delta: chuỗi khép kín
Robot 6 trục: trục 1–3 → vị trí; trục 4–6 → hướng
```

## Tự kiểm tra
1. Robot có hai khớp quay song song, một trục lên xuống và một trục xoay dụng cụ là loại gì?
2. Vì sao robot delta nhanh?
3. Cần đi theo đường hàn cong với mỏ hàn luôn nghiêng đúng góc. Chọn loại robot nào?
4. Cấp phôi 25 kg cho hai máy CNC đặt cạnh nhau, muốn để trống sàn trước máy. Gợi ý loại robot.

<details><summary>Đáp án</summary>
1. SCARA.<br>2. Mọi động cơ ở đế, các tay nhẹ nên quán tính phần chuyển động nhỏ.<br>3. Robot khớp nối 6 trục (điều khiển cả vị trí lẫn hướng).<br>4. Robot gantry (Descartes) treo phía trên, chạy dọc hai máy.
</details>
