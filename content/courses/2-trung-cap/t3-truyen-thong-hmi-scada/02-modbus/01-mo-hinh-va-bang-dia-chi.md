---
title: "Modbus: mô hình và bảng địa chỉ"
sources: [kuphaldt-lia-networks, wiki-modbus]
terms: [modbus, modbus-master, modbus-slave, modbus-coil, holding-register, input-register, function-code]
verified: false
---

## Mục tiêu bài học
- Hiểu mô hình master/slave của Modbus.
- Đọc được bảng địa chỉ: coil, đầu vào số, thanh ghi đầu vào, thanh ghi giữ.
- Đổi được giữa địa chỉ tuyệt đối và địa chỉ tương đối.

## Lý thuyết

### Modbus là gì
- Do hãng Modicon (nay thuộc Schneider Electric) phát triển năm **1979**, nhanh chóng thành chuẩn chung.
- Là giao thức **lớp ứng dụng**: không quy định đường truyền, chạy được trên RS-232, RS-485, Ethernet.
- Mô hình **master/slave**: một master (thường là PLC, HMI) hỏi, các slave trả lời. Trên Ethernet người ta còn gọi là client/server.
- Một mạng Modbus nối tiếp có tối đa **247 slave**, địa chỉ **1–247**; địa chỉ 0 dùng để gửi chung (broadcast).

### Bốn vùng dữ liệu
| Vùng | Địa chỉ quy ước | Kiểu | Đọc/ghi |
|---|---|---|---|
| Coil (bit ra) | 00001–09999 | 1 bit | Đọc, ghi |
| Đầu vào số (discrete input) | 10001–19999 | 1 bit | Chỉ đọc |
| Thanh ghi đầu vào (input register) | 30001–39999 | 16 bit | Chỉ đọc |
| Thanh ghi giữ (holding register) | 40001–49999 | 16 bit | Đọc, ghi |

Lưu ý (Kuphaldt):
- Địa chỉ quy ước **bắt đầu từ 1**, không phải 0.
- Cách đánh số cố định này đúng cho PLC Modicon gốc, nhưng **hầu như không khớp trực tiếp** với vùng nhớ của thiết bị hiện nay. Hãng thiết bị luôn có **bảng ánh xạ Modbus** trong manual.
- Thanh ghi 16 bit; số thực 32 bit chiếm **hai thanh ghi liền nhau**.
- Modbus gửi theo kiểu big-endian: byte cao trước (Wikipedia).

### Địa chỉ tương đối
Trong khung Modbus không gửi địa chỉ tuyệt đối mà gửi **địa chỉ tương đối, bắt đầu từ 0**, cộng với mã chức năng cho biết vùng nào:

```
Địa chỉ tuyệt đối = Địa chỉ đầu vùng + Địa chỉ tương đối
Ví dụ: 30015 = 30001 + 14      40108 = 40001 + 107
```

Đây là nguồn lỗi "lệch 1" hay gặp nhất: manual ghi 40108, phần mềm master lại cần nhập 107 (hoặc ngược lại).

### Mã chức năng thường dùng
| Mã | Chức năng |
|---|---|
| 1 | Đọc coil |
| 2 | Đọc đầu vào số |
| 3 | Đọc thanh ghi giữ |
| 4 | Đọc thanh ghi đầu vào |
| 5 | Ghi một coil |
| 6 | Ghi một thanh ghi giữ |
| 15 | Ghi nhiều coil |
| 16 | Ghi nhiều thanh ghi giữ |

![Bốn vùng dữ liệu Modbus và mã chức năng đọc, ghi](../images/t3-modbus-vung.svg)

## Ví dụ trên máy thực tế
**PLC điều khiển biến tần qua Modbus RTU** (bảng ánh xạ giả định, chỉ để minh họa):

| Dữ liệu | Thanh ghi (manual) | Tương đối | Mã |
|---|---|---|---|
| Lệnh chạy/dừng | 40001 | 0 | 6 |
| Tần số đặt (0,01 Hz) | 40002 | 1 | 6 |
| Tần số thực | 30001 | 0 | 4 |
| Mã lỗi | 30005 | 4 | 4 |

Đặt 50,00 Hz → ghi giá trị 5000 vào thanh ghi 40002 (mã 6, địa chỉ tương đối 1).

Biến tần thật có bảng địa chỉ, hệ số đơn vị riêng; luôn lấy theo manual của biến tần đang dùng.

## Lưu ý theo hãng
- PLC Omron, Inovance có lệnh hoặc chức năng Modbus master riêng; cách khai báo địa chỉ (tuyệt đối hay tương đối, hex hay thập phân) khác nhau, tra manual truyền thông của PLC.
- Kuphaldt: thiết bị Modbus hiện nay luôn có bảng ánh xạ; đừng đoán địa chỉ.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
