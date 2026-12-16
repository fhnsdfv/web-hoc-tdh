---
title: "Xác định PL yêu cầu bằng đồ thị rủi ro"
sources: [pilz-functional-safety-poster, wiki-iso-13849]
terms: [required-performance-level, performance-level, safety-function, risk-assessment]
verified: false
---

## Mục tiêu bài học
- Dùng đồ thị rủi ro S – F – P để xác định PLr cho một chức năng an toàn.
- Hiểu ý nghĩa từng tham số.
- Biết giới hạn của phương pháp.

## Lý thuyết

### Ba tham số (theo Pilz)
- **S – Mức nghiêm trọng của tổn thương**
  - S1: nhẹ (thường hồi phục được);
  - S2: nặng (thường không hồi phục được, kể cả tử vong).
- **F – Tần suất và/hoặc thời gian tiếp xúc nguy hiểm**
  - F1: hiếm tới khá thường xuyên và/hoặc thời gian tiếp xúc ngắn;
  - F2: thường xuyên tới liên tục và/hoặc thời gian tiếp xúc dài.
- **P – Khả năng tránh hoặc hạn chế tổn hại**
  - P1: có thể tránh trong điều kiện nhất định;
  - P2: hầu như không thể tránh.

Pilz ghi thêm: **xác suất xảy ra sự kiện nguy hiểm thấp có thể hạ PLr một mức**.

### Đồ thị rủi ro
Đi từ điểm bắt đầu theo S → F → P, kết quả là PLr từ **a** (đóng góp giảm rủi ro thấp) tới **e** (cao) (theo hình trên poster Pilz):

| S | F | P | PLr |
|---|---|---|---|
| S1 | F1 | P1 | a |
| S1 | F1 | P2 | b |
| S1 | F2 | P1 | b |
| S1 | F2 | P2 | c |
| S2 | F1 | P1 | c |
| S2 | F1 | P2 | d |
| S2 | F2 | P1 | d |
| S2 | F2 | P2 | e |

![Đồ thị rủi ro S – F – P cho ra PLr a đến e](../images/n5-do-thi-rui-ro.svg)

### Xác định tham số P (theo Pilz, bản 2023)
Poster Pilz đưa bảng các yếu tố, mỗi yếu tố chọn A, B hoặc C:

| Yếu tố | A | B | C |
|---|---|---|---|
| Người dùng máy | Có chuyên môn | Không chuyên môn | – |
| Tốc độ phần gây nguy hiểm | Thấp, rất thấp | Trung bình | Cao |
| Khả năng lùi tránh | Được trong ≥ 50 % trường hợp | Được trong < 50 % | Không thể |
| Khả năng nhận biết nguy hiểm | Được trong ≥ 50 % trường hợp | Chỉ được trong < 50 % | Không thể |
| Độ phức tạp thao tác | Thấp hoặc không tương tác | Trung bình tới cao | – |

Quy tắc: có ít nhất một **C**, **hoặc** chọn **B** từ 3 lần trở lên → **P2**; không có C **và** B không quá 2 lần → **P1**.

### Lưu ý
- Wikipedia: đồ thị (hình A.1 của ISO 13849-1) là **ví dụ** cách xác định PLr, **không phải** công cụ đánh giá rủi ro; kết quả là mức PL, không phải mức rủi ro.
- PLr xác định từ **rủi ro vốn có**: rủi ro khi chưa có biện pháp bảo vệ, hoặc khi biện pháp đó hỏng, bị vô hiệu.
- Bản 2023 của ISO 13849-1 có thay đổi về tham số P; khi làm dự án, dùng đúng phiên bản tiêu chuẩn đang áp dụng.

## Ví dụ trên máy thực tế
**Chức năng "mở cửa cell robot → robot dừng":**
- Robot gây chấn thương nặng: **S2**.
- Người vào cell vài lần mỗi ca, thời gian ngắn: chọn **F1** hoặc **F2** theo đánh giá thực tế (giả sử F2 vì vào thường xuyên).
- Robot nhanh (C) → **P2**.
- Kết quả: S2 – F2 – P2 → **PLr e**.

Các lựa chọn F trong ví dụ là giả định để minh họa cách đọc đồ thị; đánh giá thật phải làm theo máy cụ thể và có lập hồ sơ.

## Lưu ý theo hãng
- IEC 62061 dùng cách tính lớp (Cl = Fr + Pr + Av) và mức SIL thay cho PL; poster Pilz có bảng quy đổi. Chọn một tiêu chuẩn và áp dụng nhất quán cho máy.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
