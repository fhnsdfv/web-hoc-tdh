## Ý chính
- **Line-scan:** một dòng (hoặc dải) cảm biến; chiều thứ hai do chuyển động; dùng khi cần độ phân giải, độ nhạy rất cao, kiểm bề mặt in.
- **Tần số dòng cho pixel vuông** = tốc độ vật / kích thước pixel trên vật.
- **Basler Acquisition Line Rate:** đặt giới hạn trên của tần số dòng; đọc tần số thực ở Resulting Acquisition Line Rate.
- **Đồng bộ encoder:** kích từng dòng theo encoder để ảnh không co giãn khi tốc độ thay đổi. Basler Frequency Converter: chia trước → nhân → chia sau; khối nhân cần tần số vào ≥ 10 Hz.
- Kích quá tần số dòng tối đa thì tín hiệu kích bị bỏ qua.

## Công thức cần nhớ
```
f_dòng = v (mm/s) / p (mm/pixel)
Số pixel ngang = bề rộng / p
```

## Tự kiểm tra
1. Băng tải 2 m/s, cần 0,2 mm/pixel theo chiều chuyển động: tần số dòng?
2. Băng tải tăng tốc mà camera chạy tần số cố định: ảnh bị sao?
3. Tín hiệu encoder 5 Hz đưa thẳng vào khối nhân của Frequency Converter có được không?

<details><summary>Đáp án</summary>
1. 2000 / 0,2 = 10 000 dòng/s (10 kHz).<br>2. Bị co lại theo chiều chuyển động (mỗi dòng ứng với quãng dài hơn).<br>3. Không: khối nhân yêu cầu tần số vào không dưới 10 Hz (Basler).
</details>
