---
title: "Quy luật thời gian: đa thức bậc 3, bậc 5, hình thang, chữ S"
sources: [lynch-park-modern-robotics, uhh-intro-robotics, ur-script-manual, abb-rapid-reference]
terms: [trajectory-planning, trapezoidal-profile, s-curve, jerk]
verified: false
---

## Mục tiêu bài học
- Hiểu điều kiện biên về vị trí, vận tốc, gia tốc của một chuyển động.
- Tính được vận tốc và gia tốc lớn nhất của profile bậc 3 và profile hình thang.
- Biết vì sao dùng profile bậc 5 và chữ S để chuyển động êm hơn.

## Lý thuyết
Quy luật thời gian s(t) đưa robot từ s = 0 tới s = 1 trong thời gian T. Yêu cầu chung: xuất phát đứng yên, dừng đứng yên, không vượt giới hạn vận tốc và gia tốc của khớp.

![Ba dạng profile vận tốc](../images/n3-profile-van-toc.svg)

### Đa thức bậc 3
Bốn điều kiện biên: s(0) = 0, s(T) = 1, ṡ(0) = 0, ṡ(T) = 0. Giải ra:

```
s(t) = 3·(t/T)² − 2·(t/T)³
```

Với một khớp quay một góc Δθ trong thời gian T:
- **Vận tốc lớn nhất** đạt ở giữa hành trình: θ̇max = 1,5·Δθ/T.
- **Gia tốc lớn nhất** đạt ở hai đầu: θ̈max = 6·Δθ/T².

Nhược điểm: gia tốc nhảy bậc ở lúc bắt đầu và lúc kết thúc, nghĩa là **độ giật (jerk) vô cùng lớn**. Máy bị rung, tải bị lắc.

### Đa thức bậc 5
Thêm 2 điều kiện s̈(0) = 0 và s̈(T) = 0, cần đa thức bậc 5. Gia tốc bắt đầu và kết thúc êm từ 0, nên không còn bước nhảy gia tốc ở hai đầu.

### Profile hình thang
Đây là profile phổ biến nhất trên servo và robot, gồm 3 đoạn:
1. **Tăng tốc** với gia tốc a không đổi.
2. **Chạy đều** với vận tốc v.
3. **Giảm tốc** với gia tốc −a.

Công thức cho quãng đường D:

```
Thời gian tăng tốc:   ta = v / a
Tổng thời gian:       T  = D / v + v / a        (khi D ≥ v²/a)
```

- Nếu D < v²/a, robot chưa kịp đạt v đã phải giảm tốc. Profile thành **hình tam giác**.
- Lynch & Park viết điều kiện này dưới dạng chuẩn hóa: v²/a ≤ 1.
- Ưu điểm: dùng hết khả năng vận tốc và gia tốc, nên đi nhanh.
- Nhược điểm: gia tốc vẫn nhảy bậc ở 4 thời điểm chuyển đoạn.

### Profile chữ S
Giới hạn cả độ giật, gồm 7 đoạn:
1. Độ giật dương.
2. Gia tốc đều.
3. Độ giật âm.
4. Chạy đều.
5. Độ giật âm.
6. Giảm tốc đều.
7. Độ giật dương.

Gia tốc tăng giảm dần thay vì nhảy bậc, nên giảm rung và giảm sai lệch đường đi, đổi lại thời gian dài hơn một chút.

### So sánh
| Profile | Gia tốc ở hai đầu | Độ giật | Thời gian |
|---|---|---|---|
| Bậc 3 | Nhảy bậc | Vô cùng ở hai đầu | Trung bình |
| Bậc 5 | Bằng 0 | Hữu hạn | Dài hơn bậc 3 |
| Hình thang | Nhảy bậc ở 4 điểm | Vô cùng ở 4 điểm | Ngắn nhất với cùng giới hạn v và a |
| Chữ S | Tăng giảm dần | Bị giới hạn | Dài hơn hình thang một chút |

## Ví dụ trên máy thực tế

### Ví dụ 1: profile bậc 3
Một khớp quay 90° trong T = 2 s:
- θ̇max = 1,5·90/2 = **67,5°/s** (ở giây thứ 1).
- θ̈max = 6·90/4 = **135°/s²** (ở hai đầu).

Nếu khớp chỉ cho phép 120°/s² thì phải kéo dài thời gian: T ≥ √(6·90/120) ≈ **2,12 s**.

### Ví dụ 2: profile hình thang
TCP đi thẳng 500 mm với v = 0,25 m/s và a = 1,2 m/s². Đây là giá trị mặc định trong lệnh `movel` của UR.
- Thời gian tăng tốc: ta = 0,25/1,2 ≈ 0,21 s. Quãng đường tăng tốc v²/(2a) ≈ 26 mm.
- Tổng thời gian: T = 0,5/0,25 + 0,25/1,2 ≈ **2,21 s**.
- Muốn nhanh hơn nên tăng v. Với quãng đường dài, tăng a gần như không giảm được thời gian.

## Lưu ý theo hãng
- **Universal Robots:**
  - Tham số `a` và `v` của `movej` điều khiển profile vận tốc **hình thang** của khớp dẫn đầu. Tham số `t` đặt thẳng thời gian chuyển động và được ưu tiên hơn `a`, `v`.
  - Các lệnh `optimovej` và `optimovel` dùng profile **giới hạn độ giật** để chuyển động êm và ít rung hơn.
- **ABB:** lệnh `AccSet Acc, Ramp` giảm gia tốc khi chở tải dễ vỡ hoặc cần giảm rung.
  - `Acc` là phần trăm gia tốc.
  - `Ramp` là phần trăm tốc độ tăng của gia tốc. Giảm `Ramp` là giới hạn độ giật. Ví dụ `AccSet 100, 50;` làm thời gian để đạt gia tốc dài gấp đôi.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
