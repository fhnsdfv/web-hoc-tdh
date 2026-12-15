---
title: "Khung Modbus RTU và Modbus TCP"
sources: [kuphaldt-lia-networks, wiki-modbus]
terms: [modbus, crc, function-code, modbus-slave, industrial-ethernet]
verified: false
---

## Mục tiêu bài học
- Đọc được cấu trúc khung Modbus RTU.
- Biết khác biệt giữa RTU, ASCII và TCP.
- Hiểu cổng 502 và mã định danh đơn vị (unit identifier) trong Modbus TCP.

## Lý thuyết

### Khung RTU
Khung Modbus RTU gồm:

| Trường | Độ dài | Nội dung |
|---|---|---|
| Địa chỉ slave | 1 byte | 1–247 |
| Mã chức năng | 1 byte | Ví dụ 3 = đọc thanh ghi giữ |
| Dữ liệu | Thay đổi | Địa chỉ tương đối, số lượng, giá trị… |
| CRC | 2 byte | Mã kiểm tra lỗi |

Ranh giới khung nhận biết bằng **khoảng lặng**: giữa hai khung phải lặng ít nhất thời gian truyền **3,5 ký tự**, giữa hai ký tự trong một khung không quá **1,5 ký tự** (Wikipedia).

![Khung Modbus RTU và khung Modbus TCP](../images/t3-khung-modbus.svg)

**Ví dụ yêu cầu** (đọc 2 thanh ghi giữ từ 40002 của slave 1):
```
01  03  00 01  00 02  [CRC 2 byte]
│   │   │      └ số thanh ghi = 2
│   │   └ địa chỉ tương đối 1 (= 40002)
│   └ mã 3: đọc thanh ghi giữ
└ slave 1
```

### RTU và ASCII
Modbus có hai dạng nối tiếp:
- **RTU:** dữ liệu nhị phân, kiểm lỗi bằng CRC.
- **ASCII:** mỗi giá trị biểu diễn bằng ký tự ASCII, kiểm lỗi bằng LRC.

Khung ASCII dài gần **gấp đôi** khung RTU, nên chậm hơn ở cùng tốc độ bit (Kuphaldt). Trong máy, RTU phổ biến hơn.

### Modbus TCP
- Khung Modbus được bọc trong gói **TCP/IP** rồi gói Ethernet; dùng **cổng 502**.
- **Không có CRC** vì các lớp dưới đã kiểm lỗi.
- Phần đầu (MBAP) gồm mã giao dịch, mã giao thức, độ dài và **mã định danh đơn vị** (unit identifier). Mã định danh đơn vị dùng khi thiết bị TCP là cổng chuyển đổi (gateway) sang Modbus RTU: nó cho biết slave RTU nào phía sau.
- Dù chạy trên Ethernet, Modbus vẫn giữ khái niệm địa chỉ slave từ thời RS-485.

## Ví dụ trên máy thực tế
**HMI đọc PLC qua Modbus TCP, PLC đọc 4 đồng hồ qua Modbus RTU:**
- HMI (client) → PLC (server) địa chỉ IP 192.168.0.10, cổng 502.
- PLC (master RTU) → 4 đồng hồ địa chỉ 1–4 trên RS-485, cùng 9600 bps, 8 bit, parity chẵn, 1 stop.
- Nếu đồng hồ thứ 3 không trả lời: kiểm địa chỉ trạm, thông số cổng, A/B, điện trở đầu cuối; rồi kiểm địa chỉ tương đối của thanh ghi.

Địa chỉ IP, thông số cổng ở trên là minh họa.

## Lưu ý theo hãng
- Thời gian chờ trả lời (timeout) và số lần thử lại cài ở phía master; slave chậm cần timeout dài hơn.
- Một số thiết bị đổi thứ tự hai thanh ghi của số 32 bit; đọc sai giá trị lớn bất thường thì thử đảo thứ tự hai từ (Kuphaldt nêu có thiết bị dùng thứ tự "CDAB").

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
