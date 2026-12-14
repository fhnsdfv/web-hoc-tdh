---
title: "Cảm biến tiệm cận"
sources: [keyence-sensor-basics, kuphaldt-lia]
terms: [proximity-sensor, inductive-sensor, capacitive-sensor, sensing-distance, sensor, npn-output, pnp-output]
verified: false
---

## Mục tiêu bài học
- Hiểu nguyên lý cảm biến tiệm cận điện cảm và điện dung.
- Phân biệt loại có che chắn và không che chắn, loại 2 dây và 3 dây.
- Chọn được loại cảm biến tiệm cận theo vật cần phát hiện.

## Lý thuyết

### Cảm biến tiệm cận là gì
Theo Kuphaldt, cảm biến tiệm cận phát hiện vật ở **gần** mà **không cần chạm**, bằng từ trường, điện trường hoặc ánh sáng:
- thay được công tắc hành trình để phát hiện vị trí chi tiết máy;
- **không mòn** vì không có va chạm cơ khí;
- phần lớn là loại **chủ động**: có mạch điện tử bên trong, cần nguồn nuôi.

Trạng thái "thường" của cảm biến tiệm cận là khi **không có vật** ở gần. Trên sơ đồ, ký hiệu giống công tắc hành trình nhưng có thêm hình thoi bao quanh, để chỉ đây là thiết bị chủ động.

### Cảm biến điện cảm
Keyence mô tả loại dao động tần số cao, phổ biến nhất:
1. Cuộn dây trong mạch dao động tạo ra **từ trường tần số cao** ở mặt cảm biến.
2. Khi **vật kim loại** tới gần, từ trường sinh ra **dòng điện xoáy** trong vật.
3. Vật càng gần, dòng xoáy càng lớn, làm dao động yếu đi hoặc tắt hẳn. Mạch nhận ra điều này và chuyển trạng thái đầu ra.

Đặc điểm:
- chỉ phát hiện **kim loại**, nên bụi và dầu bám lên mặt cảm biến không ảnh hưởng;
- khoảng cách phát hiện phụ thuộc loại kim loại. Keyence có loại riêng cho kim loại màu (nhôm, đồng), dựa vào thay đổi tần số dao động.

### Cảm biến điện dung
Kuphaldt: cảm biến điện dung dùng **điện trường tần số cao**, nên phát hiện được cả vật **không phải kim loại** (nhựa, gỗ, chất lỏng…). Keyence còn kể loại **từ**, hoạt động nhờ một nam châm gắn trên vật cần phát hiện.

![Cảm biến điện cảm: từ trường tần số cao và dòng xoáy trong vật kim loại; loại có và không có che chắn](../images/c2-tiem-can.svg)

### Có che chắn và không che chắn
Theo Keyence:

| Loại | Cấu tạo | Ưu điểm | Lưu ý |
|---|---|---|---|
| Có che chắn (shielded, lắp chìm được) | Mặt bên cuộn dây bọc kim loại | Lắp chìm trong kim loại được | Khoảng cách phát hiện ngắn hơn |
| Không che chắn (unshielded) | Mặt bên không bọc | Khoảng cách phát hiện xa hơn | Dễ bị kim loại xung quanh ảnh hưởng, phải chú ý vị trí lắp |

### 2 dây và 3 dây
- **3 dây:** nâu (+V), xanh dương (0 V), đen (tín hiệu ra). Đây là quy ước màu Kuphaldt nêu cho cảm biến điện tử, dùng chung cho cả loại NPN và PNP. Đầu ra là transistor NPN hoặc PNP (bài 4).
- **2 dây:** đấu nối tiếp với tải như một công tắc. Keyence ghi loại 2 dây đấu đơn giản, dùng được cho cả mạch NPN lẫn PNP, và tiêu thụ dòng rất nhỏ (ví dụ 1 mA ở dòng EV).

## Ví dụ trên máy thực tế
**Chọn cảm biến cho từng vị trí trên một máy đóng gói:**

| Vị trí | Vật cần phát hiện | Chọn |
|---|---|---|
| Có hộp kim loại trên băng tải | Hộp sắt | Tiệm cận điện cảm |
| Mức hạt nhựa trong phễu | Hạt nhựa | Tiệm cận điện dung |
| Cảm biến gắn chìm trong khung thép | Bánh răng thép | Điện cảm loại có che chắn |

**Lắp cảm biến không che chắn sát khung thép:** cảm biến báo có vật liên tục, vì nó "thấy" khung thép. Cách xử lý là đổi sang loại có che chắn, hoặc chừa khoảng trống quanh mặt cảm biến theo hướng dẫn trong datasheet.

## Lưu ý theo hãng
- **Keyence:** có loại cảm biến có bộ khuếch đại rời (đầu cảm biến nhỏ, chỉnh độ nhạy bằng biến trở) và loại tích hợp sẵn bộ khuếch đại (cấp nguồn là dùng được ngay).
- Khoảng cách phát hiện định mức và hệ số giảm theo vật liệu khác nhau giữa các hãng (Omron, Autonics, Keyence…). Luôn tra datasheet của đúng mã cảm biến.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
