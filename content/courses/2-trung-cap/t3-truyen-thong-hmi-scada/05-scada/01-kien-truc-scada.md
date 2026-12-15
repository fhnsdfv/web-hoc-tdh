---
title: "Kiến trúc hệ SCADA"
sources: [wiki-scada, kuphaldt-lia-hmi, isa-high-performance-hmi]
terms: [scada, rtu-device, hmi-tag, historian, hmi]
verified: false
---

## Mục tiêu bài học
- Hiểu SCADA là gì và khác HMI của một máy ở đâu.
- Mô tả các mức của một hệ điều khiển có SCADA.
- Biết các thành phần chính: máy giám sát, RTU, PLC, tag, lưu trữ lịch sử.

## Lý thuyết

### SCADA là gì
SCADA (Supervisory Control and Data Acquisition) là kiến trúc hệ thống gồm máy tính, mạng truyền dữ liệu và giao diện đồ họa để **giám sát cấp cao** máy móc, quá trình. Điểm cốt lõi là khả năng **giám sát nhiều thiết bị khác nhau**, kể cả của nhiều hãng.

### Các mức
Wikipedia mô tả:

| Mức | Thành phần |
|---|---|
| 0 | Thiết bị trường: cảm biến lưu lượng, nhiệt độ; van điều khiển |
| 1 | Mô-đun I/O công nghiệp và bộ xử lý phân tán (PLC, RTU) |
| 2 | Máy tính giám sát: gom thông tin, màn hình điều khiển cho người vận hành |
| 3 | Điều khiển sản xuất: không điều khiển trực tiếp quá trình, theo dõi sản lượng, mục tiêu |

![Các mức của hệ SCADA](../images/t3-scada.svg)

### Thành phần
- **Máy tính giám sát:** lõi của SCADA, thu dữ liệu, gửi lệnh tới thiết bị điều khiển.
- **RTU** (remote terminal unit): nối cảm biến, cơ cấu chấp hành, có khả năng điều khiển nhúng, thường lập trình theo IEC 61131-3.
- **PLC:** làm nhiệm vụ điều khiển tại chỗ, như ở các khóa trước.
- **Cơ sở dữ liệu tag:** mỗi tag (điểm) ứng với một thiết bị đo hoặc cơ cấu cụ thể; dữ liệu tích lũy theo tag. Giống HMI dựa trên tag (Kuphaldt).
- **Lưu trữ lịch sử** (historian): lưu giá trị theo thời gian để vẽ xu hướng, báo cáo.

### SCADA và HMI của máy
| | HMI của máy | SCADA |
|---|---|---|
| Phạm vi | Một máy | Cả dây chuyền, nhà máy, nhiều địa điểm |
| Thiết bị | Một hoặc vài PLC | Nhiều PLC, RTU, nhiều hãng |
| Dữ liệu | Hiện tại, ít lịch sử | Lịch sử lâu dài, báo cáo |
| Vai trò | Vận hành tại chỗ | Giám sát, điều phối |

Nguyên tắc thiết kế màn hình (phân cấp, màu, giá trị trong ngữ cảnh) áp dụng cho cả hai; bài viết của ISA chủ yếu xuất phát từ phòng điều khiển quá trình.

## Ví dụ trên máy thực tế
**Xưởng 5 máy đóng gói:**
- Mỗi máy: PLC + HMI tại chỗ (mức 1 và vận hành).
- Một máy tính SCADA nối 5 PLC qua Ethernet: màn hình tổng quan 5 máy, trạng thái, alarm, sản lượng từng ca.
- Historian lưu sản lượng, thời gian dừng, alarm để báo cáo hiệu suất.
- Phần mềm quản lý sản xuất (mức 3) lấy số liệu từ SCADA (học ở N5: MES, OPC UA).

## Lưu ý theo hãng
- Mỗi hãng có phần mềm SCADA riêng; trình điều khiển (driver) giao tiếp với PLC các hãng là điểm cần kiểm trước khi chọn.
- An ninh mạng cho SCADA học ở N5.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
