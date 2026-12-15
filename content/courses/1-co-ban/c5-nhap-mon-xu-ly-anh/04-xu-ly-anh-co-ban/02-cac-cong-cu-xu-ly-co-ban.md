---
title: "Các công cụ xử lý cơ bản"
sources: [wiki-machine-vision, wiki-thresholding, wiki-blob-detection, wiki-edge-detection, wiki-template-matching, keyence-what-is-mv]
terms: [thresholding, pixel-counting, image-segmentation, blob-analysis, edge-detection, pattern-matching, barcode, ocr, gauging]
verified: false
---

## Mục tiêu bài học
- Hiểu nguyên lý các công cụ cơ bản: phân ngưỡng, đếm pixel, blob, tìm cạnh, so khớp mẫu, đọc mã, OCR, đo.
- Chọn được công cụ phù hợp cho bài toán đơn giản.

## Lý thuyết

### Phân ngưỡng (thresholding)
Chọn một giá trị xám làm **ngưỡng T**. Cách đơn giản nhất: pixel tối hơn T thành đen, sáng hơn T thành trắng. Ảnh xám thành **ảnh nhị phân**, vật tách khỏi nền.
- **Ngưỡng toàn cục:** một T cho cả ảnh. Phương pháp Otsu là cách tự chọn T nổi tiếng nhất.
- **Ngưỡng cục bộ (thích nghi):** tính T riêng cho từng vùng lân cận; hợp khi **ánh sáng không đều** trên ảnh.

![Phân ngưỡng: ảnh xám thành ảnh nhị phân, sau đó tìm blob](../images/c5-nguong-blob.svg)

### Đếm pixel
Đếm số pixel sáng (hoặc tối) trong một vùng. Công cụ đơn giản nhất để kiểm **có/không**: có nắp, có nhãn, có keo.

### Phân vùng và blob
- **Phân vùng:** chia ảnh thành các vùng để dễ phân tích hơn.
- **Blob:** vùng các pixel **liền nhau** có tính chất gần giống nhau (độ sáng, màu), khác với xung quanh. Ví dụ: lỗ đen trên vật màu xám.
- Wikipedia: blob dùng làm mốc trong ảnh, báo có vật hoặc một phần của vật. Đếm blob và so kích thước blob dùng để đếm vật, kiểm lỗ, kiểm vết bẩn (kích thước vết so với mức tối đa cho phép).

### Tìm cạnh (edge detection)
**Cạnh** là chỗ độ sáng ảnh **thay đổi đột ngột**. Tìm cạnh cho biết biên của vật, từ đó đo khoảng cách giữa hai cạnh, đường kính, góc. Đây là nền của phép **đo** (gauging): đo kích thước theo pixel rồi đổi ra mm, so với dung sai.

### So khớp mẫu (pattern matching)
Tìm trong ảnh những chỗ **giống một ảnh mẫu** đã dạy trước. Wikipedia nêu cách dựa trên tương quan chéo: kết quả cao nhất ở chỗ cấu trúc ảnh khớp với mẫu. Trong vision công nghiệp, so khớp mẫu có thể tìm vật **bị xoay, bị che một phần hoặc khác kích thước**. Kết quả là vị trí, góc của vật → dùng để dẫn robot hoặc để **định vị** các công cụ khác.

### Đọc mã và OCR
- **Đọc mã:** mã vạch 1D, Data Matrix và các mã 2D khác.
- **OCR:** đọc chữ tự động, ví dụ số serial, hạn sử dụng.
- Kết quả đọc thường được so với giá trị đích để ra đạt/không đạt.

### Chọn công cụ
| Bài toán | Công cụ |
|---|---|
| Có nắp / không nắp | Đếm pixel trong vùng nắp |
| Đếm lỗ trên tấm, tìm lỗ thiếu | Phân ngưỡng + blob |
| Đo đường kính, khoảng cách hai mép | Tìm cạnh + đo |
| Tìm vị trí, góc của chi tiết để robot gắp | So khớp mẫu |
| Kiểm mã lô, hạn sử dụng | Đọc mã, OCR |

Keyence cũng liệt kê nhận dạng mẫu, tìm cạnh, phân vùng là các thuật toán xử lý chính để nhận dạng vật, đo kích thước, tìm lỗi và ra quyết định.

## Ví dụ trên máy thực tế
**Kiểm tấm thép đột 10 lỗ, camera xám, chiếu nền:**
1. Tấm thép chặn sáng → tối; lỗ cho ánh sáng đi qua → sáng.
2. Phân ngưỡng → ảnh nhị phân.
3. Tìm blob sáng; bỏ blob quá nhỏ (khe hở, bụi).
4. Đếm blob: đủ 10 → OK; thiếu → NG. Muốn kiểm đường kính từng lỗ thì thêm công cụ tìm cạnh và đo.

Nhờ chiếu nền tạo tương phản mạnh, bài toán chỉ cần vài công cụ đơn giản.

## Lưu ý theo hãng
- Tên công cụ khác nhau giữa các hãng dù cùng nguyên lý; khi đọc manual, đối chiếu với nguyên lý ở bài này (khóa T5).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
