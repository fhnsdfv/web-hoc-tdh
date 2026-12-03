---
title: "SiL, HiL và mô hình thiết bị"
sources: [johansson-vc-2017, raffaeli-vc-2022, omron-w618-3d-simulation, beckhoff-te1111]
terms: [software-in-the-loop, hardware-in-the-loop, virtual-commissioning, simulation]
verified: false
---

## Mục tiêu bài học
- Phân biệt bốn cách kiểm chứng chương trình điều khiển: máy thật, HiL, RiL, SiL.
- Biết mô hình thiết bị cần những phần nào và nên chi tiết tới đâu.
- Nắm giới hạn của mô hình, để biết cái gì chạy thử ảo không thay được.

## Lý thuyết

### Bốn cách kiểm chứng
Luận văn Chalmers dẫn lại cách chia của Auinger và cộng sự:

| Cách | Bộ điều khiển | Máy | Ghi chú |
|---|---|---|---|
| Thử trên máy thật | Thật | Thật | Cách truyền thống; lỗi gây chậm tiến độ và tốn kém |
| HiL (soft commissioning) | Thật | Ảo | Thường được gọi là chạy thử ảo; làm được khi máy chưa có |
| RiL (reality in the loop) | Mô phỏng | Thật | Dùng máy thật nên có thể nguy hiểm, tốn kém; khó chuyển bộ điều khiển ảo sang thật |
| SiL (mô phỏng offline) | Mô phỏng | Ảo | Rẻ, nhưng chưa chứng minh được trên hệ thống thật; có thể tốn công khi chuyển sang thật |

Có tác giả coi chạy thử ảo gồm cả HiL lẫn SiL, chỉ là hai cách tiếp cận khác nhau. Bài báo MDPI cũng xem HiL và SiL là nền tảng của chạy thử ảo:
- **HiL**, còn gọi là **chạy thử lai** (hybrid commissioning): PLC thật chạy chương trình, nối với máy ảo trên máy tính.
- **SiL**: cả bộ điều khiển cũng chạy trên máy tính, ví dụ PLC mô phỏng hoặc PLC mềm.

![Bốn cách kiểm chứng: bộ điều khiển thật hay ảo, máy thật hay ảo](../images/n1-sil-hil.svg)

### Chọn HiL hay SiL

| | SiL | HiL |
|---|---|---|
| Phần cứng cần | Chỉ máy tính | PLC thật (và có thể module I/O, mạng thật) |
| Thời điểm làm | Rất sớm | Khi đã có PLC |
| Kiểm được | Logic, trình tự, liên động | Thêm cả thời gian chu kỳ, truyền thông, cấu hình phần cứng thật |
| Độ giống thật | Thấp hơn | Cao hơn |

Thường làm SiL trước để sửa logic, rồi HiL khi đã có PLC để kiểm thời gian và truyền thông.

### Mô hình thiết bị gồm những gì
Theo các nghiên cứu được tổng hợp trong luận văn Chalmers:
- **Mô hình hình học:** hình dạng, kích thước, vị trí; thường lấy từ CAD.
- **Mô hình động học (kinetic):** các bộ phận chuyển động thế nào, nhanh chậm ra sao.
- **Mô hình logic:** thiết bị phản ứng thế nào với tín hiệu: van có điện thì xi lanh đi ra, tới cuối hành trình thì cảm biến lên.
- **Ánh xạ I/O:** nối đầu ra PLC với cơ cấu ảo, nối cảm biến ảo với đầu vào PLC.

Mô hình nên chi tiết vừa đủ cho mục đích thử. Muốn thử trình tự và khóa liên động thì xi lanh chỉ cần "ra sau 0,5 s, vào sau 0,4 s" là đủ, không cần mô phỏng khí nén.

### Giới hạn của mô hình
Ví dụ với mô phỏng 3D của Omron (manual W618):
- thiết bị ảo chuyển động đúng theo giá trị lệnh, **không tính khối lượng, trọng lực, quán tính**;
- cảm biến phát hiện phôi ảo **không có độ dày tia, phản xạ hay độ trễ (hysteresis)**.

Hệ quả: những gì phụ thuộc vào vật lý thật vẫn phải kiểm trên máy thật, ví dụ chỉnh gain servo, rung, phôi trượt, cảm biến bị nhiễu. Chạy thử ảo giảm thời gian chạy thử thật, chứ không bỏ được bước đó.

## Ví dụ trên máy thực tế
Một cell có PLC, robot ABB và các thiết bị điều khiển qua EtherCAT. Các cách dựng môi trường chạy thử ảo theo nguồn của bài:

| Cách | Bộ điều khiển | Máy ảo | Nguồn |
|---|---|---|---|
| SiL | TwinCAT chạy trên máy tính | ABB RobotStudio dựng cell, robot là bản sao bộ điều khiển ABB; tín hiệu trao đổi giữa hai phần mềm | Bài báo MDPI |
| HiL | PLC thật | Phần mềm mô phỏng nối qua OPC | Bài báo MDPI (các công trình được dẫn) |
| HiL qua EtherCAT | Máy điều khiển thật của máy | Máy tính mô phỏng có TwinCAT EtherCAT Simulation (TE1111): cắm dây EtherCAT của máy điều khiển vào máy tính mô phỏng, không phải cấu hình lại | Manual Beckhoff |
| SiL trên Sysmac Studio | Bộ mô phỏng của Sysmac Studio | Mô hình 3D trong Sysmac Studio | Manual Omron W618 |

Với cách thứ ba, chương trình và cấu hình EtherCAT trên máy điều khiển giữ nguyên như khi lên máy thật. Đây là điểm mạnh của HiL: thứ được thử chính là thứ sẽ giao.

## Lưu ý theo hãng
- **Beckhoff TE1111 (EtherCAT Simulation):** mô phỏng các thiết bị EtherCAT trên một máy tính khác, gồm cả distributed clocks và các giao thức CoE, SoE; bản quyền tính theo instance.
- **Omron Sysmac Studio:** mô phỏng 3D cần Sysmac Studio bản 64 bit từ 1.40 trở lên và tùy chọn bản quyền SYSMAC-SA4.
- **Bài báo MDPI** nhắc tới Simumatik3D: dùng được với PLC của nhiều hãng, nhưng phần mô phỏng robot còn hạn chế.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
