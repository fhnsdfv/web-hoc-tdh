---
title: "Camera line-scan và đồng bộ với encoder"
sources: [wiki-line-scan-camera, basler-acquisition-line-rate, basler-frequency-converter, basler-triggered-acquisition, emva-1288]
terms: [line-scan-camera, line-rate, camera-trigger, incremental-encoder, image-resolution]
verified: false
---

## Mục tiêu bài học
- Hiểu nguyên lý camera line-scan: một dòng pixel, ảnh tạo nên từ chuyển động.
- Tính tần số dòng cần cho tốc độ vật và độ phân giải mong muốn.
- Biết đồng bộ chụp với encoder.

## Lý thuyết

### Nguyên lý
Camera line-scan ghép ảnh hai chiều từ **một dòng** (hoặc dải) cảm biến: một chiều do cảm biến, chiều kia do **chuyển động** của vật hoặc camera (Wikipedia). Ví dụ ảnh tàu điện chụp bằng line-scan: nền đứng yên thành một vệt dọc, vì nó không di chuyển qua dòng cảm biến.

Wikipedia ghi line-scan vẫn dùng cho hệ chuyên dụng cần **độ phân giải hoặc độ nhạy rất cao**; một ứng dụng phổ biến là kiểm **bề mặt in** như nhãn sản phẩm trong sản xuất.

![Camera line-scan: một dòng pixel, ảnh ghép từ các dòng khi vật chạy qua](../images/n4-line-scan.svg)

### Tần số dòng
- **Ngang:** độ phân giải = bề rộng trường nhìn / số pixel của dòng.
- **Dọc (theo chuyển động):** mỗi dòng ứng với quãng vật đi được giữa hai lần chụp.

Muốn pixel "vuông" (cùng mm/pixel hai chiều):
```
Tần số dòng (dòng/s) = Tốc độ vật (mm/s) / Kích thước pixel trên vật (mm)
```
Ví dụ: băng tải 1 m/s, 0,1 mm/pixel → 1000 / 0,1 = 10 000 dòng/s = 10 kHz.

Basler: chức năng **Acquisition Line Rate** đặt **giới hạn trên** cho tần số dòng (ví dụ 80 kHz); khi chạy tự do mà các yếu tố khác cho phép cao hơn thì camera giữ đúng giá trị đặt; tần số thực đọc ở **Resulting Acquisition Line Rate**.

### Đồng bộ với encoder
Nếu tốc độ băng tải thay đổi mà camera chạy tần số cố định, ảnh bị **co, giãn** theo chiều chuyển động. Cách chuẩn: **kích từng dòng theo encoder** của băng tải.
- Basler **Frequency Converter**: nhận tín hiệu (thường nhất là từ bộ điều khiển encoder của camera), qua ba khối **chia trước → nhân → chia sau** để ra tần số kích phù hợp.
- Khối nhân yêu cầu tần số vào **không dưới 10 Hz**.
- Basler khuyên dùng hệ số chia trước nhỏ; chia trước giúp giảm rung pha tuần hoàn (jitter) của tín hiệu vào.

### Lưu ý khác
- Kích quá tần số dòng tối đa thì tín hiệu kích bị bỏ qua (Basler, khóa C5).
- So sánh độ nhạy, nhiễu giữa các camera dùng thông số đo theo EMVA 1288.

## Ví dụ trên máy thực tế
**Kiểm màng in khổ rộng 600 mm chạy 0,5 m/s, cần 0,15 mm/pixel:**
- Số pixel ngang ≥ 600 / 0,15 = 4000 → camera line-scan 4k.
- Tần số dòng = 500 / 0,15 ≈ 3333 dòng/s.
- Encoder trên trục cuộn: tính số xung encoder ứng với 0,15 mm màng chạy qua, rồi đặt Frequency Converter (chia, nhân) để mỗi 0,15 mm kích đúng một dòng; tốc độ màng thay đổi thì ảnh vẫn đúng tỉ lệ.

## Lưu ý theo hãng
- Tên chức năng (Acquisition Line Rate, Frequency Converter, encoder control) theo Basler; hãng khác có chức năng tương tự với tên khác, tra manual camera.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
