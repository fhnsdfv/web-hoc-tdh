---
title: "Rơ-le trung gian, rơ-le thời gian, nút nhấn và đèn báo"
sources: [kuphaldt-liec, kuphaldt-lia, siemens-3rt2-manual, abb-pilot-devices]
terms: [relay, timer, on-delay, off-delay, push-button, pilot-light, selector-switch, normally-open-contact, normally-closed-contact, emergency-stop]
verified: false
---

## Mục tiêu bài học
- Hiểu đúng nghĩa "thường mở", "thường đóng" và vai trò của rơ-le trung gian.
- Phân biệt bốn loại tiếp điểm của rơ-le thời gian: trễ khi có điện và trễ khi mất điện.
- Chọn đúng màu nút nhấn, đèn báo theo IEC 60204-1.

## Lý thuyết

### "Thường" nghĩa là gì
Sách của Kuphaldt nhắc: trạng thái **"thường"** (normal) của một tiếp điểm là trạng thái **khi không bị tác động**:
- với rơ-le: cuộn dây **không có điện**;
- với nút nhấn: **không bị nhấn**.

Tiếp điểm thường mở (NO) hở ở trạng thái đó, tiếp điểm thường đóng (NC) kín ở trạng thái đó. Trạng thái "thường" không liên quan tới việc máy đang chạy hay dừng. Nút Stop là tiếp điểm thường đóng dù máy đang chạy hay không.

### Rơ-le trung gian
Rơ-le trung gian (rơ-le điều khiển) đóng cắt dòng nhỏ trong mạch điều khiển:
- **nhân tiếp điểm:** một tín hiệu cần điều khiển nhiều nơi;
- **cách ly:** đầu ra PLC 24 VDC điều khiển cuộn hút 230 VAC qua tiếp điểm rơ-le;
- **khuếch đại dòng:** đầu ra PLC không đủ dòng cho cuộn hút contactor lớn.

Manual Siemens về rơ-le contactor 3RH2 (loại dùng cho mạch phụ):
- đóng cắt được tới 10 A ở 230 V (AC-15/AC-14) và 10 A ở 24 VDC (DC-12/DC-13);
- tiếp điểm vẫn tin cậy ở mức rất nhỏ, tới 1 mA ở 17 V, nên hợp với mạch điện tử;
- có **tiếp điểm dẫn hướng cưỡng bức** (IEC 60947-5-1, phụ lục L): tiếp điểm thường mở và thường đóng không thể cùng đóng một lúc. Mạch an toàn dựa vào tính chất này để biết rơ-le còn hoạt động đúng.

### Rơ-le thời gian
Sách *Lessons in Electric Circuits* phân bốn loại tiếp điểm thời gian:

| Tên | Khi cuộn dây có điện | Khi cuộn dây mất điện | Loại |
|---|---|---|---|
| Thường mở, đóng chậm (NOTC) | Đóng **sau thời gian đặt** | Mở **ngay** | Trễ khi có điện (on-delay) |
| Thường đóng, mở chậm (NCTO) | Mở **sau thời gian đặt** | Đóng **ngay** | Trễ khi có điện |
| Thường mở, mở chậm (NOTO) | Đóng **ngay** | Mở **sau thời gian đặt** | Trễ khi mất điện (off-delay) |
| Thường đóng, đóng chậm (NCTC) | Mở **ngay** | Đóng **sau thời gian đặt** | Trễ khi mất điện |

Với loại on-delay, cuộn dây phải có điện **liên tục** đủ thời gian đặt thì tiếp điểm mới chuyển. Mất điện giữa chừng thì đếm lại từ đầu.

![Giản đồ thời gian của tiếp điểm on-delay (NOTC) và off-delay (NOTO)](../images/c1-ro-le-thoi-gian.svg)

### Nút nhấn và đèn báo
Tài liệu đào tạo về thiết bị điều khiển của ABB tóm tắt quy ước màu theo IEC 60204-1:

| Màu nút nhấn | Ý nghĩa | Dùng cho |
|---|---|---|
| Đỏ | Khẩn cấp | Dừng khẩn cấp |
| Vàng | Bất thường | Can thiệp khi có bất thường, khởi động lại chu trình tự động bị gián đoạn |
| Xanh lá | Bình thường | Khởi động (START/ON) |
| Xanh dương | Bắt buộc | Reset |
| Trắng | Không gán nghĩa riêng | START/ON (nên dùng), cũng dùng cho STOP/OFF |
| Đen | Không gán nghĩa riêng | STOP/OFF (nên dùng), cũng dùng cho START/ON |

| Màu đèn báo | Ý nghĩa | Người vận hành cần |
|---|---|---|
| Đỏ | Khẩn cấp, nguy hiểm | Xử lý ngay (ví dụ nhấn dừng khẩn cấp) |
| Vàng | Bất thường, sắp tới ngưỡng nguy hiểm | Theo dõi, can thiệp |
| Xanh lá | Bình thường | Không bắt buộc |
| Xanh dương | Cần thao tác bắt buộc | Thao tác theo yêu cầu |
| Trắng | Trạng thái khác | Theo dõi |

ABB lưu ý: một số ngành (ví dụ ô tô) dùng đèn **đỏ** để báo máy **đang chạy**, vì lúc đó vùng máy đang nguy hiểm. Khi làm máy cho khách, hỏi trước khách theo quy ước nào.

Nút dừng khẩn cấp có yêu cầu riêng (đầu đỏ trên nền vàng, tự giữ ở vị trí dừng, tiếp điểm mở cưỡng bức); xem chương 5.

## Ví dụ trên máy thực tế
**Băng tải chạy trễ 5 s sau khi bấm Start**, để còi kịp báo cho người xung quanh:
- Nhấn Start → rơ-le thời gian -KT1 có điện, còi kêu.
- Sau 5 s, tiếp điểm NOTC của -KT1 đóng → contactor băng tải -K1 có điện, còi tắt.

**Quạt làm mát chạy thêm 2 phút sau khi máy dừng:**
- Dùng rơ-le off-delay: khi máy chạy, tiếp điểm NOTO đóng ngay, quạt chạy.
- Máy dừng, cuộn dây rơ-le mất điện, tiếp điểm còn đóng thêm 2 phút rồi mới mở.

## Lưu ý theo hãng
- **Siemens 3RH2:** rơ-le contactor có tiếp điểm dẫn hướng cưỡng bức, dùng được trong mạch an toàn. Rơ-le giao tiếp (coupling relay) nối thẳng được với đầu ra PLC, không cần thêm bộ dập.
- **ABB:** nút dừng khẩn cấp của ABB có tiếp điểm mở cưỡng bức (positive opening) và tuổi thọ cơ khí tối thiểu 50 000 lần thao tác.
- Trong PLC, rơ-le thời gian được thay bằng khối timer TON (on-delay) và TOF (off-delay), xem khóa PLC cơ bản.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
