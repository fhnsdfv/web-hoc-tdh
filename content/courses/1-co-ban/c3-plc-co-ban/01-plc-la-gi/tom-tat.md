## Ý chính
- **PLC** thay mạch rơ-le đấu cứng: đầu vào nối cảm biến, nút nhấn; đầu ra nối contactor, van, đèn; cách máy chạy nằm trong chương trình.
- **Năm bộ phận:** CPU, bộ nhớ, bộ nguồn, giao diện vào ra, thiết bị lập trình.
- **Liền khối và module:** PLC liền khối có I/O cố định, dùng cho máy nhỏ. PLC module cắm card I/O vào giá, dễ mở rộng và thay thế.
- **Đầu ra rơ-le:** đóng cắt AC lẫn DC, chậm, tiếp điểm mòn. **Đầu ra transistor:** chỉ DC, nhanh, dùng cho xung tốc độ cao.
- **Bộ lọc đầu vào** (CP1E: 0–32 ms, mặc định 8 ms) chống rung tiếp điểm, nhưng làm chậm tín hiệu.
- **Chu kỳ quét (CP1E):** xử lý chung → chạy chương trình (lệnh từ đầu đến cuối) → làm tươi I/O → phục vụ ngoại vi. Thời gian chu kỳ là khoảng giữa hai lần làm tươi I/O.
- **Hệ quả:**
  - tín hiệu ngắn hơn chu kỳ có thể bị bỏ sót;
  - đầu ra chỉ đổi khi làm tươi I/O;
  - thứ tự các nhánh ảnh hưởng tới kết quả.
- **Chế độ Omron:** PROGRAM (không chạy, để cài đặt và nạp), MONITOR (chạy, sửa và ép bit được), RUN (vận hành; mặc định khi khởi động).

## Công thức cần nhớ
```
Chu kỳ = xử lý chung + chạy chương trình + làm tươi I/O + phục vụ ngoại vi
Tín hiệu vào phải dài hơn: thời gian lọc + khoảng 1 chu kỳ quét (để chắc được nhìn thấy)
```

## Tự kiểm tra
1. Một máy cần 20 đầu vào, 12 đầu ra, sau này có thể thêm trạm. Nên nghĩ tới PLC liền khối hay module?
2. Có đấu trực tiếp cuộn contactor 230 VAC vào đầu ra transistor 24 VDC được không?
3. Nhánh 1 bật bit đầu ra Y0, nhánh 5 lại tắt Y0 trong cùng một chu kỳ. Van nối với Y0 làm gì?
4. Muốn vừa chạy chương trình vừa ép bit để thử van trên CP1E thì để PLC ở chế độ nào?

<details><summary>Đáp án</summary>
1. Nên tính PLC có khả năng mở rộng: loại module, hoặc loại liền khối gắn thêm được khối I/O mở rộng.<br>2. Không: đầu ra transistor chỉ dùng cho DC. Dùng đầu ra rơ-le hoặc qua rơ-le trung gian 24 VDC.<br>3. Van không bật: đầu ra thật chỉ nhận trạng thái cuối cùng của Y0 khi làm tươi I/O (đang là OFF).<br>4. MONITOR.
</details>
