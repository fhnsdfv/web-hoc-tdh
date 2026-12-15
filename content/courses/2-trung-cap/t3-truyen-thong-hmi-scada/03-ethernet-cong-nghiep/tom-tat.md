## Ý chính
- **Bốn mạng Ethernet công nghiệp phổ biến:**
  - EtherNet/IP (ODVA, CIP trên TCP/UDP; cổng 44818 explicit, 2222 implicit);
  - PROFINET (PI; IO-Controller/IO-Device; lớp CC-A đến CC-D, IRT cho định vị, TSN);
  - CC-Link IE (CLPA, khởi đầu từ Mitsubishi; gigabit từ 2007);
  - EtherCAT (ETG; xử lý khi khung đi qua).
- **Hai kiểu trao đổi:** chu kỳ (I/O) và theo yêu cầu (tham số, recipe, chẩn đoán).
- **Chuyển động phối hợp** cần mạng có đồng bộ (EtherCAT, PROFINET IRT); Modbus TCP, mạng Ethernet thông thường không đồng bộ giữa các trục.
- **Chọn mạng:** PLC hỗ trợ gì, thiết bị hỗ trợ gì, cần đồng bộ không, bao nhiêu dữ liệu, ai bảo trì.
- **Modbus RTU** vẫn hữu ích cho thiết bị đơn giản vì rất nhiều thiết bị hỗ trợ.

## Công thức cần nhớ
```
Đồng bộ nhiều trục → EtherCAT / PROFINET IRT
Thiết bị đơn giản, rẻ → Modbus RTU (RS-485)
HMI, SCADA → Ethernet (Modbus TCP, EtherNet/IP, mạng của hãng)
```

## Tự kiểm tra
1. Kể tên tổ chức quản lý của EtherNet/IP, PROFINET, CC-Link IE.
2. Trao đổi chu kỳ và theo yêu cầu khác nhau thế nào? Cho mỗi loại một ví dụ.
3. Máy cần 8 servo chạy nội suy với nhau. Modbus TCP có hợp không?
4. Cân điện tử chỉ có cổng RS-485. PLC chỉ có cổng EtherCAT và Ethernet. Làm sao nối?

<details><summary>Đáp án</summary>
1. ODVA; PROFIBUS & PROFINET International (PI); CLPA.<br>2. Chu kỳ: cập nhật đều đặn, ví dụ trạng thái cảm biến. Theo yêu cầu: đọc/ghi khi cần, ví dụ tải recipe.<br>3. Không: không đồng bộ giữa các trục; dùng EtherCAT hoặc PROFINET IRT.<br>4. Thêm mô-đun truyền thông nối tiếp cho PLC (Modbus RTU master) hoặc dùng gateway Modbus RTU sang mạng PLC hỗ trợ.
</details>
