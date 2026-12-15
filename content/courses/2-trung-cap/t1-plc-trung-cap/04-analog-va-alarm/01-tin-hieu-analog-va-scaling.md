---
title: "Tín hiệu analog và quy đổi thang đo"
sources: [kuphaldt-lia, omron-w479-cp1e-hardware, omron-w483-cp1e-instructions]
terms: [analog-signal, current-loop, scaling, open-circuit-detection, function-plc]
verified: false
---

## Mục tiêu bài học
- Hiểu đường đi của tín hiệu analog: đại lượng thật → mA → số nguyên trong PLC → đại lượng thật.
- Lập được công thức y = mx + b cho một bộ chuyển đổi.
- Biết dải số và chức năng phát hiện đứt dây của mô-đun analog.

## Lý thuyết

### Ba lần đổi
Kuphaldt mô tả: mỗi giá trị thật phải đổi thành dòng analog tương ứng, rồi thành **số nguyên** trong PLC, rồi đổi ngược lại thành giá trị thật. Tất cả các bước dùng cùng một phương trình tuyến tính:

```
y = m·x + b      m: hệ số góc (độ dốc), b: giá trị tại điểm đầu
```

Tín hiệu 4–20 mA biểu diễn 0–100 % thang đo. Dải dòng là 20 − 4 = 16 mA, nên:

```
I (mA) = 16 · (phần trăm / 100) + 4
```

![Đường đi tín hiệu: áp suất 0–10 bar → 4–20 mA → 0–6000 → 0,00–10,00 bar](../images/t1-analog.svg)

### Dải số của mô-đun analog
Mô-đun chuyển dòng thành số theo dải cố định của từng loại. Ví dụ mô-đun vào analog Omron CP1W-AD041 (manual W479):

| Thông số | Giá trị |
|---|---|
| Độ phân giải | 1/6000 toàn thang |
| 4–20 mA (và 1–5 V, 0–10 V…) | 0000–1770 hex = **0–6000** |
| Dải chuyển đổi được | FED4–189C hex = −300 đến 6300 (dòng 3,2–4 mA cho số âm) |
| Dưới 3,2 mA | Chức năng **phát hiện đứt dây** tác động, dữ liệu thành giá trị đặc biệt (manual ghi 8,000) |
| Độ chính xác (25 °C) | 0,3 % toàn thang với tín hiệu áp, 0,4 % với tín hiệu dòng |
| Thời gian chuyển đổi | 2 ms/kênh |

Loại 1/12000 (CP1W-AD042) cho dải 0000–2EE0 hex = 0–12000.

Đây là lợi ích của tín hiệu 4–20 mA so với 0–20 mA: dây đứt cho 0 mA, nằm ngoài dải sống, nên PLC **phân biệt được** "giá trị 0 %" (4 mA) và "đứt dây" (0 mA).

### Lập công thức quy đổi
Cảm biến áp suất 0–10 bar, 4–20 mA, vào CP1W-AD041 (0–6000):

```
m = (10 − 0) / (6000 − 0) = 0,001667 bar/đơn vị
b = 0
P (bar) = 0,001667 · Raw
```

Tổng quát, đổi từ số thô `Raw` trong dải [RawMin, RawMax] sang đại lượng [EuMin, EuMax]:

```
Eu = (Raw − RawMin) · (EuMax − EuMin) / (RawMax − RawMin) + EuMin
```

Nên viết công thức này thành một **function** (`F_Scale`): phép tính thuần, không cần nhớ gì, dùng lại cho mọi kênh analog (chương 3).

### Lệnh SCL của Omron CP1E
CP1E có lệnh **SCL(194)** đổi tuyến tính theo hai điểm A, B:
- `P1`: giá trị đã quy đổi của điểm A (**BCD** 4 chữ số);
- `P1+1`: giá trị thô của điểm A (nhị phân);
- `P1+2`, `P1+3`: tương tự cho điểm B.
- Kết quả là số **BCD**. Cờ lỗi bật nếu tham số quy đổi không phải BCD hoặc hai giá trị thô bằng nhau.

Vì kết quả là BCD, khi dùng tiếp để so sánh, tính toán phải chú ý kiểu dữ liệu.

## Ví dụ trên máy thực tế
**Giám sát áp suất khí nén cấp vào máy:**
- Cảm biến 0–10 bar, 4–20 mA → kênh analog → `Raw`.
- `P_bar := F_Scale(Raw, 0, 6000, 0.0, 10.0);`
- `P_bar < 4,5 bar` liên tục 2 s → alarm "Áp suất khí thấp", chặn chạy tự động.
- Kênh báo đứt dây → alarm riêng "Đứt dây cảm biến áp suất"; khi đó giá trị `P_bar` không tin được, không dùng để điều khiển.

Ngưỡng 4,5 bar và 2 s là số minh họa; ngưỡng thật lấy theo yêu cầu khí nén của các cơ cấu trên máy.

## Lưu ý theo hãng
- Dải số, độ phân giải, giá trị báo đứt dây khác nhau theo từng mô-đun; luôn tra manual mô-đun trước khi viết công thức (CP1W-AD041: 0–6000; AD042: 0–12000).
- **Omron NJ/NX:** có kiểu số thực REAL, viết công thức quy đổi bằng ST thuận tiện hơn lệnh SCL.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
