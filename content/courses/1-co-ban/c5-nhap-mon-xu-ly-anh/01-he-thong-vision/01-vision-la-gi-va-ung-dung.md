---
title: "Vision là gì và dùng để làm gì"
sources: [wiki-machine-vision, keyence-what-is-mv]
terms: [machine-vision, visual-inspection, gauging, robot-guidance, barcode, ocr]
verified: false
---

## Mục tiêu bài học
- Hiểu machine vision (thị giác máy) là gì trong nhà máy.
- Phân biệt bốn nhóm ứng dụng: kiểm tra, đo, dẫn hướng robot, đọc mã.
- Nhận biết bài toán nào hợp để giải bằng vision.

## Lý thuyết

### Machine vision
Bài viết về machine vision trên Wikipedia định nghĩa: đó là công nghệ và phương pháp dùng **hình ảnh** để **kiểm tra và phân tích tự động**, cho các ứng dụng như kiểm tra tự động, điều khiển quá trình và dẫn hướng robot, chủ yếu trong công nghiệp.

Keyence mô tả hệ vision bắt chước mắt người: **camera chụp ảnh**, **phần mềm phân tích** ảnh. Phần mềm phân tích hình dạng, màu, kết cấu bề mặt, kích thước, rồi đưa ra quyết định hoặc kích hoạt một hành động.

### Bốn nhóm ứng dụng
| Nhóm | Hệ vision trả lời | Kết quả gửi đi |
|---|---|---|
| **Kiểm tra** | Sản phẩm có lỗi, thiếu, sai không? | Đạt / không đạt |
| **Đo** | Kích thước bao nhiêu? | Giá trị đo, so với dung sai |
| **Dẫn hướng** | Vật nằm ở đâu, xoay bao nhiêu? | Vị trí và góc cho robot |
| **Nhận dạng, đọc mã** | Đây là sản phẩm nào, mã gì, chữ gì? | Chuỗi ký tự, mã vạch |

Wikipedia giải thích thêm:
- kết quả phổ biến của kiểm tra tự động là **quyết định đạt/không đạt**; quyết định này có thể kích hoạt cơ cấu **loại sản phẩm lỗi** hoặc **báo động**;
- với **đo** (gauging), giá trị đo được so với giá trị chuẩn và dung sai;
- với kiểm tra vết bẩn, vết lỗi, kích thước lỗi đo được so với mức tối đa cho phép theo tiêu chuẩn chất lượng;
- với **dẫn hướng robot**, phần lớn các bước giống kiểm tra, nhưng kết quả là **vị trí và hướng** của vật.

![Bốn nhóm ứng dụng của vision: kiểm tra, đo, dẫn hướng, đọc mã](../images/c5-ung-dung.svg)

### Lợi ích
Keyence nêu các lợi ích trong sản xuất:
- **chất lượng:** phát hiện lỗi nhỏ ngay trong lúc sản xuất, chỉnh kịp thời, giảm sản phẩm lỗi;
- **hiệu suất:** máy làm thay việc kiểm tra lặp lại, ổn định hơn, giảm sai sót của người;
- **chi phí nhân công:** người chuyển sang việc cần quyết định phức tạp;
- **giảm lãng phí:** phản hồi tức thời, máy chỉnh trong lúc chạy, ít phế phẩm.

Keyence còn nhấn mạnh: kiểm tra ngay trên dây chuyền (inline) cho phép kiểm **từng sản phẩm** theo cùng một tiêu chí, thay vì lấy mẫu hay kiểm bằng tay.

### Bài toán nào hợp với vision
- Hợp: đặc điểm **nhìn thấy được** trong ảnh với độ tương phản đủ; sản phẩm đi qua vị trí chụp ổn định; tiêu chí đạt/không đạt **rõ ràng, đo được**.
- Khó: lỗi nằm bên trong vật, bị che khuất; bề mặt rất bóng hoặc trong suốt (cần chiếu sáng đặc biệt, chương 3); tiêu chí "đẹp/xấu" mơ hồ.

## Ví dụ trên máy thực tế
| Trên dây chuyền đóng chai | Nhóm ứng dụng |
|---|---|
| Kiểm tra nắp đã đóng, nhãn dán đúng | Kiểm tra |
| Đo mức nước trong chai | Đo |
| Đọc hạn sử dụng in trên nắp | Đọc mã (OCR) |
| Robot gắp chai đổ trên băng tải | Dẫn hướng robot |

Chai không đạt: hệ vision gửi tín hiệu "NG" cho PLC; PLC bật xi lanh gạt chai ra khỏi băng tải (khóa C3, trạm loại hộp lỗi).

## Lưu ý theo hãng
- Các hãng vision (Keyence, Cognex, Omron…) đều có camera thông minh làm được cả bốn nhóm việc; công cụ và cách cài đặt khác nhau theo hãng (khóa T5).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
