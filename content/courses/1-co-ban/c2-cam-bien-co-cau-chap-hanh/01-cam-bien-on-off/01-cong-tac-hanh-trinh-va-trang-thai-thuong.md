---
title: "Công tắc hành trình và trạng thái \"thường\""
sources: [kuphaldt-lia, kuphaldt-liec]
terms: [limit-switch, normally-open-contact, normally-closed-contact, sensor, home-position]
verified: false
---

## Mục tiêu bài học
- Hiểu đúng trạng thái "thường" của công tắc và cảm biến, kể cả công tắc quá trình (áp suất, lưu lượng…).
- Biết cấu tạo, kiểu tiếp điểm và ứng dụng của công tắc hành trình.

## Lý thuyết

### Trạng thái "thường" là gì
Sách *Lessons in Industrial Automation* định nghĩa: trạng thái **thường** của một công tắc là trạng thái của tiếp điểm khi công tắc **không bị kích thích**, tức đang nghỉ. Một cách dễ nhớ: đó là trạng thái của công tắc mới lấy ra khỏi hộp.
- Nút nhấn: trạng thái thường là khi **không nhấn**.
- Trên sơ đồ, công tắc luôn được vẽ ở trạng thái thường.
- Tiếp điểm thường mở còn gọi là tiếp điểm **form-A**, thường đóng là **form-B**.

**Chỗ dễ nhầm:** với công tắc quá trình, trạng thái "thường" **không phải** là trạng thái quá trình hay gặp. Kuphaldt lấy ví dụ công tắc lưu lượng gắn trên đường ống:
- trạng thái thường của nó là khi **không có dòng chảy** (không bị kích thích);
- dù ngoài thực tế đường ống gần như lúc nào cũng có dòng chảy.

Vì vậy, một công tắc lưu lượng "thường đóng" sẽ **mở ra** trong lúc máy chạy bình thường (có dòng chảy). Đọc bản vẽ phải nghĩ theo định nghĩa, không theo thói quen của quá trình.

### Công tắc hành trình
Công tắc hành trình phát hiện chuyển động của một vật bằng cách **chạm trực tiếp** vào vật đó. Theo Kuphaldt:
- thường dùng cần gạt có bánh xe lăn để tiếp xúc với phần chuyển động;
- trạng thái thường là khi **không có gì chạm** vào cần gạt;
- hay có một chân chung (C) cho cả tiếp điểm thường mở và thường đóng. Cách bố trí này gọi là tiếp điểm **form-C** (gồm cả form-A và form-B).

![Công tắc hành trình form-C: chân chung C, tiếp điểm NO và NC, ở trạng thái thường và khi bị tác động](../images/c2-cong-tac-hanh-trinh.svg)

Ứng dụng tiêu biểu:
- **Điểm gốc (home):** trong máy CNC, robot, các trục chạy về vị trí gốc khi khởi động, để bộ điều khiển biết đâu là vị trí 0. Công tắc hành trình là một cách xác định điểm gốc.
- **Giới hạn hành trình:** chặn trục chạy quá đầu.
- **Phát hiện vị trí:** cửa đóng, tấm chắn đã hạ.

### Tiếp điểm khô và tiếp điểm điện tử
Công tắc hành trình là **tiếp điểm khô** (tiếp điểm cơ khí), không cần nguồn nuôi riêng. Đổi lại:
- tiếp điểm bị mòn theo số lần tác động;
- phải có lực chạm vào vật.

Cảm biến tiệm cận (bài 2) phát hiện vật không cần chạm, nên không bị mòn cơ khí. Nhưng nó cần nguồn nuôi và đầu ra thường là transistor (bài 4).

## Ví dụ trên máy thực tế
**Chọn tiếp điểm cho công tắc giới hạn hành trình của bàn trượt:**
- Dùng tiếp điểm **thường đóng** nối vào mạch cho phép chạy (hoặc đầu vào PLC).
- Bàn trượt chạm công tắc ở cuối hành trình → tiếp điểm mở → động cơ dừng.
- Nếu đứt dây, mạch cũng bị hở → máy hiểu là đã chạm giới hạn và dừng, an toàn hơn so với dùng tiếp điểm thường mở.

**Đọc bản vẽ:** công tắc áp suất khí ghi "NO, tác động ở 4 bar". Khi chưa có khí (0 bar), tiếp điểm mở. Khi áp suất vượt 4 bar, tiếp điểm đóng. Lúc máy chạy bình thường với 6 bar, tiếp điểm này **đang đóng**, dù trên bản vẽ nó được vẽ mở.

## Lưu ý theo hãng
- Số tiếp điểm, dòng và điện áp định mức của tiếp điểm, hành trình tác động của công tắc hành trình tra datasheet của hãng.
- Ở PLC, tiếp điểm thường đóng của công tắc vẫn đọc vào một đầu vào số; lệnh tiếp điểm trong chương trình xem khóa C3.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
