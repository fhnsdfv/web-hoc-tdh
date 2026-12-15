## Ý chính
- **Động cơ bước:**
  - mỗi xung quay một bước, 200 bước/vòng (1,8°) ở bước đủ;
  - vi bước tới 50 000 bước/vòng;
  - thường chạy vòng hở, quá tải thì mất bước mà không biết;
  - hợp dưới khoảng 1000 v/ph, nên để tải dùng khoảng 50 % mô-men.
- **Servo:**
  - vòng kín với encoder tích hợp;
  - driver đóng ba vòng lồng nhau: vị trí → tốc độ → mô-men (dòng điện);
  - chạy tới 3000–6000 v/ph.
- **Tỉ số quán tính** tải/rotor: servo lý tưởng dưới 10:1; step trong khoảng 10 lần.
- **Encoder tương đối:**
  - A, B lệch 90° cho biết chiều; Z một xung mỗi vòng;
  - đếm x4 nên độ phân giải đo bằng 1/4 khoảng ứng với một xung;
  - mất điện mất vị trí → về gốc khi bật nguồn.
- **Encoder tuyệt đối:** biết vị trí ngay khi bật nguồn; về gốc khi lắp đặt, thay động cơ, hết pin.
- Omron 1S: 23 bit = 8 388 608 xung/vòng.

## Công thức cần nhớ
```
Góc mỗi bước (bước đủ) = 360° / 200 = 1,8°
Độ phân giải đo encoder tương đối (x4) = khoảng ứng với 1 xung / 4
Encoder n bit → 2^n xung/vòng        23 bit → 8 388 608
```

## Tự kiểm tra
1. Driver step đặt 1600 bước/vòng. Mỗi xung quay bao nhiêu độ?
2. Encoder 2500 xung/vòng, đếm x4: mỗi vòng có bao nhiêu đơn vị đếm?
3. Vì sao hệ step vòng hở nên có cảm biến kiểm tra vị trí theo chu kỳ?
4. Máy cần về gốc mỗi lần bật nguồn. Đổi loại encoder nào để bỏ việc này?

<details><summary>Đáp án</summary>
1. 360 / 1600 = 0,225°.<br>2. 2500 × 4 = 10 000.<br>3. Vòng hở không biết khi mất bước; cảm biến phát hiện sai vị trí để dừng hoặc về gốc lại.<br>4. Encoder tuyệt đối: chỉ về gốc khi lắp đặt, thay động cơ hoặc mất dữ liệu (hết pin).
</details>
