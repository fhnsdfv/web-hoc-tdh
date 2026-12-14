---
title: "Đấu cảm biến NPN, PNP vào PLC"
sources: [kuphaldt-lia, inovance-h5u-guide, keyence-sensor-basics]
terms: [npn-output, pnp-output, sinking, sourcing, proximity-sensor, plc, sensor]
verified: false
---

## Mục tiêu bài học
- Hiểu sourcing (cấp dòng) và sinking (nhận dòng) theo chiều dòng điện quy ước.
- Phân biệt cảm biến NPN và PNP, đấu đúng vào đầu vào PLC.
- Biết cách chọn kiểu đầu vào trên PLC Inovance H5U và không bị nhầm vì tên gọi.

## Lý thuyết

### Sourcing và sinking
Sách của Kuphaldt định nghĩa theo **chiều dòng điện quy ước** (từ + sang −):
- thiết bị **đẩy dòng ra** khỏi chân tín hiệu của nó là **sourcing** (cấp dòng);
- thiết bị **nhận dòng vào** chân tín hiệu của nó là **sinking** (nhận dòng).

Trong mỗi mạch giữa cảm biến và đầu vào PLC, **một bên phải cấp dòng, bên kia phải nhận dòng**. Hai bên cùng cấp hoặc cùng nhận thì không có dòng chạy, PLC không bao giờ thấy tín hiệu.

### NPN và PNP
Đầu ra của cảm biến 3 dây là một transistor:
- **NPN:** transistor nối chân tín hiệu (dây đen) xuống **0 V** khi tác động → cảm biến **nhận dòng** (sinking);
- **PNP:** transistor nối chân tín hiệu lên **+V** khi tác động → cảm biến **cấp dòng** (sourcing).

Quy ước màu dây theo Kuphaldt: nâu +V, xanh dương 0 V, đen tín hiệu, dùng chung cho cả NPN và PNP. Vì vậy **không nhìn màu dây mà biết được NPN hay PNP**; phải đọc nhãn hoặc datasheet.

![Cảm biến NPN và PNP đấu vào đầu vào PLC: chiều dòng điện và cách nối chân chung](../images/c2-npn-pnp.svg)

### Đầu vào PLC phải "ngược" với cảm biến
| Cảm biến | Cảm biến làm gì | Đầu vào PLC phải | Chân chung của đầu vào PLC nối |
|---|---|---|---|
| NPN | Nhận dòng (kéo xuống 0 V) | Cấp dòng | **+24 V** |
| PNP | Cấp dòng (đẩy lên +24 V) | Nhận dòng | **0 V** |

### Cẩn thận với tên gọi
Các hãng đặt tên chế độ đầu vào **không giống nhau**:
- Kuphaldt gọi theo **đầu vào PLC**: "thẻ đầu vào sinking" có chân tín hiệu dương, chân chung âm, tức đầu vào nhận dòng, dùng với cảm biến PNP.
- Manual PLC Inovance H5U đặt tên theo kiểu ngược lại. Chân chung SS0/SS1:
  - nối với **24 V** gọi là đầu vào **sink**: chân chung ở +24 V nên dùng với cảm biến NPN;
  - nối với **0 V** gọi là đầu vào **source**: dùng với cảm biến PNP.

Cùng chữ "sink" nhưng hai tài liệu nói về hai phía khác nhau. Cách an toàn nhất: **đọc sơ đồ đấu dây trong manual**, xem chân chung nối vào đâu, đừng chỉ dựa vào chữ "sink/source".

### Mức tín hiệu đầu vào
Manual H5U ghi đầu vào nhận cả hai cực tính điện áp:
- trị tuyệt đối dưới **5 V** là OFF;
- trên **15 V** là ON;
- từ 5 đến 15 V là không xác định.

Dòng đầu vào khi ON tối thiểu từ 3,5 mA đến 7,5 mA tùy nhóm đầu vào. Cảm biến phải đủ khả năng cấp hoặc nhận dòng này.

## Ví dụ trên máy thực tế
**Máy dùng PLC Inovance H5U, có cả cảm biến NPN và PNP:**
- H5U có hai chân chung: SS0 cho X0–X3, SS1 cho X4–X17.
- Gom cảm biến NPN vào một nhóm (nối chân chung của nhóm đó vào +24 V), cảm biến PNP vào nhóm kia (nối chân chung vào 0 V).
- Không trộn NPN và PNP trong cùng một nhóm có chung chân SS.

**Dò lỗi "cảm biến sáng đèn nhưng PLC không nhận":**
1. Kiểm tra cảm biến là NPN hay PNP (nhãn, datasheet).
2. Kiểm tra chân chung của nhóm đầu vào đang nối +24 V hay 0 V.
3. Đo điện áp giữa chân đầu vào và chân chung khi cảm biến tác động: phải trên 15 V với H5U.

## Lưu ý theo hãng
- **Inovance H5U:** đầu vào chọn sink hoặc source bằng cách nối SS0/SS1; đầu ra transistor là loại **NPN**. X0–X3 là đầu vào tốc độ cao, đếm được tới 200 kHz (dùng cho encoder, chương 2).
- **Keyence:** cảm biến tiệm cận 2 dây dùng được cho cả mạch NPN lẫn PNP.
- **Omron, Mitsubishi, Siemens…:** cách đặt tên chế độ đầu vào cũng khác nhau giữa các hãng. Luôn đối chiếu sơ đồ đấu dây của đúng model PLC.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
