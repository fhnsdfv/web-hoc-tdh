---
title: "IIoT và thiết kế luồng dữ liệu từ máy lên MES"
sources: [wiki-iiot, wiki-mes, wiki-opc-ua]
terms: [iiot, edge-computing, mes, opc-ua, oee]
verified: false
---

## Mục tiêu bài học
- Hiểu IIoT, điện toán biên và đám mây.
- Thiết kế được luồng dữ liệu từ PLC lên MES.
- Biết các câu hỏi cần thống nhất trước khi kết nối.

## Lý thuyết

### IIoT
Wikipedia: IIoT là các cảm biến, thiết bị đo và thiết bị khác **nối mạng với ứng dụng công nghiệp** của máy tính, cho phép thu thập, trao đổi, phân tích dữ liệu. Công nghệ nền gồm hệ thống vật lý – số (CPS), điện toán đám mây, **điện toán biên**, an ninh mạng, dữ liệu lớn…

- **Điện toán biên** (edge): xử lý dữ liệu **gần nơi tạo ra dữ liệu**, phân tán ở rìa mạng.
- **Đám mây:** lưu trữ, xử lý trên hạ tầng qua Internet.

Wikipedia (MES) mô tả xu hướng **lai**: chức năng thời gian thực quan trọng giữ ở biên (tại nhà máy) để có độ trễ thấp và an ninh tốt, phân tích nặng đưa lên đám mây.

### Thiết kế luồng dữ liệu
![Luồng dữ liệu: PLC → máy biên / OPC UA → MES → ERP](../images/n5-luong-du-lieu.svg)

Các bước:
1. **Danh sách dữ liệu:** tên, ý nghĩa, kiểu, đơn vị, chiều (đọc/ghi), tần suất cập nhật.
2. **Nguồn dữ liệu trong PLC:** gom vào phần Communication của chương trình (khóa T1), không rải khắp chương trình.
3. **Giao thức:** OPC UA (khuyến khích theo đặc tả đồng hành), hoặc giao thức MES hỗ trợ.
4. **Sự kiện hay chu kỳ:** trạng thái, alarm gửi khi đổi; bộ đếm, thông số có thể đọc theo chu kỳ.
5. **Mất kết nối:** máy vẫn chạy được khi mất kết nối MES không? Dữ liệu trong lúc mất kết nối xử lý thế nào?
6. **An ninh:** máy nằm trong vùng nào, đi qua kênh nào (chương 2).

### Nguyên tắc
- PLC lo **điều khiển**, không phụ thuộc MES để chạy an toàn.
- Lệnh từ MES xuống máy (recipe, lệnh sản xuất) phải được PLC **kiểm giới hạn** trước khi dùng.

## Ví dụ trên máy thực tế
**Bảng dữ liệu máy dán nhãn ↔ MES (rút gọn):**

| Dữ liệu | Chiều | Kiểu | Cập nhật |
|---|---|---|---|
| Trạng thái máy | Máy → MES | Số nguyên (mã trạng thái) | Khi đổi |
| Sản lượng tốt / lỗi | Máy → MES | Số nguyên | Mỗi 10 s |
| Alarm đang có | Máy → MES | Danh sách mã | Khi đổi |
| Mã sản phẩm, số lô | MES → Máy | Chuỗi | Khi có lệnh mới |

Bảng là ví dụ minh họa cách lập, không phải chuẩn.

## Lưu ý theo hãng
- Chọn thiết bị biên (edge) theo giao thức mà PLC và MES cùng hỗ trợ; kiểm số lượng biến, tần suất cập nhật trong datasheet.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
