---
title: "OPC UA"
sources: [wiki-opc-ua, opc-30050-packml]
terms: [opc-ua, information-model, companion-specification, publish-subscribe, packml]
verified: false
---

## Mục tiêu bài học
- Biết OPC UA là gì và khác các giao thức "chỉ chở số" như Modbus ở đâu.
- Hiểu mô hình thông tin, đặc tả đồng hành.
- Biết hai kiểu trao đổi: client/server và publish/subscribe.

## Lý thuyết

### OPC UA là gì
Theo Wikipedia, OPC UA là chuẩn **IEC 62541** để trao đổi dữ liệu **từ cảm biến tới ứng dụng đám mây**, do **OPC Foundation** phát triển. Đặc điểm:
- **Đa nền tảng**, có bản triển khai mã nguồn mở tham chiếu.
- **Mô hình dữ liệu chuẩn hóa** cho hơn 60 loại thiết bị công nghiệp, công bố dưới dạng **đặc tả đồng hành** (companion specification).
- **Bảo mật** theo hồ sơ mở rộng được: xác thực, phân quyền, mã hóa, kiểm tra toàn vẹn.
- Khác hẳn OPC đời trước (dựa trên công nghệ của Microsoft).

### Mô hình thông tin
Với Modbus (khóa T3), máy chỉ đưa ra các thanh ghi số; bên đọc phải có bảng tra "40001 là gì, đơn vị gì". OPC UA cho phép máy công bố **dữ liệu kèm ý nghĩa**: tên, kiểu, đơn vị, quan hệ giữa các đối tượng. Đặc tả đồng hành quy định sẵn cấu trúc cho một loại thiết bị, để mọi máy cùng loại trông giống nhau với bên đọc.

Ví dụ: **OPC 30050** là đặc tả đồng hành OPC UA cho **PackML**: mô tả trạng thái máy, chế độ, bộ đếm… theo mô hình PackML (khóa N1).

![Modbus chỉ có thanh ghi số; OPC UA có đối tượng, tên, kiểu, đơn vị](../images/n5-opc-ua.svg)

### Client/server và publish/subscribe
- **Client/server:** client (MES, SCADA) hỏi, server (máy) trả lời.
- **Publish/subscribe (PubSub):** thêm vào từ bản 1.04 (Wikipedia): bên phát công bố dữ liệu, nhiều bên đăng ký nhận.

### OPC UA và các mạng điều khiển
OPC UA chủ yếu dùng cho **trao đổi thông tin** giữa máy và hệ thống cấp trên (MES, SCADA, đám mây). Điều khiển chuyển động thời gian thực giữa PLC và servo vẫn dùng mạng điều khiển như EtherCAT (khóa T2, T3).

## Ví dụ trên máy thực tế
**Máy đóng gói cung cấp dữ liệu cho MES qua OPC UA:**
- PLC bật OPC UA server, công bố: `Machine.State`, `Machine.Mode`, `Counters.Good`, `Counters.Reject`, `Alarms.ActiveCode`.
- Mỗi biến có kiểu, đơn vị, mô tả; nếu theo OPC 30050 thì MES đọc được như mọi máy PackML khác.
- Bật bảo mật: chứng chỉ, người dùng, chỉ cho MES ghi các biến lệnh sản xuất.

Tên biến ở trên là minh họa.

## Lưu ý theo hãng
- Nếu PLC có OPC UA server, cách khai báo biến công bố, bảo mật, giới hạn số kết nối tra manual của PLC; nếu không có thì cần thiết bị trung gian.
- Đặc tả OPC UA và các đặc tả đồng hành có trên trang OPC Foundation.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
