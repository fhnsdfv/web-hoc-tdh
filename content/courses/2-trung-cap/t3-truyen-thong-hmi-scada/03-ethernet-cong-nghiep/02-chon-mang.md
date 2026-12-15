---
title: "Chọn mạng cho máy"
sources: [ad-motion-handbook, wiki-ethercat, wiki-profinet, wiki-modbus, kuphaldt-lia-networks]
terms: [industrial-ethernet, modbus, rs-485, ethercat, profinet, ethernet-ip]
verified: false
---

## Mục tiêu bài học
- Biết các câu hỏi cần trả lời trước khi chọn mạng.
- Chọn được mạng cho các tình huống thường gặp.

## Lý thuyết

### Câu hỏi khi chọn mạng
1. **PLC hỗ trợ mạng nào?** Mạng có sẵn trên CPU hay phải mua thêm mô-đun.
2. **Thiết bị cần nối hỗ trợ mạng nào?** Biến tần, servo, đồng hồ, robot, camera.
3. **Cần đồng bộ, chu kỳ ngắn không?** Chuyển động phối hợp nhiều trục cần mạng có đồng bộ (EtherCAT, PROFINET IRT); đọc nhiệt độ mỗi giây thì không.
4. **Bao nhiêu dữ liệu, bao nhiêu thiết bị, khoảng cách bao xa?**
5. **Ai bảo trì?** Kỹ thuật viên quen mạng nào, có công cụ chẩn đoán gì.

### Gợi ý theo tình huống
| Tình huống | Mạng hợp | Lý do |
|---|---|---|
| Đọc vài đồng hồ, cân, biến tần rẻ | Modbus RTU trên RS-485 | Gần như thiết bị nào cũng có; một cặp dây; tới 1200 m |
| HMI, máy tính đọc dữ liệu PLC | Modbus TCP hoặc mạng Ethernet của hãng PLC | Phổ biến, dễ cài |
| Nhiều servo phối hợp | EtherCAT (hoặc PROFINET IRT theo hệ PLC) | Đồng bộ, chu kỳ ngắn |
| Cả hệ dùng PLC của một hãng | Mạng chính mà PLC hãng đó hỗ trợ (ví dụ CC-Link IE, khởi đầu từ Mitsubishi) | Thiết bị, công cụ cài đặt và chẩn đoán đồng bộ |

Bảng trên là gợi ý thường gặp, không phải quy định; luôn kiểm lại theo thiết bị thật.

### Modbus: đơn giản nhưng có giới hạn
Kuphaldt nhận xét Modbus là giao thức khá "cổ", mã địa chỉ trông tùy tiện theo chuẩn ngày nay, nhưng rất nhiều thiết bị công nghiệp "nói" Modbus nên vẫn hữu ích. Motion Handbook nêu truyền lệnh qua đường nối tiếp hợp cho ứng dụng đơn giản, không phối hợp giữa các trục.

## Ví dụ trên máy thực tế
**Máy chiết rót: PLC Omron NJ, 4 servo, 2 biến tần băng tải, 1 cân, HMI.**
- 4 servo → EtherCAT (phối hợp, chu kỳ ngắn).
- 2 biến tần: nếu có EtherCAT thì chung mạng EtherCAT; nếu chỉ có Modbus RTU thì dùng mô-đun nối tiếp.
- Cân chỉ có RS-485 Modbus RTU → mô-đun nối tiếp của PLC.
- HMI → Ethernet (EtherNet/IP hoặc Modbus TCP, tùy HMI hỗ trợ).

## Lưu ý theo hãng
- Kiểm mạng mà PLC, thiết bị hỗ trợ bằng catalog và manual, không đoán theo tên hãng.
- Một thiết bị có nhiều phiên bản (ví dụ biến tần bản RS-485, bản EtherCAT); chọn đúng mã hàng khi đặt mua.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
