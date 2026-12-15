---
title: "Encoder và phản hồi vị trí"
sources: [ad-motion-handbook, wiki-incremental-encoder, wiki-rotary-encoder, posital-incremental-interface, omron-w507-nj-nx-motion]
terms: [encoder, incremental-encoder, absolute-encoder, z-phase, pulses-per-revolution, homing]
verified: false
---

## Mục tiêu bài học
- Phân biệt encoder tương đối và tuyệt đối, và ảnh hưởng tới việc về gốc.
- Đọc được tín hiệu A, B, Z và tính độ phân giải đo.
- Biết độ phân giải encoder của servo hiện đại.

## Lý thuyết

### Encoder tương đối
- Phát hai tín hiệu **A và B** lệch nhau **90°**; dấu của độ lệch pha cho biết **chiều quay**.
- Có thể có thêm tín hiệu **Z** (index): một xung mỗi vòng, ở một vị trí cố định, rất lặp lại.
- Độ phân giải ghi bằng **số xung mỗi vòng** (PPR). Mỗi cạnh lên, xuống của A và B đều là một bước vị trí; một chu kỳ A có bốn cạnh, nên **độ phân giải đo bằng 1/4 khoảng ứng với một xung** (đếm x4).
- Chỉ cho biết vị trí **khi trục đang quay**. Mất điện là mất vị trí → thường phải **về gốc khi bật nguồn**.
- Tín hiệu vi sai (A, /A, B, /B, Z, /Z) truyền trên dây xoắn đôi giúp chống nhiễu tốt hơn; kiểu ngõ ra thường gặp là push-pull (HTL) và RS422 (TTL) (khóa C2).

![Tín hiệu A, B lệch 90°, xung Z mỗi vòng, đếm 4 cạnh](../images/t2-encoder.svg)

### Encoder tuyệt đối
- Cho biết vị trí **mọi lúc, kể cả khi vừa bật nguồn**.
- Thường chỉ cần về gốc **một lần** khi lắp máy, và khi thay encoder hoặc pin (Motion Handbook).
- Truyền vị trí bằng mã Gray hoặc qua giao thức truyền thông.

Omron W507 ghi rõ với servo 1S có encoder tuyệt đối: khi bật servo bằng MC_Power, vị trí được xác định bằng cách đọc vị trí thực từ encoder; phải về gốc lại khi dùng lần đầu, sau khi thay động cơ, khi hết pin encoder, hoặc khi mất dữ liệu vị trí tuyệt đối.

### Độ phân giải của servo hiện đại
Ví dụ trong W507: servo Omron 1S có encoder tuyệt đối **23 bit** = 2²³ = **8 388 608 xung/vòng**. Với vít me bước 10 mm, một xung ứng với 10 / 8 388 608 ≈ 0,0012 µm, nhỏ hơn rất nhiều so với độ chính xác cơ khí. Vì vậy độ chính xác vị trí của máy còn phụ thuộc phần cơ khí truyền động giữa động cơ và tải; đây là lý do có cách đặt encoder trên tải (bên dưới).

### Encoder trên động cơ hay trên tải
Encoder thường gắn trên trục động cơ. Motion Handbook gọi cách đặt encoder ở chỗ khác trên máy (thường là trên tải) là **vòng kín toàn phần** (full-closed loop): đo trực tiếp vị trí tải, bù được sai số truyền động.

## Ví dụ trên máy thực tế
**Máy dùng servo encoder tương đối:**
- Mỗi lần bật nguồn phải chạy về gốc trước khi cho chạy tự động (trạng thái "cần khởi tạo", khóa T1).

**Đổi sang servo encoder tuyệt đối:**
- Về gốc một lần khi lắp đặt; các lần bật nguồn sau máy biết ngay vị trí.
- Phải theo dõi pin encoder (nếu có): hết pin là mất vị trí, phải về gốc lại.

## Lưu ý theo hãng
- **Omron 1S:** encoder tuyệt đối 23 bit; với một số CPU NJ/NX phải lắp pin CPU, với servo G5 encoder tuyệt đối phải lắp pin dự phòng encoder (W507).
- Kiểu ngõ ra (HTL, TTL), số xung mỗi vòng của encoder rời tra trong datasheet (ví dụ tài liệu giao diện của POSITAL).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
