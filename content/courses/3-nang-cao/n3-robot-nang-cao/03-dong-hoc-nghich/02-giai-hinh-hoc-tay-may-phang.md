---
title: "Giải hình học cho tay máy phẳng 2 khâu"
sources: [lynch-park-modern-robotics, uhh-intro-robotics]
terms: [inverse-kinematics, law-of-cosines, closed-form-solution, reach]
verified: false
---

## Mục tiêu bài học
- Giải động học nghịch tay máy phẳng 2 khâu bằng định lý cos.
- Tìm được cả hai nghiệm khuỷu trên và khuỷu dưới.
- Nhận biết điểm nằm ngoài tầm với trước khi giải.

## Lý thuyết

### Đề bài
Tay máy phẳng 2 khâu dài L1 và L2. Cho điểm (x, y) cần tới, tìm θ1 và θ2. Động học thuận đã có ở bài 2.3:

```
x = L1·cos θ1 + L2·cos(θ1 + θ2)
y = L1·sin θ1 + L2·sin(θ1 + θ2)
```

![Hình học của bài toán: tam giác L1, L2, r](../images/n3-giai-hinh-hoc-2-khau.svg)

### Bước 1: kiểm tra tầm với
Khoảng cách từ đế tới điểm là r = √(x² + y²). Điểm chỉ tới được khi:

```
|L1 − L2|  ≤  r  ≤  L1 + L2
```

Ngoài khoảng này thì bài toán vô nghiệm. Trên hai biên thì chỉ có 1 nghiệm (tay duỗi thẳng hoặc gập hẳn).

### Bước 2: tìm θ2 bằng định lý cos
Tam giác có 3 cạnh L1, L2, r. Áp dụng định lý cos:

```
cos θ2 = (r² − L1² − L2²) / (2·L1·L2)
θ2 = ± arccos(...)
```

Hai dấu ± chính là hai nghiệm:
- **θ2 > 0:** khuỷu dưới.
- **θ2 < 0:** khuỷu trên.

Khi cài đặt bằng máy tính, kiểm tra |cos θ2| ≤ 1 cũng chính là kiểm tra tầm với ở bước 1.

### Bước 3: tìm θ1
- **γ** là góc của đường nối đế tới điểm: **γ = atan2(y, x)**.
- **β** là góc giữa khâu 1 và đường nối đó: **β = atan2(L2·sin θ2, L1 + L2·cos θ2)**.
- **θ1 = γ − β.** Công thức này dùng chung cho cả hai nghiệm, vì dấu của θ2 đã nằm sẵn trong β.

Nên dùng hàm **atan2(y, x)** thay cho arctan(y/x). atan2 xét dấu của cả x và y nên cho góc đúng ở cả 4 góc phần tư, và không bị chia cho 0 khi x = 0.

## Ví dụ trên máy thực tế
Cho L1 = 400 mm, L2 = 300 mm, điểm cần tới (346,4; 500) mm. Đây là điểm ở ví dụ động học thuận của bài 2.3.

1. **Kiểm tra tầm với:** r = √(346,4² + 500²) ≈ 608,3 mm, nằm giữa 100 mm và 700 mm, nên có 2 nghiệm.
2. **Tìm θ2:** cos θ2 = (370 000 − 160 000 − 90 000) / 240 000 = 0,5, nên θ2 = ±60°.
3. **Tìm γ:** γ = atan2(500; 346,4) ≈ 55,28°.
4. **Khuỷu dưới (θ2 = +60°):** β ≈ 25,28°, nên θ1 = 55,28° − 25,28° = **30°**. Đúng với bộ góc ban đầu.
5. **Khuỷu trên (θ2 = −60°):** β ≈ −25,28°, nên θ1 ≈ **80,57°**.

Thay (80,57°; −60°) vào động học thuận cũng ra đúng (346,4; 500): cả hai nghiệm đều đúng.

Trên robot SCARA, hai nghiệm này gọi là "tay trái" và "tay phải". Khi lập trình gắp–đặt phải giữ một cấu hình xuyên suốt. Đổi cấu hình giữa chừng làm cánh tay quét một vòng lớn, dễ va vào đồ gá.

## Lưu ý theo hãng
- Robot SCARA ghi cấu hình tay trái/tay phải bằng dữ liệu cấu hình trong điểm dạy; cách ghi và lệnh đổi cấu hình khác nhau theo hãng, tra manual lập trình robot.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
