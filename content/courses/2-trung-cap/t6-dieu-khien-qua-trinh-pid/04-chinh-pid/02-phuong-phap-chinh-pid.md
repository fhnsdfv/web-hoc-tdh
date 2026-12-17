---
title: "Các phương pháp chỉnh PID"
sources: [kuphaldt-lia-pid, wiki-pid-controller, omron-w483-cp1e-instructions, inovance-h5u-app-guidance]
terms: [pid-tuning, ultimate-gain, autotuning, self-regulating-process, integrating-process, dead-time]
verified: false
---

## Mục tiêu bài học
- Biết phương pháp Ziegler–Nichols vòng kín và giới hạn của nó.
- Áp dụng được quy trình chỉnh theo kinh nghiệm.
- Biết vai trò của tự chỉnh định.

## Lý thuyết

### An toàn trước tiên
Kuphaldt yêu cầu: trước khi chỉnh, biết rõ **nguy cơ của quá trình** và **giới hạn được phép thay đổi**. Thử nghiệm làm PV dao động có thể nguy hiểm hoặc làm hỏng sản phẩm.

### Ziegler–Nichols vòng kín
Từ bài báo của Ziegler và Nichols năm 1942:
1. Để bộ điều khiển chỉ P (I, D tối thiểu), chế độ tự động.
2. Tăng Kp tới khi PV **dao động duy trì** (biên độ không đổi). Ghi **hệ số tới hạn Ku** và **chu kỳ dao động Pu** (phút).
3. Đặt thông số:

| Bộ điều khiển | Kp | τi | τd |
|---|---|---|---|
| P | 0,5·Ku | – | – |
| PI | 0,45·Ku | Pu / 1,2 | – |
| PID | 0,6·Ku | Pu / 2 | Pu / 8 |

Với P, Kp = 0,5·Ku cho dao động tắt dần, mỗi đỉnh khoảng **1/4** đỉnh trước.

Lưu ý khi thử: đỉnh dao động **không được chạm giới hạn** của cảm biến hay van, nếu không Ku, Pu đo sai.

**Hạn chế:** Kuphaldt cho rằng các phương pháp Ziegler–Nichols chủ yếu có giá trị lịch sử, có nhiều trở ngại thực tế; điều đáng ngại nhất là chúng khiến người chỉnh **không cần hiểu quá trình**. Kết quả còn phụ thuộc dạng phương trình PID (chương 3.3).

![Thử Ziegler–Nichols: tăng Kp tới dao động duy trì, đo Ku và Pu](../images/t6-ziegler-nichols.svg)

### Quy trình theo kinh nghiệm (Kuphaldt)
1. **Thử vòng hở** (chế độ tay): xác định loại quá trình (tự cân bằng, tích phân, tự tăng), hệ số tĩnh, nhiễu, thời gian chết, hằng số thời gian; kiểm luôn thiết bị trường có vấn đề không.
2. Xác định tác động **có hại** (ví dụ D trên quá trình nhiễu) để dùng ít hoặc bỏ.
3. Xác định tác động **chủ đạo**: quá trình dựa chủ yếu vào P hay vào I.
4. Bắt đầu với mọi tác động ở mức tối thiểu (P nhỏ, I nhỏ, không D).
5. Đặt tác động chủ đạo ở mức an toàn, thử đổi SP hoặc tải ở chế độ tự động.
6. Tăng dần tới khi bắt đầu vọt lố hoặc dao động quá mức.
7. Tăng các tác động còn lại vừa đủ để cân bằng giữa ổn định và nhanh.
8. Lặp các bước 5–7 khi cần.

### Tự chỉnh định
Nhiều PLC, bộ điều khiển có **tự chỉnh định**. Ví dụ PIDAT của Omron tự chỉnh bằng chu trình giới hạn. Kết quả là điểm khởi đầu tốt; vẫn phải kiểm đáp ứng thật và tinh chỉnh theo yêu cầu của quá trình.

## Ví dụ trên máy thực tế
**Chỉnh PI cho bể gia nhiệt:**
- Thử vòng hở: tự cân bằng, thời gian chết khoảng 20 s, tín hiệu ít nhiễu → dùng PI, không D.
- Chạy tự chỉnh định → được bộ số ban đầu.
- Đổi SP 55 → 60 °C: vọt lố 3 °C → tăng τi (giảm I) từng bước tới khi vọt lố chấp nhận được.
- Gây nhiễu tải (thêm nước lạnh): kiểm PV về SP trong thời gian yêu cầu.

## Lưu ý theo hãng
- Công thức Ziegler–Nichols cho Kp, τi, τd; nếu bộ điều khiển dùng dải tỉ lệ hoặc lặp lại mỗi phút thì phải đổi đơn vị (PB = 100/Kp; lặp/phút = 1/τi).
- **Inovance H5U, PID nhiệt độ (chế độ 3):** có **tự chỉnh** (bit 4 của thông số chế độ điều khiển, tự xóa khi xong), tạo ra dải tỉ lệ, thời gian tích phân, vi phân; chọn kiểu: thường (vọt lố vừa phải), chậm (vọt lố nhỏ nhưng tăng nhiệt chậm), nhanh (tăng nhiệt nhanh nhưng vọt lố lớn). Chế độ 0 có bit tự chỉnh nhưng tài liệu ghi hiện chưa hỗ trợ (H5U Application Guidance).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
