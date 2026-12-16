---
title: "Category, MTTFd, DC và PL đạt được"
sources: [wiki-iso-13849, pilz-functional-safety-poster]
terms: [performance-level, safety-category, mttfd, diagnostic-coverage, common-cause-failure, pfhd]
verified: false
---

## Mục tiêu bài học
- Hiểu PL là dải xác suất hỏng nguy hiểm mỗi giờ.
- Biết 5 cấp kiến trúc (Category) và yếu tố MTTFd, DC, CCF.
- Biết điều kiện cuối cùng: PL đạt được ≥ PLr.

## Lý thuyết

### PL và PFHd
Wikipedia: PL là một **dải xác suất hỏng nguy hiểm mỗi giờ** (PFHd), ký hiệu a, b, c, d, e. ISO 13849-1 bao từ PLa (< 10⁻⁴/h) tới PLe (≥ 10⁻⁸/h). Theo biểu đồ trên poster Pilz, ranh giới các dải:

| PL | PFHd (1/h) |
|---|---|
| a | 10⁻⁵ ≤ PFHd < 10⁻⁴ |
| b | 3·10⁻⁶ ≤ PFHd < 10⁻⁵ |
| c | 10⁻⁶ ≤ PFHd < 3·10⁻⁶ |
| d | 10⁻⁷ ≤ PFHd < 10⁻⁶ |
| e | 10⁻⁸ ≤ PFHd < 10⁻⁷ |

### PL đạt được phụ thuộc vào gì
Theo Wikipedia, PL của một chức năng an toàn do:
- **Category** (cấp kiến trúc): B, 1, 2, 3, 4;
- **MTTFd:** thời gian trung bình tới hỏng nguy hiểm của các linh kiện; Pilz chia thấp, vừa, cao (biểu đồ đánh dấu 3, 10, 30, 100 năm; Category 4 có thể tới 2500 năm);
- **DCavg:** độ phủ chẩn đoán trung bình: tỉ lệ hỏng nguy hiểm **được phát hiện** trên tổng hỏng nguy hiểm;
- **CCF:** biện pháp chống hỏng do nguyên nhân chung (yêu cầu điểm tối thiểu 65 cho Category 2, 3, 4).

### Năm Category
| Category | Kiến trúc | Yêu cầu chính (Wikipedia) |
|---|---|---|
| B | 1 kênh | Linh kiện phù hợp ứng dụng; MTTFd thấp hoặc vừa |
| 1 | 1 kênh | Linh kiện **đã được kiểm chứng tốt**, MTTFd cao |
| 2 | 1 kênh + **thiết bị kiểm tra** | DCavg thấp tới vừa (60 % ≤ DC < 99 %) |
| 3 | **2 kênh**, giám sát chéo | Một lỗi đơn không làm mất chức năng an toàn; DCavg thấp tới vừa |
| 4 | **2 kênh**, giám sát chéo | Một lỗi đơn không làm mất chức năng; DCavg **cao** (≥ 99 %); MTTFd cao |

![Category, DC và MTTFd quyết định PL đạt được](../images/n5-category-pl.svg)

### Ba phần của một chức năng an toàn
Poster Pilz mô hình hóa mỗi chức năng thành **cảm biến → logic → cơ cấu chấp hành** (ví dụ công tắc cửa → rơ-le an toàn → hai contactor). PL của cả chức năng được tính từ PL (hoặc dữ liệu) của từng phần; dữ liệu do nhà sản xuất cung cấp (PL, PFHd, Category, MTTFd, B10D…) hoặc người thiết kế xác định.

Điều kiện cuối cùng: **PL đạt được ≥ PLr** cho từng chức năng an toàn.

## Ví dụ trên máy thực tế
**Chức năng "mở cửa → động cơ dừng", PLr d:**
- Cảm biến: công tắc cửa hai kênh.
- Logic: rơ-le an toàn có dữ liệu PL e của nhà sản xuất.
- Cơ cấu chấp hành: hai contactor nối tiếp, tiếp điểm phụ thường đóng phản hồi về rơ-le (phát hiện tiếp điểm dính).
- Kiến trúc hai kênh có chẩn đoán → hướng tới Category 3; tính PL đạt được bằng dữ liệu linh kiện (công cụ tính toán của các hãng) và so với PLr d.

## Lưu ý theo hãng
- Dữ liệu an toàn của linh kiện (PL, PFHd, B10D, MTTFd) lấy từ tài liệu nhà sản xuất; linh kiện thường không có dữ liệu thì phải tính theo phương pháp của tiêu chuẩn.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
