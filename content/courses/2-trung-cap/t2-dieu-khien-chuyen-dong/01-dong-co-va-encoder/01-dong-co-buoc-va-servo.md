---
title: "Động cơ bước và servo"
sources: [ad-motion-handbook, wiki-stepper-motor, wiki-servomotor, wiki-servo-drive]
terms: [stepper-motor, servo-motor, servo-drive, open-loop, closed-loop, microstepping, missed-step, inertia-ratio, position-loop, velocity-loop, torque-loop]
verified: false
---

## Mục tiêu bài học
- Hiểu nguyên lý điều khiển vị trí của động cơ bước và servo.
- So sánh được ưu, nhược của hai loại.
- Chọn được step hay servo cho một ứng dụng.

## Lý thuyết

### Động cơ bước
Động cơ bước quay theo từng **bước góc nhỏ, rời rạc**. Mỗi xung từ driver làm động cơ quay một bước, nên đặt được vị trí **mà không cần cảm biến phản hồi**.
- Loại phổ biến nhất là động cơ lưỡng cực 4 dây, **200 bước/vòng, 1,8°/bước** ở chế độ bước đủ.
- Driver hiện nay hỗ trợ **vi bước** (microstepping): mỗi xung chỉ quay một phần của bước. Các chế độ thường dùng có 400, 800… đến 50 000 bước/vòng. Đánh đổi: vi bước càng mịn thì tần số xung cần càng cao.
- Thường chạy **vòng hở**: không có encoder.

Nhược điểm của vòng hở (Motion Handbook, Wikipedia):
- Nếu tải vượt khả năng, động cơ **mất bước**: vị trí sai mà bộ điều khiển không biết; phải về gốc hoặc hiệu chuẩn lại.
- Mô-men giảm nhanh khi tốc độ tăng; hệ step thường hợp nhất **dưới 1000 vòng/phút**.
- Nên chọn dư: tải chỉ dùng khoảng **50 %** mô-men có sẵn.

Ưu điểm: rẻ; không rung lắc khi đứng yên; một số driver giảm dòng khi đứng yên để đỡ nóng.

### Servo
Servo là cơ cấu **vòng kín**: động cơ gắn **encoder**, bộ điều khiển so vị trí đo được với vị trí mong muốn rồi điều khiển động cơ để triệt sai lệch. Servo công nghiệp luôn có encoder tích hợp.

Driver servo đóng ba vòng điều khiển lồng nhau:
- **Vòng mô-men (vòng dòng điện):** điều chỉnh dòng động cơ, tỉ lệ với mô-men.
- **Vòng tốc độ:** so tốc độ thực với tốc độ đặt, chỉnh dòng.
- **Vòng vị trí:** so vị trí thực với vị trí đặt, chỉnh lệnh tốc độ.

![Ba vòng điều khiển lồng nhau trong driver servo](../images/t2-ba-vong.svg)

Motion Handbook nêu: servo quán tính thấp chạy tới 6000 vòng/phút, loại quán tính vừa và cao tới 3000 vòng/phút.

### Tỉ số quán tính
Quán tính tải (quy đổi về trục động cơ) chia cho quán tính rotor gọi là **tỉ số quán tính**. Muốn đáp ứng nhanh, ít vọt lố:
- servo: tỉ số càng thấp càng tốt, lý tưởng **dưới 10:1**; làm được tới 200:1 nhưng đáp ứng kém hơn;
- step: giữ trong khoảng 10 lần, 1:1 là tối ưu.

Hộp số, puly làm thay đổi nhiều quán tính quy đổi về động cơ (chương 3).

### So sánh
| | Động cơ bước | Servo |
|---|---|---|
| Phản hồi | Thường không (vòng hở) | Luôn có encoder (vòng kín) |
| Quá tải | Mất bước, không biết | Driver phát hiện sai lệch, báo lỗi |
| Tốc độ | Hợp dưới khoảng 1000 v/ph | Tới 3000–6000 v/ph |
| Giá | Rẻ | Đắt hơn (encoder, driver) |
| Đứng yên | Không rung | Có thể dao động nhỏ quanh vị trí, tùy chỉnh gain |

## Ví dụ trên máy thực tế
| Ứng dụng | Chọn | Lý do |
|---|---|---|
| Cấp nhãn, tải nhẹ ổn định, tốc độ thấp | Step | Rẻ, đủ chính xác |
| Trục Z gắp đặt tốc độ cao, chu kỳ ngắn | Servo | Tốc độ, gia tốc cao; biết khi có va chạm |
| Bàn xoay chia độ tải nặng | Servo | Tỉ số quán tính lớn cần vòng kín |
| Chỉnh độ rộng thanh dẫn hướng, ít khi chạy | Step + cảm biến kiểm vị trí | Rẻ; kiểm tra vị trí theo chu kỳ để phát hiện mất bước |

Motion Handbook gợi ý: hệ step vòng hở nên **kiểm tra vị trí định kỳ** bằng cảm biến (thường mỗi chu kỳ máy) và về gốc lại nếu thấy sai. Có thể dùng step có encoder để chạy vòng kín.

## Lưu ý theo hãng
- Driver step cài vi bước, dòng bằng công tắc xoay hoặc phần mềm cấu hình; dòng giới hạn trên driver phải đặt khớp dòng định mức của động cơ (Motion Handbook).
- Tốc độ, quán tính rotor, mô-men của servo tra theo catalog từng hãng.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
