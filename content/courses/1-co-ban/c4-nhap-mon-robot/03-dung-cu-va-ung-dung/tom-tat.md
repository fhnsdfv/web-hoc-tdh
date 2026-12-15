## Ý chính
- **Dụng cụ cuối tay** quyết định robot làm được gì: tay kẹp để cầm vật, hoặc dụng cụ gia công (mỏ hàn, đầu phun…).
- **Bốn nhóm tay kẹp:**
  - va chạm (hàm, móng);
  - xuyên (kim, móc; cho vải, sợi);
  - hút (chân không, từ, tĩnh điện);
  - dính (keo, đóng băng).
  
  Tay kẹp công nghiệp thường là cơ khí, giác hút hoặc nam châm.
- **Chọn tay kẹp:** đủ lực cả khi tăng tốc, mặt kẹp hợp hình dạng vật, hợp bề mặt và vật liệu.
- **Dụng cụ ảnh hưởng tới robot:**
  - tải trọng phải tính cả tay kẹp và vật;
  - phải khai báo đúng TCP;
  - ABB nêu rõ phải khai báo tải trong phần mềm; khai báo sai có thể làm robot dừng hoặc hư hỏng nặng.
- **Ứng dụng:** hàn, sơn, lắp ráp, gắp đặt, đóng gói, xếp pallet, kiểm tra, cấp phôi máy.
- **Thông số chọn robot:** số trục, tải trọng, tầm với (xem vùng làm việc), độ lặp lại và độ chính xác tuyệt đối (ISO 9283), chu kỳ.

## Công thức cần nhớ
```
Tải trọng yêu cầu ≥ m_tay kẹp + m_vật (và trọng tâm nằm trong biểu đồ tải)
Hướng bất kỳ → 6 trục | Lắp ráp trên xuống → SCARA | Nhẹ và nhanh → delta | Nặng, dọc nhiều máy → gantry
```

## Tự kiểm tra
1. Gắp tấm vải để may. Tay kẹp nhóm nào thường hợp?
2. Hộp 4 kg, tay kẹp 2 kg. Robot tải trọng 5 kg có dùng được không?
3. Độ lặp lại tốt có đảm bảo đi đúng tọa độ tính từ bản vẽ CAD không?
4. Vì sao phải khai báo tải của tay kẹp trong phần mềm robot?

<details><summary>Đáp án</summary>
1. Kẹp xuyên (kim) hoặc kẹp hút tùy loại vải; Wikipedia nêu kẹp kim dùng cho vải, sợi.<br>2. Không: tổng 6 kg vượt 5 kg (chưa kể trọng tâm).<br>3. Không: đó là độ chính xác tuyệt đối, đại lượng khác (ISO 9283).<br>4. Robot dùng thông tin tải để điều khiển; khai báo sai có thể làm robot dừng khi đang chạy hoặc hư hỏng nặng (manual ABB).
</details>
