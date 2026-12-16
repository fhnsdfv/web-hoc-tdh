---
title: "Quy trình đánh giá và giảm thiểu rủi ro (ISO 12100)"
sources: [pilz-functional-safety-poster, wiki-iso-13849]
terms: [risk-assessment, risk-reduction, safety-function, required-performance-level]
verified: false
---

## Mục tiêu bài học
- Nắm các bước đánh giá rủi ro theo ISO 12100.
- Hiểu thứ tự ba bước giảm thiểu rủi ro.
- Biết khi nào giảm rủi ro dựa vào hệ thống điều khiển, dẫn tới ISO 13849.

## Lý thuyết

### Rủi ro là gì
Poster của Pilz tóm tắt: **rủi ro** đối với một nguy hiểm là hàm của **mức độ nghiêm trọng** của tổn thương có thể xảy ra và **xác suất xảy ra**; xác suất gồm tần suất và thời gian tiếp xúc, khả năng xảy ra sự kiện nguy hiểm, khả năng tránh hoặc hạn chế tổn hại.

### Các bước đánh giá rủi ro (EN ISO 12100, theo Pilz)
1. **Xác định giới hạn của máy:** không gian, thời gian, điều kiện môi trường, cách sử dụng.
2. **Nhận diện nguy hiểm và công việc:** cho **mọi giai đoạn vòng đời** và **mọi chế độ vận hành** (lắp đặt, vận hành, bảo trì, vệ sinh…).
3. **Ước lượng rủi ro:** mức độ nghiêm trọng, khả năng tránh, tần suất, thời gian; làm **riêng cho từng rủi ro**.
4. **Đánh giá rủi ro:** rủi ro đã được giảm đủ chưa?
5. Chưa đủ → **giảm thiểu rủi ro**, rồi quay lại kiểm tra xem có phát sinh nguy hiểm mới không.
6. **Lập hồ sơ.**

![Quy trình đánh giá và giảm thiểu rủi ro theo ISO 12100](../images/n5-iso12100.svg)

### Ba bước giảm thiểu rủi ro (theo thứ tự)
1. **Thiết kế an toàn từ bản chất:** loại bỏ nguy hiểm hoặc giảm rủi ro ngay ở thiết kế (ví dụ giảm lực, giảm tốc độ, bỏ điểm kẹp).
2. **Biện pháp bảo vệ kỹ thuật:** rào chắn, thiết bị bảo vệ, biện pháp bổ sung. Nếu biện pháp này **dựa vào hệ thống điều khiển** (ví dụ cửa có công tắc ngắt động cơ), thì phần điều khiển đó phải đáp ứng **ISO 13849** hoặc **IEC 62061** (bài sau).
3. **Thông tin sử dụng:** cảnh báo, hướng dẫn, đào tạo; dùng cho rủi ro còn lại.

Mỗi biện pháp phải được đánh giá độc lập và lần lượt; sau mỗi bước hỏi lại "đã đạt mức giảm rủi ro mong muốn chưa?".

### Chức năng an toàn
Khi giảm rủi ro dựa vào điều khiển, mỗi biện pháp là một **chức năng an toàn**, ví dụ: "mở cửa → động cơ dừng an toàn", "nhấn dừng khẩn → máy dừng". Mỗi chức năng an toàn được gán một **PL yêu cầu (PLr)** từ đánh giá rủi ro (Wikipedia, ISO 13849).

## Ví dụ trên máy thực tế
**Máy ép thủy lực nhỏ, người đặt phôi bằng tay:**
- Nguy hiểm: kẹp tay khi chày ép xuống; giai đoạn: vận hành, chỉnh khuôn, vệ sinh.
- Thiết kế bản chất: giảm hành trình mở để tay không lọt vào (nếu được).
- Bảo vệ kỹ thuật: màn sáng an toàn trước vùng ép, nối vào mạch an toàn → chức năng an toàn "màn sáng bị chắn → chày dừng".
- Thông tin sử dụng: biển cảnh báo, hướng dẫn chỉnh khuôn ở chế độ riêng.

## Lưu ý theo hãng
- Poster Pilz trích các phiên bản: EN ISO 12100:2010, ISO 13849-1 (có thể bản 2023), EN IEC 62061:2021. Pilz ghi đây là mô tả đơn giản hóa; khi làm thật phải dùng bản tiêu chuẩn đầy đủ.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
