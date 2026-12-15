---
title: "Các thành phần của hệ vision"
sources: [keyence-what-is-mv, wiki-machine-vision, basler-triggered-acquisition, emva-1288]
terms: [machine-vision, machine-vision-lighting, image-sensor, smart-camera, frame-grabber, camera-trigger, contrast]
verified: false
---

## Mục tiêu bài học
- Kể được bốn thành phần của hệ vision và vai trò của từng phần.
- Hiểu camera thông minh và hệ camera rời với máy tính xử lý.
- Biết hệ vision trao đổi tín hiệu với PLC thế nào.

## Lý thuyết

### Bốn thành phần
Keyence chia hệ vision thành bốn thành phần:

| Thành phần | Vai trò | Chi tiết |
|---|---|---|
| **Chiếu sáng** | Tạo ảnh có đủ **độ tương phản** để phân tích | Ảnh hưởng tới chất lượng ảnh, màu, kết cấu bề mặt; có đèn nền, đèn vòng, đèn hồng ngoại… (chương 3) |
| **Quang học** (ống kính) | Hội tụ ánh sáng lên cảm biến | Quyết định trường nhìn, tiêu cự, độ sâu trường ảnh (chương 3) |
| **Cảm biến ảnh** | Biến ánh sáng thành tín hiệu điện | Hai loại chính: CMOS và CCD (chương 2) |
| **Thuật toán xử lý** | Phân tích ảnh, rút ra thông tin | Nhận dạng mẫu, tìm cạnh, phân vùng… để định vị, đo, tìm lỗi, quyết định (chương 4) |

![Bốn thành phần của hệ vision và luồng tín hiệu với PLC](../images/c5-thanh-phan.svg)

### Camera thông minh và hệ rời
Wikipedia: phần chụp ảnh (camera) có thể **tách rời** bộ xử lý ảnh chính, hoặc **gộp chung**. Loại gộp chung thường gọi là **camera thông minh** (smart camera, smart sensor).

- **Gộp chung (camera thông minh):** toàn bộ phần xử lý nằm trong cùng vỏ với camera; Wikipedia gọi đây là xử lý nhúng (embedded processing).
- **Tách rời:** camera nối tới phần cứng xử lý riêng, ví dụ thiết bị xử lý chuyên dụng, hoặc card thu ảnh (frame grabber) trong máy tính qua chuẩn Camera Link, CoaXPress. Camera số cũng có thể nối thẳng vào máy tính qua USB hoặc Gigabit Ethernet, không cần card thu ảnh.

### Thông số camera
Chọn camera cần so sánh thông số giữa các hãng. **EMVA 1288** là tiêu chuẩn của Hiệp hội Vision châu Âu về cách **đo và trình bày** thông số cảm biến và camera cho machine vision. Bản 4.0 có hiệu lực từ tháng 6/2021. Camera ghi "đo theo EMVA 1288" thì thông số so sánh được với nhau.

### Kích chụp (trigger)
Camera có thể chụp liên tục (free run) hoặc chỉ chụp khi có **tín hiệu kích chụp**. Tài liệu Basler ghi phần lớn ứng dụng ảnh hiện đại dùng kiểu kích chụp. Có hai cách:
- **Kích bằng phần cứng:** một tín hiệu điện đưa vào **đường vào** (input line) của camera; có thể chọn kích ở sườn lên hay sườn xuống. Tín hiệu nội của camera (timer, counter) cũng dùng được.
- **Kích bằng phần mềm:** một lệnh gửi qua phần mềm điều khiển camera.

Basler cảnh báo: không kích nhanh hơn tốc độ khung hình tối đa của camera; tín hiệu kích tới lúc camera **chưa sẵn sàng sẽ bị bỏ qua**. Camera có tín hiệu báo "đang chờ kích" để kiểm tra.

### Trao đổi với PLC
Ghép các ý trên, một chu trình thường gặp:
1. Có sản phẩm tới vị trí chụp → camera nhận tín hiệu kích chụp.
2. Camera chụp, xử lý ảnh, rút ra thông tin (Wikipedia: chụp → phân tích → rút thông tin cần thiết).
3. Kết quả gửi đi: quyết định đạt/không đạt, hoặc dữ liệu như vị trí, giá trị đo, chuỗi mã.
4. Quyết định đạt/không đạt có thể kích hoạt cơ cấu **loại sản phẩm lỗi** hoặc **báo động**; vị trí và hướng của vật gửi cho robot.

## Ví dụ trên máy thực tế
**Trạm kiểm tra nhãn trên băng tải (khóa C3):**
- Cảm biến quang báo chai tới; PLC xuất một xung vào đường vào kích chụp của camera (kích bằng phần cứng, sườn lên).
- Camera trả về kết quả "OK" hoặc "NG" cho PLC.
- PLC dùng kết quả "NG" để bật xi lanh gạt chai lỗi.

Hai điểm cần tính khi thiết kế:
- **Tốc độ:** khoảng cách giữa hai chai phải đủ để camera kịp xong một lần chụp trước khi có kích tiếp; nếu không, lần kích sau bị bỏ qua và chai đó không được kiểm.
- **Vị trí:** từ lúc kích chụp tới lúc có kết quả, chai đã đi thêm một đoạn; vị trí xi lanh gạt phải tính theo tốc độ băng tải và thời gian xử lý.

## Lưu ý theo hãng
- Mỗi hãng có cách nối kích chụp (đầu vào số, lệnh qua truyền thông) và cách gửi kết quả khác nhau; tra manual của camera và mô-đun truyền thông của PLC (khóa T3, T5).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
