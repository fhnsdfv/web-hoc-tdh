---
title: "Xử lý alarm"
sources: [vlabs-alarm-annunciator, wiki-alarm-management, omron-w501-nj-nx-software]
terms: [alarm, warning, alarm-acknowledge, alarm-reset, tower-light, step-timeout]
verified: false
---

## Mục tiêu bài học
- Phân biệt alarm (lỗi, dừng máy) và cảnh báo (không dừng máy).
- Hiểu chuỗi phát hiện → xác nhận → xử lý → reset.
- Viết được logic chốt alarm hai tầng.

## Lý thuyết

### Chuỗi báo động chuẩn
Bài giảng Virtual Labs (dựa trên ISA-18.1, tiêu chuẩn về chuỗi báo động của bảng báo động) mô tả một chuỗi thường gặp:
1. **Phát hiện:** thông số vượt giới hạn → ô báo động **nhấp nháy**, còi kêu.
2. **Xác nhận** (acknowledge): người vận hành nhấn nút xác nhận → **hết nhấp nháy, sáng liên tục** (lỗi vẫn còn), còi tắt.
3. **Xử lý:** người vận hành loại bỏ nguyên nhân.
4. **Reset:** nhấn RESET → ô báo động tắt, sẵn sàng cho lần sau.

ISA-18.1 còn quy định các chuỗi khác; muốn dùng thì tra bản tiêu chuẩn.

![Chuỗi báo động: phát hiện, xác nhận, xử lý, reset](../images/t1-alarm.svg)

### Alarm và cảnh báo
| | Alarm (lỗi) | Cảnh báo |
|---|---|---|
| Ví dụ | Xi lanh quá thời gian, động cơ quá tải, áp suất khí thấp | Sắp hết vật tư, đang bypass cảm biến |
| Máy | Dừng hoặc chặn chạy tiếp | Vẫn chạy |
| Chốt | **Có**: giữ tới khi xử lý xong và reset | Không: tự hết khi điều kiện hết |

### Chốt alarm hai tầng
Mỗi alarm dùng hai bit:
- **Bit tức thời:** bằng 1 khi điều kiện lỗi đang tồn tại.
- **Bit chốt:** đặt (SET) bởi bit tức thời; chỉ xóa (RESET) khi **có Reset VÀ bit tức thời đã về 0**.

```
IF Err_Now THEN Alm_Latched := TRUE; END_IF;
IF Reset AND NOT Err_Now THEN Alm_Latched := FALSE; END_IF;
```

Kết quả:
- Lỗi chớp qua rồi hết vẫn được giữ lại → HMI luôn cho biết **vì sao máy dừng**.
- Giữ nút Reset khi lỗi còn tồn tại **không** xóa được alarm.
- Có thể làm thêm bit "có alarm xóa được": OR của (bit chốt AND NOT bit tức thời) của mọi alarm, để HMI báo người vận hành rằng nhấn Reset lúc này có tác dụng.

### Gom alarm và hiển thị
- OR mọi bit chốt thành **lỗi tổng** của máy; lỗi tổng chặn trình tự (chặn xung dịch, chặn chuyển bước) và chặn chuyển sang tự động.
- Đóng gói alarm vào **word** để gửi lên HMI: mỗi bit một alarm, HMI hiện chữ theo bit.
- Đèn tháp, còi: ví dụ đỏ khi có lỗi, còi kêu một khoảng thời gian rồi tắt.

### Đừng báo động mọi thứ
Wikipedia (alarm management) nêu vấn đề lớn nhất là **alarm flood**: quá nhiều alarm cùng nổ khi có sự cố, người vận hành không biết bắt đầu từ đâu. Nguyên nhân là đặt alarm quá dễ, nên người ta đặt alarm cho mọi thứ theo thói quen. Các tiêu chuẩn về quản lý alarm gồm ISA-18.2, EEMUA 191, NAMUR NA 102.

Với máy: chỉ đặt alarm khi người vận hành **phải làm gì đó**; mỗi alarm ghi rõ nguyên nhân và vị trí ("Xi lanh kẹp: quá thời gian đi ra", không chỉ "Lỗi xi lanh").

## Ví dụ trên máy thực tế
**Alarm trên Omron NJ/NX:**
- Đăng ký lỗi trong bảng Event Setting, gọi lệnh **SetAlarm** với mã sự kiện → lỗi được ghi vào nhật ký sự kiện, biến hệ thống `_AlarmFlag` bật.
- Có 8 mức lỗi người dùng (User fault Level 1–8) và mức thông tin (dùng lệnh SetInfo).
- Lỗi người dùng không tự xóa khi đổi chế độ vận hành; xem lại trên Sysmac Studio, bằng lệnh hoặc trên HMI.

Kết hợp: logic chốt hai tầng quyết định máy dừng hay chạy; SetAlarm ghi lại lịch sử để tra cứu sau.

## Lưu ý theo hãng
- **Omron NJ/NX:** SetAlarm, SetInfo, nhật ký sự kiện (W501).
- Với PLC khác, tra manual xem có chức năng nhật ký sự kiện không; nếu không có, lịch sử alarm thường làm ở HMI (học ở T3).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
