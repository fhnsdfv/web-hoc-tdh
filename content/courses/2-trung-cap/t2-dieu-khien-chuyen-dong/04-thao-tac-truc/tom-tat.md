## Ý chính
- **Lệnh chuyển động là FB** (Omron theo PLCopen): MC_Power, MC_Home, MC_MoveJog, MC_MoveAbsolute, MC_MoveRelative, MC_Stop, MC_Reset.
- **Trạng thái trục:**
  - Disabled (servo OFF) → MC_Power → Standstill;
  - lệnh chuyển động → Homing, Discrete Motion, Continuous Motion; xong thì về Standstill;
  - lỗi trục → Error Deceleration Stopping; MC_Reset để xóa.
- **Kiểu Execute:** chạy khi Execute có sườn lên, lấy biến vào tại lúc đó. **Kiểu Enable:** chạy mỗi chu kỳ khi Enable TRUE.
- **Biến ra:**
  - Busy, Active, Done, CommandAborted, Error;
  - gọi instance mỗi chu kỳ khi Busy;
  - trình tự phải xử lý cả Done lẫn Error/CommandAborted.
- **JOG:** chạy khi còn giữ nút; MC_MoveJog có PositiveEnable, NegativeEnable.
- **Về gốc:** cần trước khi định vị chính xác (encoder tương đối: mỗi lần bật nguồn).
  - Kiểu: đơn giản, hai tốc độ, cảm biến rồi xung Z.
  - Thông số: kiểu, tín hiệu gốc (Z hay ngoài), chiều, tốc độ nhanh/chậm, offset.
- **Tuyệt đối** so với gốc; **tương đối** so với vị trí hiện tại.
- **Biên dạng:** hình thang (tốc độ, gia tốc, giảm tốc); chữ S giảm giật.
- **Done của lệnh định vị** phụ thuộc In-position Check Time.

## Công thức cần nhớ
```
Disabled →(MC_Power)→ Standstill →(lệnh)→ Motion →(xong)→ Standstill
Execute: sườn lên mới chạy; đổi đích giữa chừng không có tác dụng
Tuyệt đối: đích = tọa độ; tương đối: đích = hiện tại + quãng đường
```

## Tự kiểm tra
1. Trình tự đặt Execute của MC_MoveAbsolute luôn TRUE. Lần thứ hai cần chạy tới điểm khác thì sao?
2. Trình tự chỉ chờ Done. Khi người vận hành nhấn dừng (MC_Stop) giữa chừng, chuyện gì xảy ra?
3. Kiểu về gốc nào ít bị ảnh hưởng khi thay cảm biến gần gốc?
4. Cấp phôi từng bước 30 mm thì dùng lệnh nào?

<details><summary>Đáp án</summary>
1. Không chạy: lệnh kiểu Execute chỉ chạy khi có sườn lên; phải tắt Execute rồi bật lại.<br>2. Lệnh bị chen ngang, CommandAborted bật, Done không bật → trình tự treo nếu không xử lý CommandAborted.<br>3. Cảm biến gần gốc rồi tìm xung Z: gốc lấy theo xung Z chính xác, lặp lại.<br>4. MC_MoveRelative với quãng đường 30 mm.
</details>
