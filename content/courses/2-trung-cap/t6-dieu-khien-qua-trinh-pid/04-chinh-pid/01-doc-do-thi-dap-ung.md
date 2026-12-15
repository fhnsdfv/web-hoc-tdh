---
title: "Đọc đồ thị đáp ứng"
sources: [kuphaldt-lia-pid, wiki-pid-controller]
terms: [overshoot, offset-error, setpoint, process-variable, process-load]
verified: false
---

## Mục tiêu bài học
- Nhận ra đáp ứng chậm, vọt lố, dao động, sai lệch tĩnh trên đồ thị xu hướng.
- Hiểu tiêu chí "điều khiển tốt" và các đánh đổi.
- Biết thử đáp ứng bằng đổi SP và nhiễu tải.

## Lý thuyết

### Điều khiển "tốt" là gì
Kuphaldt định nghĩa điều khiển bền vững là:
- PV **ổn định** dù tải thay đổi;
- đáp ứng **nhanh** khi đổi SP;
- **ít dao động** sau khi đổi SP hay tải;
- **ít sai lệch** giữa SP và PV theo thời gian.

Các mục tiêu này **mâu thuẫn nhau**: muốn ít vọt lố, ít dao động thì đáp ứng phải chậm hơn; muốn nhanh thì chấp nhận vọt lố.

### Các dạng đáp ứng
Bảng dưới là gợi ý thường gặp để bắt đầu chẩn đoán:

| Dạng | Trên đồ thị | Thường do |
|---|---|---|
| **Chậm** | PV tiến về SP rất lâu | Điều khiển quá yếu |
| **Vọt lố** | PV vượt SP rồi quay lại | Điều khiển mạnh, tích phân lớn |
| **Dao động tắt dần** | PV dao động quanh SP, biên độ giảm | Hơi mạnh |
| **Dao động duy trì** | Biên độ không giảm | Quá mạnh, sắp mất ổn định |
| **Sai lệch tĩnh** | PV ổn định nhưng lệch SP | Chỉ có P, thiếu I |

Kuphaldt: vòng **không bao giờ** được "lắc lư" (porpoise) khi đáp ứng đổi SP hay tải; một chút dao động quanh SP có thể chấp nhận khi ưu tiên đáp ứng nhanh.

![Các dạng đáp ứng: chậm, vọt lố, dao động, sai lệch tĩnh](../images/t6-dap-ung.svg)

### Thử đáp ứng
- **Đổi SP** một bậc nhỏ (ví dụ 2–5 %) ở chế độ tự động, xem PV.
- **Gây nhiễu tải** (nếu an toàn): mở thêm van xả, đổi tốc độ máy.
- Ghi xu hướng **PV, SP và đầu ra** cùng lúc: đầu ra dao động mạnh, chạm giới hạn liên tục là dấu hiệu chỉnh quá mạnh hoặc D phản ứng với nhiễu.

### Ảnh hưởng tới phần còn lại
Kuphaldt nêu ví dụ: chỉnh một vòng mức ở thiết bị phía trước quá mạnh thì giữ mức của nó rất đều, nhưng làm dao động mức của các thiết bị phía sau. Chỉnh PID phải nghĩ tới cả hệ, không chỉ một vòng.

## Ví dụ trên máy thực tế
**Đồ thị bể gia nhiệt sau khi đổi SP 55 → 60 °C:**
- PV lên 63 °C rồi dao động 3 chu kỳ mới ổn định ở 60 °C → vọt lố, dao động tắt dần chậm: giảm I (tăng τi) hoặc giảm Kp.
- Đầu ra van nhảy liên tục 0–100 % → kiểm D và nhiễu cảm biến.

## Lưu ý theo hãng
- Dùng chức năng xu hướng (trend) của HMI, SCADA hoặc phần mềm PLC để ghi PV, SP, MV khi chỉnh.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
