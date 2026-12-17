---
title: "Điều khiển servo qua EtherCAT"
sources: [wiki-ethercat, ad-motion-handbook, omron-w507-nj-nx-motion, inovance-h5u-guide, inovance-h5u-app-guidance]
terms: [ethercat, servo-drive, closed-loop, servo-on, command-unit]
verified: false
---

## Mục tiêu bài học
- Hiểu vì sao EtherCAT hợp cho điều khiển chuyển động.
- So sánh điều khiển bằng xung và qua EtherCAT.
- Biết trục được biểu diễn thế nào trong PLC.

## Lý thuyết

### EtherCAT làm việc thế nào
- Do Beckhoff phát triển đầu những năm 2000, được chuẩn hóa trong IEC 61158; chạy trên đường truyền Ethernet chuẩn.
- **Một thiết bị chủ** (PLC) gửi khung dữ liệu đi **lần lượt qua từng thiết bị** (driver, mô-đun I/O). Mỗi thiết bị **đọc, ghi phần dữ liệu của mình ngay khi khung đi qua**, không phải nhận cả khung rồi xử lý.
- Thiết bị cuối tự đóng cổng và **gửi khung quay về**.
- Không có va chạm dữ liệu → chu kỳ ngắn và **ổn định** (deterministic).

Mục tiêu thiết kế (Wikipedia): chu kỳ cập nhật **≤ 100 µs**, độ rung thời gian (jitter) **≤ 1 µs** để đồng bộ chính xác.

![Khung EtherCAT đi qua từng thiết bị rồi quay về PLC](../images/t2-ethercat.svg)

### So sánh với điều khiển bằng xung
| | Xung | EtherCAT |
|---|---|---|
| Dây | Mỗi trục vài dây xung + dây I/O | Một cáp mạng nối tiếp các driver |
| PLC biết vị trí thực | Không (trừ khi đi thêm dây) | Có: vị trí, tốc độ, mô-men của mọi trục |
| Số trục phối hợp | Khoảng 2–4 | Tám, thậm chí 16 trục (Motion Handbook) |
| Thông số driver | Cài trên driver | Đọc, ghi được từ PLC qua mạng |

Motion Handbook lưu ý: các mạng Ethernet công nghiệp thông thường (EtherNet/IP, PROFINET, Modbus TCP) nhanh và chở nhiều dữ liệu, nhưng **không đồng bộ giữa các trục** để phối hợp chuyển động như EtherCAT.

### Trục trong PLC
Với PLC điều khiển chuyển động (ví dụ Omron NJ/NX):
- Mỗi servo EtherCAT được khai báo thành một **trục** (axis) trong phần mềm và gán vào driver tương ứng.
- Mỗi trục có **thông số trục** (đơn vị, giới hạn, homing…) và **biến trục** (vị trí lệnh, vị trí thực, trạng thái, lỗi).
- Chương trình điều khiển trục bằng các **lệnh chuyển động** dạng FB (MC_Power, MC_Home, MC_MoveAbsolute…), dựa trên chuẩn PLCopen (chương 4).

W507 lưu ý: nếu truyền thông EtherCAT không ở trạng thái Operational thì gốc đã xác định bị mất.

## Ví dụ trên máy thực tế
**Máy gắp đặt 3 trục X, Y, Z:**
- Dùng xung: 6 dây xung/hướng + mỗi trục vài dây servo ON, lỗi, reset; PLC không biết vị trí thực, khó phát hiện trục bị kẹt.
- Dùng EtherCAT: một cáp mạng từ PLC qua 3 driver; PLC đọc được vị trí thực, mô-men từng trục; lỗi driver hiện ngay trên PLC và HMI.

## Lưu ý theo hãng
- **Omron NJ/NX:** trục EtherCAT cấu hình trong Sysmac Studio; lệnh MC theo W507/W508.
- **Inovance H5U:** hỗ trợ bus EtherCAT ngoài các trục xung; H5U-1614MTD tối đa 32 trục bus (H5U user guide). Lệnh trục theo PLCopen: MC_Power, MC_Home, MC_MoveAbsolute, MC_MoveRelative, MC_Jog, MC_Stop, MC_Reset…; cấu hình trục và EtherCAT trong AutoShop (H5U Application Guidance).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
