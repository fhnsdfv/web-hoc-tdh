---
title: "Các mạng Ethernet công nghiệp"
sources: [wiki-ethernet-ip, wiki-profinet, wiki-cc-link, wiki-ethercat, ad-motion-handbook]
terms: [industrial-ethernet, ethernet-ip, profinet, cc-link-ie, ethercat]
verified: false
---

## Mục tiêu bài học
- Biết bốn mạng Ethernet công nghiệp phổ biến và tổ chức quản lý từng mạng.
- Nắm đặc điểm chính của mỗi mạng.
- Hiểu vì sao không phải mạng Ethernet nào cũng hợp cho điều khiển chuyển động.

## Lý thuyết

### Vì sao có nhiều mạng
Các mạng dưới đây đều chạy trên **đường truyền Ethernet**, nhưng khác nhau ở giao thức phía trên và cách bảo đảm thời gian thực. Mỗi mạng có một hiệp hội quản lý, gắn với một số hãng lớn.

| Mạng | Tổ chức | Đặc điểm chính (theo Wikipedia) |
|---|---|---|
| **EtherNet/IP** | ODVA | Đưa giao thức CIP lên Ethernet chuẩn; dùng TCP/IP và UDP. Cổng TCP 44818 cho trao đổi theo yêu cầu (explicit: tham số, recipe), cổng UDP 2222 cho trao đổi I/O chu kỳ (implicit) |
| **PROFINET** | PROFIBUS & PROFINET International | Bộ điều khiển là IO-Controller, thiết bị trường là IO-Device. Chia lớp tuân thủ CC-A đến CC-D; lớp CC-C dùng IRT cho định vị đồng bộ; CC-D dùng TSN |
| **CC-Link IE** | CLPA (khởi đầu từ Mitsubishi Electric) | CC-Link ra đời 1996; năm 2007 CLPA đưa ra Ethernet gigabit mở cho tự động hóa với CC-Link IE |
| **EtherCAT** | EtherCAT Technology Group (Beckhoff phát triển) | Khung đi qua từng thiết bị, xử lý khi khung đi qua; chu kỳ ngắn, đồng bộ tốt (khóa T2) |

![Bốn mạng Ethernet công nghiệp phổ biến và hãng thường gặp](../images/t3-mang-ethernet.svg)

### Trao đổi chu kỳ và theo yêu cầu
Hầu hết mạng công nghiệp có hai kiểu trao đổi:
- **Chu kỳ (cyclic, implicit):** dữ liệu I/O cập nhật đều đặn, ví dụ trạng thái cảm biến, lệnh van.
- **Theo yêu cầu (acyclic, explicit):** đọc, ghi khi cần, ví dụ tải tham số, recipe, chẩn đoán.

EtherNet/IP nói rõ hai kiểu này qua hai cổng khác nhau (Wikipedia).

### Mạng cho chuyển động
Motion Handbook lưu ý: các mạng Ethernet công nghiệp thông dụng như EtherNet/IP, PROFINET (mức thường), Modbus TCP nhanh và chở nhiều dữ liệu, nhưng **không có đồng bộ giữa các trục** cho chuyển động phối hợp. Với nhiều trục phối hợp, cần mạng có đồng bộ như EtherCAT, hoặc PROFINET lớp CC-C (IRT).

## Ví dụ trên máy thực tế
**Một máy dùng hai mạng:**
- PLC Omron NJ điều khiển 6 servo và I/O từ xa qua **EtherCAT** (cổng EtherCAT).
- Cùng PLC nối HMI, máy tính SCADA qua **EtherNet/IP** hoặc Modbus TCP (cổng Ethernet thường).

## Lưu ý theo hãng
- Mạng hỗ trợ phụ thuộc cổng trên CPU và mô-đun truyền thông; tra catalog PLC trước khi chọn thiết bị.
- Thiết bị phải có chứng nhận của tổ chức quản lý mạng (ví dụ CLPA bắt buộc kiểm tra chứng nhận cho thiết bị CC-Link).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
