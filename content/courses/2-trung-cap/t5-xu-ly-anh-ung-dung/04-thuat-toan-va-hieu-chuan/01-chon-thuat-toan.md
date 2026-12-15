---
title: "Chọn thuật toán cho kiểm tra, đo và định vị"
sources: [wiki-machine-vision, wiki-thresholding, wiki-blob-detection, wiki-edge-detection, wiki-template-matching]
terms: [thresholding, blob-analysis, edge-detection, pattern-matching, gauging, region-of-interest, subpixel]
verified: false
---

## Mục tiêu bài học
- Ghép các công cụ cơ bản thành chuỗi xử lý cho từng loại bài toán.
- Biết dùng công cụ định vị để các công cụ sau "bám" theo vật.
- Nhận biết điểm yếu của từng công cụ.

## Lý thuyết

### Chuỗi xử lý điển hình
Wikipedia mô tả chuỗi nhiều bước: bộ lọc sửa ảnh → tách vật → rút thông tin (đo, đọc mã) → so với giá trị đích để ra đạt/không đạt (khóa C5).

Một bước hay bị bỏ qua: **định vị trước**. Vật trên băng tải không bao giờ nằm đúng một chỗ; dùng so khớp mẫu (hoặc tìm cạnh tham chiếu) để tìm vị trí, góc của vật, rồi **dời ROI** của các công cụ sau theo vị trí đó.

![Chuỗi: định vị bằng so khớp mẫu, dời ROI, rồi đo và kiểm](../images/t5-chuoi-xu-ly.svg)

### Chọn theo bài toán
| Bài toán | Chuỗi công cụ | Điểm yếu cần chú ý |
|---|---|---|
| Có/không chi tiết | Định vị → đếm pixel trong ROI | Ngưỡng thay đổi theo ánh sáng |
| Đếm, kiểm lỗ, vết bẩn | Định vị → phân ngưỡng → blob, lọc theo diện tích | Bụi, phản xạ tạo blob giả |
| Đo kích thước | Định vị → tìm cạnh (dưới pixel) → khoảng cách → đổi ra mm | Méo ống kính, phối cảnh, hiệu chuẩn (bài 4.3) |
| Định vị cho robot | So khớp mẫu → vị trí, góc → đổi sang tọa độ robot | Hiệu chuẩn tay – mắt (khóa N4) |
| Đọc mã, chữ | Định vị → đọc mã / OCR → so với giá trị đích | Chất lượng in, chiếu sáng (bài 4.2) |

### Lưu ý về từng công cụ
- **Phân ngưỡng:** ánh sáng không đều thì dùng ngưỡng cục bộ (thích nghi) (Wikipedia).
- **Blob:** vùng pixel liền nhau có tính chất giống nhau; dùng làm mốc, đếm vật.
- **Tìm cạnh:** cạnh là chỗ độ sáng thay đổi đột ngột; ảnh nhòe, chiếu sáng kém làm cạnh mờ.
- **So khớp mẫu:** tìm chỗ giống ảnh mẫu, có thể khi vật xoay, bị che một phần, khác kích thước; mẫu dạy trên ảnh xấu thì kết quả kém.

## Ví dụ trên máy thực tế
**Kiểm vỏ hộp nhựa: đo chiều rộng 40 ± 0,1 mm và kiểm có đủ 4 lỗ:**
1. So khớp mẫu theo đường viền vỏ → vị trí, góc.
2. ROI đo dời theo vị trí: tìm hai cạnh bên → khoảng cách (pixel) → đổi mm → so dung sai.
3. ROI kiểm lỗ dời theo vị trí: phân ngưỡng → blob → đếm 4, diện tích trong khoảng cho phép.
4. Kết quả gộp: đạt khi cả hai kiểm tra đạt.

## Lưu ý theo hãng
- Tra phần mềm vision đang dùng xem công cụ nào cho phép dời ROI theo kết quả định vị; tên gọi khác nhau theo hãng.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
