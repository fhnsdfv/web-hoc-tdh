## Ý chính
- **Modbus** (Modicon, 1979) là giao thức lớp ứng dụng, chạy trên RS-232, RS-485, Ethernet. Mô hình master/slave (client/server).
- **Mạng nối tiếp:** tối đa 247 slave, địa chỉ 1–247; 0 là gửi chung.
- **Bốn vùng:** coil 0xxxx (bit, đọc/ghi), đầu vào số 1xxxx (bit, chỉ đọc), thanh ghi đầu vào 3xxxx (16 bit, chỉ đọc), thanh ghi giữ 4xxxx (16 bit, đọc/ghi).
- **Địa chỉ trong khung là tương đối, từ 0:** tuyệt đối = đầu vùng + tương đối. Nguồn lỗi "lệch 1".
- **Thiết bị hiện nay** luôn có bảng ánh xạ riêng trong manual; số 32 bit chiếm hai thanh ghi, có thiết bị đảo thứ tự hai từ.
- **Mã chức năng:** 1, 2, 3, 4 đọc; 5, 6 ghi một; 15, 16 ghi nhiều.
- **Khung RTU:** địa chỉ, mã, dữ liệu, CRC; lặng ≥ 3,5 ký tự giữa các khung. ASCII dài gần gấp đôi, kiểm lỗi LRC.
- **Modbus TCP:** cổng 502, đầu MBAP có unit identifier (dùng cho gateway sang RTU), không CRC.

## Công thức cần nhớ
```
Tuyệt đối = 40001 + tương đối      (30001, 10001, 00001 tương tự)
RTU: [Địa chỉ][Mã][Dữ liệu][CRC]
TCP: [MBAP][Mã][Dữ liệu], cổng 502
```

## Tự kiểm tra
1. Manual ghi tần số đặt ở 40010. Trong khung gửi địa chỉ bao nhiêu, mã chức năng nào để ghi?
2. Đọc giá trị dòng điện ở 30003–30004 (số thực 32 bit) ra số rất lạ. Nghi ngờ gì?
3. HMI Modbus TCP đọc 3 đồng hồ RS-485 qua một gateway. Phân biệt từng đồng hồ bằng gì?
4. Vì sao Modbus TCP không cần CRC?

<details><summary>Đáp án</summary>
1. Địa chỉ tương đối 9; mã 6 (ghi một thanh ghi) hoặc 16.<br>2. Thứ tự hai thanh ghi (hoặc thứ tự byte) không khớp; thử đảo thứ tự hai từ.<br>3. Unit identifier trong phần đầu MBAP = địa chỉ slave RTU phía sau gateway.<br>4. Các lớp TCP/IP, Ethernet bên dưới đã kiểm lỗi.
</details>
