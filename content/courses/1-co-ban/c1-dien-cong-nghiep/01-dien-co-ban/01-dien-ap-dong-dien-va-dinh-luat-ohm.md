---
title: "Điện áp, dòng điện, điện trở và định luật Ohm"
sources: [kuphaldt-lia, kuphaldt-liec]
terms: [voltage, electric-current, resistance, ohms-law, electric-power, direct-current, power-supply]
verified: false
---

## Mục tiêu bài học
- Hiểu điện áp, dòng điện, điện trở là gì và đo bằng gì.
- Phân biệt nguồn và tải trong một mạch.
- Dùng định luật Ohm và công thức công suất để tính dòng, áp, công suất cho thiết bị trong tủ điện.

## Lý thuyết

### Ba đại lượng cơ bản
| Đại lượng | Ký hiệu | Đơn vị | Hiểu nôm na |
|---|---|---|---|
| Điện áp | U (hoặc V) | vôn (V) | Chênh lệch "áp lực" điện giữa **hai điểm**; luôn đo giữa hai điểm |
| Dòng điện | I | ampe (A) | Lượng điện tích chạy **qua** một dây trong một giây |
| Điện trở | R | ôm (Ω) | Mức cản trở dòng điện của vật dẫn hoặc tải |

Cách đo khác nhau:
- **Đo áp:** đặt hai que đồng hồ vào hai điểm, mắc song song với phần cần đo.
- **Đo dòng:** phải cắt mạch để dòng chạy qua đồng hồ (mắc nối tiếp), hoặc dùng ampe kìm kẹp quanh một dây.

### Nguồn và tải
Nguồn đưa năng lượng vào mạch, tải lấy năng lượng ra. Sách của Kuphaldt phân biệt hai loại bằng chiều dòng điện so với cực tính (dùng chiều dòng điện quy ước, từ + sang − ở mạch ngoài):
- **Nguồn** (pin, bộ nguồn 24 VDC): dòng điện đi **ra** từ cực dương. Nguồn cấp năng lượng cho mạch.
- **Tải** (cuộn rơ-le, đèn, van điện từ): dòng điện đi **vào** cực dương. Tải nhận năng lượng và biến thành dạng khác (từ trường, ánh sáng, nhiệt).

Cách nhìn này giúp đọc đúng cực tính khi đấu thiết bị DC, ví dụ cảm biến và đầu vào PLC.

![Mạch một nguồn một tải: dòng ra khỏi cực dương của nguồn, vào cực dương của tải](../images/c1-nguon-tai-ohm.svg)

### Định luật Ohm
Với một điện trở, dòng điện tỉ lệ thuận với điện áp đặt vào và tỉ lệ nghịch với điện trở:

```
U = I · R        I = U / R        R = U / I
```

### Công suất
Công suất là tốc độ truyền năng lượng, đơn vị oát (W): 1 W = 1 J/s. Công suất điện bằng điện áp nhân dòng điện:

```
P = U · I = I² · R = U² / R
```

Năng lượng tiêu thụ bằng công suất nhân thời gian, thường tính bằng kWh: tải 1 kW chạy 1 giờ tiêu thụ 1 kWh.

### Điện trở của dây dẫn
Dây đồng cũng có điện trở, tỉ lệ với chiều dài và tỉ lệ nghịch với tiết diện. Theo bảng trong sách *Lessons in Electric Circuits*, điện trở suất của đồng là 1,678 × 10⁻⁶ Ω·cm, tức khoảng 0,0168 Ω·mm²/m:

```
R_dây = ρ · l / A
```

Dây dài, tiết diện nhỏ, dòng lớn thì **sụt áp trên dây** đáng kể, tải cuối dây nhận ít điện áp hơn nguồn.

## Ví dụ trên máy thực tế
**1. Tính dòng qua cuộn van điện từ.** Giả sử cuộn van ghi 24 VDC, 4,8 W:
- Dòng: I = P / U = 4,8 / 24 = 0,2 A.
- Điện trở cuộn dây: R = U / I = 24 / 0,2 = 120 Ω.

**2. Chọn bộ nguồn 24 VDC.** Tủ điện có 10 van như trên chạy cùng lúc, cộng PLC và cảm biến khoảng 1,5 A:
- Tổng dòng: 10 × 0,2 + 1,5 = 3,5 A.
- Nên chọn bộ nguồn có dòng định mức lớn hơn, ví dụ 5 A, để còn dự phòng.

**3. Sụt áp trên dây dài.** Van đặt cách tủ 50 m, đi dây 0,75 mm²:
- Dây đi và về dài 100 m, điện trở ≈ 0,0168 × 100 / 0,75 ≈ 2,2 Ω.
- Sụt áp ≈ 0,2 × 2,2 ≈ 0,45 V, van còn nhận khoảng 23,5 V.
- Nếu đấu 5 van chung một cặp dây (1 A) thì sụt áp ≈ 2,2 V, van chỉ còn khoảng 21,8 V. Khi đó cần dây to hơn hoặc đặt nguồn gần hơn.

## Lưu ý theo hãng
- Số liệu cuộn van trong ví dụ là giả định. Khi làm thật, lấy công suất hoặc dòng của cuộn dây trên nhãn thiết bị hoặc catalogue của hãng.
- Dải điện áp cho phép khác nhau theo từng thiết bị; xem datasheet trước khi kết luận sụt áp có chấp nhận được không.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
