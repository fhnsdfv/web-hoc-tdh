## Ý chính
- **Cảm biến analog** báo giá trị đo, thường qua một **transmitter** chuyển thành tín hiệu điện chuẩn.
- **0–10 V:** đơn giản, nhưng sụt áp trên dây dài gây sai số đo.
- **4–20 mA:** vòng nối tiếp nên dòng ở mọi chỗ bằng nhau, không bị sai số do điện trở dây. Đây là chuẩn tín hiệu hiện trường phổ biến nhất.
- **Điểm 0 sống:** 4 mA là 0 %, còn 0 mA là có lỗi (đứt dây). Nhờ vậy phân biệt được "giá trị 0" với "mất tín hiệu".
- **Quy đổi tuyến tính.** Thang đo của transmitter và của PLC phải khớp nhau; người làm phải tự đặt.
- **Transmitter 4 dây** có nguồn riêng, tự tạo dòng. **Transmitter 2 dây** điều chỉnh dòng trong vòng và lấy nguồn ngay từ vòng; chỉ dùng cho cảm biến công suất nhỏ.
- **Điện trở 250 Ω** biến 4–20 mA thành 1–5 V. Với nguồn 24 V, transmitter 2 dây còn ít nhất 19 V ở 20 mA.
- **Dò lỗi:** đo dòng trong vòng. 0 mA là hở mạch; 4 mA là vòng tốt và đang đo 0 %; giá trị hợp lý thì kiểm tra cài đặt phía PLC.

## Công thức cần nhớ
```
Giá trị = Min + (I − 4)/16 × (Max − Min)        I = 4 + (Giá trị − Min)/(Max − Min) × 16
4 mA = 0 %, 8 = 25 %, 12 = 50 %, 16 = 75 %, 20 mA = 100 %
U = I × 250 Ω: 4–20 mA → 1–5 V           U_transmitter ≥ U_nguồn − I_max × R_vòng
```

## Tự kiểm tra
1. Transmitter áp suất 0–10 bar, PLC đọc 10 mA. Áp suất bao nhiêu?
2. Cần báo mức 40 % thang đo bằng tín hiệu dòng. Dòng là bao nhiêu?
3. PLC đọc 0 mA từ cảm biến mức. Có kết luận được bồn rỗng không?
4. Vòng 2 dây dùng nguồn 24 V, đầu vào PLC 250 Ω, thêm đồng hồ hiển thị 250 Ω nối tiếp. Ở 20 mA transmitter còn bao nhiêu vôn?

<details><summary>Đáp án</summary>
1. (10 − 4)/16 = 37,5 % → 3,75 bar.<br>2. 4 + 0,4 × 16 = 10,4 mA.<br>3. Không: 0 mA nằm dưới 4 mA, là dấu hiệu lỗi (đứt dây, mất nguồn); bồn rỗng thì phải là 4 mA.<br>4. Sụt áp 20 mA × 500 Ω = 10 V → còn 14 V. So với điện áp tối thiểu trong datasheet của transmitter.
</details>
