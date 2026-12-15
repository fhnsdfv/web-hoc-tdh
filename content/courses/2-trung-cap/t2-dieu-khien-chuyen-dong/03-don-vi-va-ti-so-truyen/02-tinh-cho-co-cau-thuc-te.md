---
title: "Tính cho cơ cấu thực tế"
sources: [omron-w507-nj-nx-motion, ad-motion-handbook]
terms: [electronic-gear-ratio, ball-screw, inertia-ratio, command-unit]
verified: false
---

## Mục tiêu bài học
- Tính quãng đường mỗi vòng cho vít me, puly đai, bánh răng thanh răng.
- Tính tốc độ động cơ cần cho tốc độ tải mong muốn.
- Hiểu hộp số ảnh hưởng tới tốc độ và quán tính thế nào.

## Lý thuyết

### Quãng đường mỗi vòng
Thông số "quãng đường mỗi vòng" (W507: Work Travel Distance Per Rotation) phụ thuộc cơ cấu:

| Cơ cấu | Quãng đường tải mỗi vòng trục ra |
|---|---|
| Vít me | Bước vít me (ví dụ 10 mm) |
| Puly đai răng | Số răng puly × bước răng đai |
| Bánh răng – thanh răng | π × đường kính vòng chia bánh răng |
| Bàn xoay | 360° |

![Vít me, puly đai, bánh răng thanh răng và quãng đường mỗi vòng](../images/t2-co-cau.svg)

### Thêm hộp số
Hộp số tỉ số giảm *i* (động cơ quay *i* vòng thì trục ra quay 1 vòng):
- Quãng đường mỗi vòng **động cơ** = quãng đường mỗi vòng trục ra / *i*.
- Tốc độ động cơ = tốc độ trục ra × *i*.
- Trong W507: Work Gear Ratio = 1, Motor Gear Ratio = *i* (hoặc theo phân số như ví dụ 3/5).

Motion Handbook nêu: truyền động cơ khí làm thay đổi rất nhiều **quán tính tải quy đổi** về trục động cơ; mọi quán tính tải phải quy đổi về trục động cơ khi chọn động cơ (tỉ số quán tính, chương 1). Hộp số giảm tốc còn làm tốc độ tải tối đa giảm theo tỉ số *i*.

### Tốc độ động cơ cần thiết
```
n_động cơ (v/ph) = v_tải (mm/s) × 60 × i / quãng đường mỗi vòng trục ra (mm)
```

Kiểm với tốc độ định mức của động cơ, và với tần số xung tối đa nếu dùng xung (chương 2).

## Ví dụ trên máy thực tế
**Băng tải đai răng: puly 20 răng, đai bước 5 mm, hộp số 1:10, cần 400 mm/s.**
- Quãng đường mỗi vòng puly: 20 × 5 = 100 mm.
- Tốc độ puly: 400 / 100 = 4 v/s = 240 v/ph.
- Tốc độ động cơ: 240 × 10 = 2400 v/ph, dưới 3000 v/ph của servo quán tính vừa → được.
- Thông số W507 (đơn vị mm, servo 23 bit): Command Pulse Count = 8 388 608; Work Travel Distance = 100; Work Gear Ratio = 1; Motor Gear Ratio = 10.

**Cùng máy, bỏ hộp số:** động cơ chỉ cần 240 v/ph, nhưng quán tính tải quy đổi về động cơ thay đổi; phải tính lại tỉ số quán tính trước khi chọn động cơ.

## Lưu ý theo hãng
- Bước vít me, số răng puly, tỉ số hộp số lấy theo bản vẽ cơ khí hoặc catalog nhà sản xuất cơ khí, không đoán.
- Sau khi cài, luôn kiểm bằng cách chạy một quãng đã biết rồi đo thực tế.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
