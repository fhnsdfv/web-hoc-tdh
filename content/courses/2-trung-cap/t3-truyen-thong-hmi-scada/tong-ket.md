Khóa T3 nối PLC với thế giới xung quanh: đường truyền nối tiếp RS-232, RS-485; giao thức Modbus phổ biến nhất; các mạng Ethernet công nghiệp; rồi tới phía con người: thiết kế màn hình HMI, alarm, recipe và hệ SCADA giám sát nhiều máy. OPC UA, MES và an ninh mạng học ở N5.

## Mạch kiến thức của khóa
| Chương | Trả lời câu hỏi | Công cụ chính |
|---|---|---|
| 1. Nối tiếp | Dây nối tiếp truyền dữ liệu thế nào? | Khung start/stop/parity, RS-232 đơn cực, RS-485 vi sai, 1200 m, điện trở đầu cuối |
| 2. Modbus | Thiết bị hỏi – đáp nhau bằng gì? | Master/slave, 4 vùng địa chỉ, địa chỉ tương đối, mã chức năng, khung RTU, TCP cổng 502 |
| 3. Ethernet công nghiệp | Chọn mạng nào cho máy? | EtherNet/IP, PROFINET, CC-Link IE, EtherCAT; chu kỳ và theo yêu cầu; đồng bộ |
| 4. Thiết kế HMI | Màn hình thế nào để người vận hành hiểu nhanh? | Tag, phân cấp mức 1–3, màu, faceplate, alarm, recipe |
| 5. SCADA | Giám sát cả xưởng thế nào? | Các mức 0–3, máy giám sát, RTU, tag, historian |

Mấy mối nối quan trọng giữa các chương:
- **RS-485** (chương 1) chỉ là lớp điện; **Modbus** (chương 2) thêm địa chỉ và quy tắc hỏi – đáp.
- **Thanh ghi Modbus** (chương 2) là nơi HMI, SCADA đọc dữ liệu PLC (chương 4, 5); phần Communication của chương trình PLC (khóa T1) chính là bảng ánh xạ này.
- **Alarm** chốt trong PLC (khóa T1) được hiển thị, lưu lịch sử trên HMI (chương 4) và SCADA (chương 5).

## Bài tập tổng hợp
Dây chuyền 3 máy đóng gói. Mỗi máy: PLC, HMI, 2 biến tần Modbus RTU, 1 cân RS-485. Cần một máy tính giám sát sản lượng, alarm của cả 3 máy.
1. **Nối tiếp (chương 1):** đi dây RS-485 cho 2 biến tần và cân thế nào?
2. **Modbus (chương 2):** biến tần ghi tần số đặt ở 40003, đơn vị 0,01 Hz. PLC gửi gì để đặt 35 Hz?
3. **Mạng (chương 3):** PLC nối HMI và máy tính giám sát bằng mạng gì?
4. **HMI (chương 4):** phác thảo các màn hình mức 1, 2, 3 cho một máy; recipe có những phần tử nào?
5. **SCADA (chương 5):** máy tính giám sát lấy dữ liệu gì từ mỗi PLC, lưu gì vào historian?

<details><summary>Gợi ý</summary>
1. Một cặp dây xoắn có chống nhiễu đi nối tiếp PLC → biến tần 1 → biến tần 2 → cân; điện trở đầu cuối hai đầu nếu cần; mỗi thiết bị một địa chỉ; cùng thông số cổng.<br>2. Mã 6, địa chỉ tương đối 2, giá trị 3500.<br>3. Ethernet: Modbus TCP hoặc mạng Ethernet mà PLC và HMI cùng hỗ trợ.<br>4. Mức 1: trạng thái máy, sản lượng, alarm. Mức 2: từng trạm. Mức 3: chi tiết thiết bị, faceplate. Recipe: tốc độ, khối lượng đặt của cân, vị trí trục chỉnh.<br>5. Trạng thái máy, word alarm, sản lượng, thời gian chu kỳ; lưu sản lượng, thời gian dừng, lịch sử alarm.
</details>

## Học tiếp
- **N5 Hệ thống và an toàn máy:** OPC UA, MES, IIoT, an ninh mạng công nghiệp.
- **T4 Lập trình robot:** bắt tay tín hiệu robot – PLC qua I/O và mạng.
- **T5 Xử lý ảnh ứng dụng:** gửi kết quả camera về PLC qua mạng.
