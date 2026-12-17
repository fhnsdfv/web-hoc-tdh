---
title: "Điện xoay chiều và điện ba pha"
sources: [kuphaldt-lia, kuphaldt-liec, abb-tap3-earthing, abb-starting-combinations, tcvn-7995-2009]
terms: [alternating-current, rms-value, frequency, three-phase, phase-voltage, line-voltage, power-factor, electric-power]
verified: false
---

## Mục tiêu bài học
- Hiểu giá trị hiệu dụng (RMS) và tần số của điện xoay chiều.
- Phân biệt điện áp pha và điện áp dây, đấu sao và đấu tam giác.
- Tính được công suất và dòng điện của tải ba pha.

## Lý thuyết

### Điện xoay chiều
Điện áp xoay chiều đổi chiều liên tục theo dạng hình sin.
- **Tần số** f là số chu kỳ mỗi giây (Hz). Lưới 50 Hz thì một chu kỳ dài 1/50 = 20 ms.
- **Giá trị đỉnh** là điện áp lớn nhất trong một chu kỳ.
- **Giá trị hiệu dụng (RMS)** là giá trị một chiều tương đương, sinh ra cùng công suất trên một điện trở. Với dạng sin:

```
U_RMS = U_đỉnh / √2 ≈ 0,707 · U_đỉnh
```

Đồng hồ và nhãn thiết bị ghi giá trị **hiệu dụng**: lưới "230 V" có đỉnh khoảng 325 V. Sách của Kuphaldt nhấn mạnh hệ số √2 chỉ đúng với dạng **sin**. Với dạng sóng khác (ví dụ điện áp đầu ra biến tần), tỉ số giữa đỉnh và hiệu dụng sẽ khác.

### Điện ba pha
Máy phát ba pha tạo ra ba điện áp hình sin lệch nhau 120°. Có hai cách đấu nguồn hoặc tải:

| | Đấu sao (Y) | Đấu tam giác (Δ) |
|---|---|---|
| Điện áp | U_dây = √3 · U_pha | U_dây = U_pha |
| Dòng điện | I_dây = I_pha | I_dây = √3 · I_pha |
| Dây trung tính | Có thể lấy ra từ điểm sao | Không có |

Hệ thống sao 4 dây (ba pha + trung tính N) cho hai cấp điện áp cùng lúc:
- giữa hai pha: điện áp dây, dùng cho động cơ ba pha;
- giữa pha và N: điện áp pha, dùng cho tải một pha.

Ví dụ trong tài liệu của ABB: điện áp pha 230 V dùng cho tải một pha. Khi đó điện áp dây là √3 × 230 ≈ 400 V. Ở Việt Nam, lưới hạ áp quen gọi là 220/380 V, tần số 50 Hz. TCVN 7995:2009 (tương đương IEC 60038) khuyến cáo chuyển dần các hệ 220/380 V sang 230/400 V, nên nhãn thiết bị có thể ghi một trong hai cách.

![Ba điện áp lệch nhau 120° và cách đấu sao, đấu tam giác](../images/c1-ba-pha.svg)

### Công suất ba pha
Với tải ba pha cân bằng, công suất tổng bằng ba lần công suất một pha. Đổi sang đại lượng dây:

```
S = √3 · U_dây · I_dây              (công suất biểu kiến, VA)
P = √3 · U_dây · I_dây · cos φ      (công suất tác dụng, W)
```

- **cos φ (hệ số công suất)** là tỉ số giữa công suất thật sự tiêu thụ P và công suất biểu kiến S.
- Tải thuần trở (điện trở sấy) có cos φ = 1.
- Tải có cuộn dây (động cơ) có cos φ < 1: dòng điện lớn hơn mức cần cho cùng một công suất.

## Ví dụ trên máy thực tế
**Dòng điện của động cơ 7,5 kW.** Bảng tham khảo trong catalogue khởi động động cơ của ABB (động cơ lồng sóc ba pha 1500 vòng/phút, 50 Hz) ghi động cơ 7,5 kW ở 380–400 V có dòng định mức khoảng 15,5 A.
- Công suất biểu kiến: S = √3 × 400 × 15,5 ≈ 10,7 kVA.
- Con số này lớn hơn 7,5 kW vì hai lý do:
  - 7,5 kW là công suất **cơ** trên trục, động cơ còn tổn hao bên trong (hiệu suất < 1);
  - cos φ của động cơ nhỏ hơn 1.
- ABB ghi rõ bảng chỉ để tham khảo, dòng thật thay đổi theo hãng và số cực. Khi chọn thiết bị bảo vệ, luôn dùng **dòng ghi trên nhãn động cơ**.

**Đo kiểm nguồn ba pha** bằng đồng hồ:
- Ba cặp pha–pha phải xấp xỉ bằng nhau (ví dụ khoảng 380–400 V).
- Pha–N bằng khoảng điện áp dây chia √3.
- Nếu một cặp lệch hẳn, nghi ngờ mất pha hoặc lỏng đầu cốt trước khi cấp điện cho động cơ.

## Lưu ý theo hãng
- Dòng định mức của động cơ luôn lấy theo **nhãn động cơ** của hãng; bảng dòng của ABB chỉ để tham khảo (như đã nêu ở trên).
- Điện áp, tần số danh định của lưới theo quy định quốc gia; thiết bị nhập khẩu phải kiểm điện áp định mức trên nhãn trước khi đấu.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
