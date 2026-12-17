---
title: "Giới hạn hành trình và sai lệch bám"
sources: [ad-motion-handbook, omron-w507-nj-nx-motion, inovance-h5u-app-guidance]
terms: [overtravel, software-limit, limit-switch, following-error, homing]
verified: false
---

## Mục tiêu bài học
- Phân biệt giới hạn cứng và giới hạn mềm.
- Biết khi nào giới hạn mềm có tác dụng.
- Hiểu sai lệch bám và vì sao cần giám sát.

## Lý thuyết

### Giới hạn cứng (overtravel)
Motion Handbook mô tả:
- Hầu hết driver servo và bộ điều khiển chuyển động nhận **hai cảm biến giới hạn** ở hai đầu hành trình.
- Khi chạm giới hạn một chiều, driver **chặn chuyển động theo chiều đó**, chỉ cho chạy chiều ngược lại để thoát ra.
- Ở phần lớn driver servo, logic này làm bằng **phần cứng**: chặn gần như tức thì, không phụ thuộc lỗi phần mềm hay sơ suất lập trình.
- Nó **không đạt mức bảo vệ của hệ thống an toàn cho người**, nhưng rất hiệu quả để tránh hỏng cơ khí.

![Giới hạn mềm nằm trong giới hạn cứng, giới hạn cứng nằm trong chặn cơ khí](../images/t2-gioi-han.svg)

### Giới hạn mềm
Giới hạn mềm là hai giá trị vị trí đặt trong thông số trục. Omron W507 có 5 lựa chọn:

| Giá trị | Hành vi |
|---|---|
| 0 | Tắt |
| 1 | Dừng giảm tốc theo vị trí lệnh |
| 2 | Dừng ngay theo vị trí lệnh |
| 3 | Dừng giảm tốc theo vị trí thực |
| 4 | Dừng ngay theo vị trí thực |

Kèm hai thông số Positive Software Limit, Negative Software Limit (đơn vị lệnh).

**Điều kiện quan trọng (W507):** giới hạn mềm chỉ có tác dụng khi trục ở **chế độ tuyến tính** và **đã có gốc**. Trước khi về gốc, chỉ còn giới hạn cứng bảo vệ. Vì vậy JOG và về gốc nên chạy tốc độ thấp.

### Thứ tự đặt
Từ ngoài vào trong: **chặn cơ khí** → **giới hạn cứng** → **giới hạn mềm** → vùng làm việc. Giới hạn mềm tác động trước, giới hạn cứng là lớp dự phòng, chặn cơ khí là lớp cuối.

### Sai lệch bám
**Sai lệch bám** (following error) là chênh lệch giữa vị trí lệnh và vị trí thực. Khi trục bị kẹt, va chạm hoặc quá tải, sai lệch bám tăng vọt.
W507 có hai ngưỡng:
- **Following Error Warning Value:** vượt thì cảnh báo;
- **Following Error Over Value:** vượt thì báo lỗi.

Đặt 0 là tắt kiểm tra. Đây là cách servo **phát hiện va chạm, kẹt cơ khí**, điều mà hệ step vòng hở không làm được.

## Ví dụ trên máy thực tế
**Trục X hành trình cơ khí 0–520 mm:**
- Chặn cơ khí ở −5 và 525 mm.
- Cảm biến giới hạn cứng ở −2 và 522 mm, nối vào đầu vào giới hạn của driver.
- Gốc ở 0 (cảm biến gốc riêng, hoặc dùng cảm biến giới hạn âm làm cảm biến gốc).
- Giới hạn mềm −1 và 510 mm, chế độ dừng giảm tốc.
- Ngưỡng sai lệch bám: đặt theo thử nghiệm, đủ lớn để không báo nhầm khi tăng tốc mạnh, đủ nhỏ để phát hiện kẹt.

Các con số trên là minh họa; vị trí thực lấy theo bản vẽ cơ khí và quãng dừng của trục ở tốc độ tối đa.

## Lưu ý theo hãng
- **Omron NJ/NX:** Limit Settings (W507 5-2-6); đầu vào giới hạn có thể lấy từ đầu vào của driver (drive prohibit).
- Dừng khẩn cấp, cửa an toàn của trục phải theo yêu cầu an toàn của máy (khóa C1, N5), không dựa vào giới hạn mềm.
- **Inovance H5U:** giới hạn mềm trong cấu hình trục: `bSoftLimitEnable`, `fPLimit`, `fNLimit` (chế độ thẳng); đổi bằng MC_SetAxisConfigPara (ParameterIndex 200) khi trục Disabled hoặc Standstill (H5U Application Guidance).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
