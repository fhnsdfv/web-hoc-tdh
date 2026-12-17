## Ý chính
- **Đổi chuyển động khi trục đang chạy:** chạy lại cùng instance (đổi Position, Velocity…) hoặc ra lệnh mới với `BufferMode`.
- **Aborting:** hủy lệnh cũ, chạy ngay. **Buffered:** chờ lệnh cũ xong, có dừng. **Blending:** nối tại đích lệnh cũ, không dừng; tốc độ chuyển tiếp Low, Previous, Next hoặc High.
- **Omron NJ/NX:** mỗi trục một ô đệm; đệm lệnh thứ hai là lỗi.
- **Jerk:** tốc độ đổi gia tốc; jerk khác 0 cho S-curve, giảm giật và dao động tải.
- **Override:** MC_SetOverride 0–500 % (Omron), đổi tốc độ mà không đổi đích; 0 % là đứng yên nhưng lệnh vẫn chạy.

## Công thức cần nhớ
```
Jerk = Gia tốc / (Thời gian tăng tốc × Tỉ lệ có jerk / 2)
Blending, lệnh tương đối: vị trí cuối = tổng hai quãng
Blending, lệnh tuyệt đối: vị trí cuối = đích lệnh thứ hai
```

## Tự kiểm tra
1. Cần trục khoan dừng ở từng lỗ rồi mới đi lỗ tiếp. Chọn Buffer Mode nào?
2. Lệnh 1 chạy 300 mm/s, lệnh 2 chạy 100 mm/s, nối bằng Blending High. Trục đi qua đích lệnh 1 với tốc độ bao nhiêu?
3. Gia tốc 10 000 mm/s², tăng tốc 0,05 s, tỉ lệ jerk 100 %. Tính Jerk.
4. Override đang 0 %, Done của lệnh có bật không?

<details><summary>Đáp án</summary>
1. Buffered: lệnh mới chỉ chạy khi lệnh cũ xong bình thường.<br>2. 300 mm/s (lấy tốc độ lớn hơn).<br>3. 10 000 / (0,05 × 1 / 2) = 400 000 mm/s³.<br>4. Không: trục đứng ở tốc độ 0 nhưng lệnh vẫn đang chạy.
</details>
