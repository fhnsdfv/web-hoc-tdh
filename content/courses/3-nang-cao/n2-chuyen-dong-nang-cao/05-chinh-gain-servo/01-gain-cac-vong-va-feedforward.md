---
title: "Gain các vòng điều khiển servo và feed-forward"
sources: [ad-sureservo2-tuning, omron-i586-1s-servo, wiki-feed-forward, ad-motion-handbook]
terms: [position-loop, velocity-loop, proportional-gain, servo-bandwidth, feedforward, following-error]
verified: false
---

## Mục tiêu bài học
- Hiểu gain mỗi vòng ảnh hưởng thế nào đến đáp ứng của servo.
- Biết quan hệ băng thông giữa vòng vị trí và vòng tốc độ.
- Hiểu feed-forward giảm sai lệch bám như thế nào.

## Lý thuyết

### Nhắc lại ba vòng
Khóa T2: driver servo có ba vòng lồng nhau. **Vòng vị trí** ra lệnh tốc độ, **vòng tốc độ** ra lệnh dòng (mô-men), **vòng dòng** điều khiển motor. Mỗi vòng có **gain** riêng; chỉnh gain là chọn vòng phản ứng mạnh và nhanh tới đâu.

### Gain vòng vị trí
Theo SureServo2 (AutomationDirect), gain vòng vị trí **KPP**:
- KPP lớn → vòng vị trí đáp ứng nhanh hơn, **sai lệch bám** (following error) nhỏ hơn, **thời gian ổn định** ngắn hơn.
- KPP quá lớn → máy rung hoặc **vọt lố** khi định vị.
- Băng thông vòng vị trí:
```
f_P (Hz) = KPP / 2π
```

### Gain vòng tốc độ
- **KVP** (tỉ lệ): lớn → vòng tốc độ đáp ứng nhanh, sai lệch nhỏ; quá lớn → **cộng hưởng cơ khí**.
- Băng thông vòng tốc độ khi tỉ số quán tính khai báo đúng:
```
f_V (Hz) = KVP / 2π
```
- **Vòng tốc độ phải nhanh hơn vòng vị trí 4–6 lần** (f_V ≈ 4–6 × f_P); nếu không máy có thể rung hoặc vọt lố khi định vị.
- **KVI** (tích phân): lớn → triệt sai lệch tốt hơn; quá lớn → rung. SureServo2 gợi ý KVI ≤ 1,5 × f_V.

![Ba vòng lồng nhau, gain mỗi vòng và feed-forward](../images/n2-gain-vong.svg)

### Tỉ số quán tính và gain
- SureServo2: tỉ số quán tính (tải / motor) **cao làm giảm** đáp ứng của vòng tốc độ; phải tăng KVP để giữ đáp ứng, mà tăng KVP lại dễ gây cộng hưởng → cần bộ lọc thông thấp chống cộng hưởng.
- Vì vậy công thức f_V ở trên chỉ đúng khi **khai báo đúng** tỉ số quán tính (ước lượng tự động hoặc nhập tay).
- AutomationDirect (Motion Handbook): để đáp ứng tốt nên giữ tỉ số quán tính tải/motor **dưới 10 : 1**; tới 200 : 1 vẫn làm được nhưng đáp ứng kém hơn.

### Feed-forward
Wikipedia: feed-forward là đường điều khiển **không dựa trên sai lệch**, mà dựa trên hiểu biết (mô hình) về hệ; khác với phản hồi chỉ phản ứng **sau khi** đã có sai lệch.

Trong servo: lệnh vị trí đã biết trước, nên tốc độ và mô-men cần thiết cũng tính trước được. Cộng thẳng các giá trị này vào vòng trong thì vòng phản hồi chỉ phải sửa phần còn lại:
- SureServo2: **gain feed-forward vị trí** giảm sai lệch vị trí, rút ngắn thời gian ổn định; đặt quá cao → vọt lố.
- Omron 1S: feed-forward tốc độ và mô-men để **tăng khả năng bám** lệnh. Ở chế độ điều khiển hai bậc tự do (TDF), driver tự tính lượng feed-forward tối ưu, nên **không** cộng thêm Velocity offset (60B1 hex) và Torque offset (60B2 hex).
- Omron TDF: **Command Following Gain** cao → lệnh nội bộ bám đích nhanh hơn; lệnh nội bộ càng mượt thì càng trễ.

### Bộ lọc
- **Lọc thông thấp chống cộng hưởng** (SureServo2: NLP): giá trị cao lọc nhiễu tần cao tốt hơn; đặt quá cao thì vòng tốc độ mất ổn định, vọt lố khi định vị.
- **Notch filter:** chặn một dải hẹp quanh tần số cộng hưởng (bài sau).

## Ví dụ trên máy thực tế
**Trục vít me định vị chậm ổn định, rung nhẹ ở cuối hành trình:**
- KPP hiện tại 100 rad/s → f_P ≈ 16 Hz. KVP đang cho f_V ≈ 40 Hz, chỉ 2,5 lần f_P → không đủ 4–6 lần, dễ vọt lố.
- Cách 1: tăng KVP để f_V ≈ 70–90 Hz (nếu cơ khí không cộng hưởng).
- Cách 2: giảm KPP về ~ 70 rad/s (f_P ≈ 11 Hz) để đủ tỉ lệ, chịu sai lệch bám lớn hơn.
- Sai lệch bám khi chạy đều vẫn lớn → thêm feed-forward vị trí từng nấc nhỏ, theo dõi vọt lố bằng data trace.

## Lưu ý theo hãng
- Tên KPP, KVP, KVI, NLP, PFG và các công thức, khuyến nghị (4–6 lần, KVI ≤ 1,5 f_V) là của SureServo2. Đơn vị gain mỗi hãng khác nhau; đọc manual trước khi dùng công thức.
- Omron 1S đặt gain qua object (ví dụ 3213 hex: 1st Position Control Gain, 3223 hex: 1st Velocity Control Gain) và thường chỉnh qua Sysmac Studio (I586, I589).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
