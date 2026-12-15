---
title: "Luồng xử lý của hệ vision"
sources: [wiki-machine-vision, keyence-what-is-mv, basler-triggered-acquisition]
terms: [camera-trigger, image-segmentation, visual-inspection, gauging, robot-guidance]
verified: false
---

## Mục tiêu bài học
- Mô tả được luồng xử lý từ lúc chụp tới lúc ra kết quả.
- Hiểu vai trò của từng bước: chụp, tiền xử lý, tách vật, rút thông tin, so sánh, xuất kết quả.
- Biết các loại kết quả hệ vision gửi đi.

## Lý thuyết

### Hai giai đoạn
Wikipedia chia quá trình làm một hệ vision thành:
- **Lúc thiết kế:** lên chi tiết yêu cầu của dự án rồi tạo giải pháp (chọn camera, đèn, ống kính, công cụ xử lý).
- **Lúc chạy:** bắt đầu bằng chụp ảnh, tiếp theo là phân tích ảnh tự động và rút ra thông tin cần thiết.

### Luồng xử lý lúc chạy
Wikipedia mô tả một chuỗi xử lý điển hình gồm nhiều bước nối tiếp:

![Luồng xử lý: chụp, tiền xử lý, tách vật, rút thông tin, so sánh, xuất kết quả](../images/c5-luong-xu-ly.svg)

| Bước | Việc làm | Ví dụ |
|---|---|---|
| 1. **Chụp ảnh** | Camera, ống kính, đèn tạo ảnh có độ khác biệt cần cho các bước sau | Kích chụp khi vật tới vị trí |
| 2. **Tiền xử lý** | Bộ lọc sửa ảnh | Lọc hình thái (morphological filtering) |
| 3. **Tách vật** | Tách các vật ra khỏi nền | Phân ngưỡng, phân vùng, tìm blob |
| 4. **Rút thông tin** | Lấy dữ liệu từ vật đã tách | Đo kích thước, đọc mã, tìm vị trí |
| 5. **So sánh** | So với giá trị chuẩn → đạt/không đạt | Đo so với dung sai; mã đọc được so với mã lưu sẵn |
| 6. **Xuất kết quả** | Gửi kết quả đi | Đạt/không đạt; vị trí, hướng cho robot; số đo; chuỗi mã |

Ở bước 1, Wikipedia nhấn mạnh: camera, ống kính, đèn phải được thiết kế để tạo ra **độ khác biệt** mà các bước sau cần. Ảnh xấu thì thuật toán tốt mấy cũng khó cứu (chương 3).

### Phần cứng xử lý
Sau khi chụp, ảnh được xử lý bằng CPU, GPU, FPGA hoặc kết hợp. Xử lý bằng deep learning đòi hỏi phần cứng mạnh hơn (khóa N4).

### Các loại kết quả
Theo Wikipedia, kết quả của hệ vision gồm:
- quyết định **đạt/không đạt**, có thể kích hoạt cơ cấu loại hàng hoặc báo động;
- **vị trí và hướng** của vật để dẫn hướng robot; cũng dùng cho trục chuyển động đơn giản hơn robot (1 hoặc 2 trục);
- **số đo**, **dữ liệu đọc từ mã và ký tự**, **số đếm và phân loại** vật;
- hiển thị quá trình, kết quả; lưu ảnh.

## Ví dụ trên máy thực tế
**Kiểm tra hạn sử dụng in trên nắp chai:**
1. Cảm biến báo chai tới → kích chụp.
2. Lọc ảnh để giảm nhiễu nền.
3. Tìm nắp chai trong ảnh, xác định vùng có chữ.
4. Đọc chữ bằng OCR.
5. So chuỗi đọc được với ngày hạn đúng của lô hàng (PLC hoặc HMI gửi xuống).
6. Gửi "OK"/"NG" cho PLC; chai "NG" bị gạt ra.

Nếu bước 3 tìm sai vị trí nắp thì bước 4 đọc sai, dù chữ in đẹp. Khi gỡ lỗi, kiểm tra từ bước đầu: ảnh có đủ tương phản không, vật có được tìm đúng không, rồi mới tới phép đo, phép đọc.

## Lưu ý theo hãng
- Tên công cụ và cách xếp chuỗi xử lý khác nhau theo hãng; khi học phần mềm của một hãng, ghép từng công cụ vào đúng bước trong bảng trên (khóa T5).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
