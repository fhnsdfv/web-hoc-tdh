---
title: "Tính độ phân giải theo yêu cầu bài toán"
sources: [wiki-machine-vision, keyence-what-is-mv, ni-mv-lighting, emva-1288]
terms: [image-resolution, field-of-view, pixel, subpixel, region-of-interest]
verified: false
---

## Mục tiêu bài học
- Đi từ yêu cầu bài toán (vật, chi tiết nhỏ nhất, dung sai) tới số pixel cần.
- Hiểu vì sao "đủ pixel" chưa đủ: còn tương phản, chiếu sáng, ống kính.
- Biết đọc thông số camera một cách so sánh được.

## Lý thuyết

### Các bước tính
1. **Trường nhìn (FOV):** kích thước vật + phần dư cho sai lệch vị trí khi cấp vật.
2. **Kích thước nhỏ nhất cần thấy:** chi tiết, vết lỗi nhỏ nhất, hoặc dung sai đo.
3. **Số pixel phủ lên kích thước nhỏ nhất:** người thiết kế chọn, tùy thuật toán và độ tương phản (một chi tiết chỉ phủ 1 pixel thì rất dễ lẫn với nhiễu).
4. **Số pixel cần theo mỗi chiều:**

```
mm/pixel cần ≤ Kích thước nhỏ nhất / Số pixel phủ lên nó
Số pixel ≥ FOV / (mm/pixel cần)
```

5. Chọn camera có số pixel lớn hơn kết quả, với tỉ lệ khung phù hợp hình dạng FOV.

![Từ yêu cầu bài toán tới số pixel camera](../images/t5-tinh-do-phan-giai.svg)

### Dưới pixel (subpixel)
Nhiều công cụ tìm cạnh cho vị trí cạnh **nhỏ hơn một pixel** bằng cách nội suy giá trị xám quanh cạnh. NI nhắc tới việc tìm cạnh dưới pixel và gợi ý: khi cần độ chính xác đó, dùng **đèn nền ánh sáng đơn sắc** (đỏ, lục hoặc lam) để cạnh sắc nét. Độ chính xác dưới pixel phụ thuộc chất lượng ảnh, không phải con số cố định; phải thử trên mẫu thật.

### Vùng quan tâm (ROI)
Chỉ xử lý phần ảnh cần thiết (ROI) giúp nhanh hơn. Nhiều camera còn cho đọc ra một ROI nhỏ hơn cảm biến để tăng tốc độ khung hình (Basler: thời gian đọc phụ thuộc chiều cao ROI, chương 1.2).

### So sánh thông số camera
Số pixel chưa nói hết: độ nhạy, nhiễu, dải động của cảm biến cũng quan trọng. Thông số đo theo **EMVA 1288** thì so sánh được giữa các hãng (khóa C5).

## Ví dụ trên máy thực tế
**Đo đường kính trục 12 mm, dung sai ±0,05 mm, trục lệch tối đa ±5 mm khi cấp:**
- FOV ngang: 12 + 2 × 5 + dư = khoảng 25 mm.
- Người thiết kế muốn dung sai 0,05 mm phủ ít nhất khoảng 5 pixel → 0,01 mm/pixel.
- Số pixel ngang ≥ 25 / 0,01 = 2500 → chọn camera khoảng 2500 pixel ngang trở lên, hoặc thu nhỏ FOV bằng cách định vị trục tốt hơn.

Con số "5 pixel" ở trên là lựa chọn thiết kế cho ví dụ, không phải quy định; thử trên ảnh thật để quyết định.

## Lưu ý theo hãng
- Datasheet camera ghi số pixel, kích thước pixel, tốc độ khung hình ở độ phân giải đầy đủ. Đọc thêm bảng EMVA 1288 nếu hãng có công bố.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
