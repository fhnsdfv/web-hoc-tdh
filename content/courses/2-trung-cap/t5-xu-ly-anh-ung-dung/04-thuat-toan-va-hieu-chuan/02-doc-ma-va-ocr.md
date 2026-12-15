---
title: "Đọc mã và OCR"
sources: [wiki-data-matrix, wiki-barcode-reader, wiki-ocr, wiki-machine-vision, ni-mv-lighting]
terms: [barcode, data-matrix, ocr, thresholding]
verified: false
---

## Mục tiêu bài học
- Hiểu cấu trúc mã Data Matrix và vì sao đọc được khi mã bị hỏng một phần.
- Biết các bước tiền xử lý cho OCR.
- Thiết kế được trạm đọc, kiểm mã ổn định.

## Lý thuyết

### Đọc mã bằng camera
Đầu đọc mã dùng camera chụp ảnh rồi giải mã bằng xử lý ảnh. Loại trường nhìn lớn dùng camera công nghiệp độ phân giải cao, đọc **nhiều mã cùng lúc** (Wikipedia).

### Data Matrix
- Mã 2 chiều gồm các **ô** sáng, tối xếp hình vuông hoặc chữ nhật; mỗi ô là một bit.
- Có **đường biên định vị** (hai cạnh liền chữ L) và **đường thời gian** (hai cạnh ô sáng tối xen kẽ) để tìm và xác định lưới ô.
- Chứa tới **3116 byte**; in được từ rất nhỏ (300 µm, khắc laser) tới rất lớn.
- Bản **ECC 200** dùng mã sửa lỗi **Reed–Solomon**: đọc được cả khi mã bị hỏng một phần.

![Cấu trúc Data Matrix: biên định vị chữ L, đường thời gian, vùng dữ liệu](../images/t5-data-matrix.svg)

### OCR
- Hệ OCR đời đầu phải dạy từng ký tự và chỉ đọc một phông; hệ hiện nay đọc được nhiều phông với độ chính xác cao.
- Phần mềm OCR thường **tiền xử lý** ảnh, ví dụ **nhị phân hóa** (phân ngưỡng) để tách chữ khỏi nền.
- Trong vision công nghiệp, giá trị OCR đọc được thường **so với giá trị đích** (ví dụ hạn sử dụng của lô) để ra đạt/không đạt (Wikipedia, machine vision).

### Chiếu sáng cho mã
- Mã in trên bề mặt cong, bóng: khuếch tán (NI: đáy lon).
- Mã dập (dot peen): trường tối góc thấp (NI).
- Nhãn bóng gây điểm chói: dời đèn lệch trục.

## Ví dụ trên máy thực tế
**Trạm kiểm mã lô và Data Matrix trên hộp thuốc:**
1. Kích chụp khi hộp tới.
2. Đọc Data Matrix → so với chuỗi mong đợi từ hệ thống (số lô, hạn dùng).
3. OCR dòng chữ in hạn dùng → so với giá trị đích.
4. Không đọc được hoặc sai → loại hộp, báo alarm; đếm số lần đọc lỗi liên tiếp để phát hiện đầu in hỏng.

## Lưu ý theo hãng
- Kiểu mã, kích thước ô nhỏ nhất đọc được tùy thiết bị đọc; tra datasheet và thử với mã in thật.
- Thông số OCR (phông, khoảng cách ký tự) cần dạy với mẫu in thật.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
