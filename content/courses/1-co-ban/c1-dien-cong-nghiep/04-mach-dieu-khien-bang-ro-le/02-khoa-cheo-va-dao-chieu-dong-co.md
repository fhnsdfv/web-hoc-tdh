---
title: "Khóa chéo và mạch đảo chiều động cơ"
sources: [kuphaldt-lia, siemens-3rt2-manual]
terms: [reversing, interlock, seal-in, contactor, short-circuit, utilization-category, three-phase]
verified: false
---

## Mục tiêu bài học
- Hiểu vì sao đảo hai pha thì động cơ ba pha quay ngược.
- Đọc được mạch đảo chiều dùng hai contactor, có tự giữ và khóa chéo.
- Biết vì sao cần cả khóa chéo điện lẫn khóa chéo cơ khí, và thời gian chuyển.

## Lý thuyết

### Đảo chiều quay
Đổi chỗ **hai pha bất kỳ** thì thứ tự pha đảo ngược, từ trường quay ngược chiều, động cơ quay ngược. Sách của Kuphaldt lấy ví dụ đổi L1 và L3:
- chiều thuận: L1 → T1, L2 → T2, L3 → T3;
- chiều ngược: L1 → T3, L2 → T2, L3 → T1.

Mạch đảo chiều dùng **hai contactor**: `-K1` (thuận) và `-K2` (ngược). Ở mạch động lực, `-K2` nối chéo L1 và L3.

![Mạch đảo chiều: động lực với hai contactor đổi L1–L3; điều khiển có tự giữ và khóa chéo](../images/c1-dao-chieu.svg)

### Khóa chéo điện
Nếu `-K1` và `-K2` cùng đóng thì L1 và L3 bị nối thẳng vào nhau: **ngắn mạch pha – pha**. Kuphaldt mô tả cách chặn:
- trong nhánh cuộn `-K1`, mắc nối tiếp một tiếp điểm phụ **thường đóng** của `-K2`;
- trong nhánh cuộn `-K2`, mắc nối tiếp một tiếp điểm phụ **thường đóng** của `-K1`.

Khi một contactor đang đóng, tiếp điểm thường đóng của nó đã mở, nên contactor kia không thể có điện. Mục đích của khóa chéo là **ngăn hai việc không được xảy ra cùng lúc**.

Mỗi chiều vẫn có nút Start riêng và tiếp điểm tự giữ riêng, mắc song song với nút Start của chiều đó.

### Khóa chéo cơ khí và thời gian chuyển
Khóa chéo điện chỉ làm việc khi mạch điều khiển được đấu đúng. Bộ đảo chiều lắp sẵn thường có thêm **khóa chéo cơ khí**: một cơ cấu gài giữa hai contactor để chúng không thể cùng đóng về mặt cơ khí, kể cả khi mạch điều khiển bị đấu sai.

Manual Siemens về bộ đảo chiều 3RA23:
- bộ lắp sẵn có cả khóa chéo điện và khóa chéo cơ khí;
- với cuộn hút xoay chiều, phải có **thời gian chuyển** 50 ms khi điện áp từ 500 V trở lên; từ 400 V trở lên thì nên có 30 ms;
- cuộn hút một chiều không cần thời gian chờ này;
- thời gian chuyển giúp contactor vừa cắt kịp dập hồ quang trước khi contactor kia đóng. ABB giải thích tương tự cho khoảng 50 ms ở mạch sao – tam giác (bài 3);
- đặc tính khởi động của mỗi chiều giống như khởi động trực tiếp.

### Đảo chiều khi đang chạy
Đảo chiều ngay khi động cơ đang quay (hãm ngược) làm dòng rất lớn. Theo bảng loại sử dụng ở chương 2, đây là loại **AC-4**, phải chọn contactor theo định mức AC-4. Nếu máy không cần hãm ngược, nên bấm Stop, chờ động cơ dừng hẳn rồi mới đảo chiều.

## Ví dụ trên máy thực tế
**Băng tải đảo chiều trả hàng về:**
- Nhấn "Thuận" `-S2`: `-K1` hút và tự giữ qua `-K1 13-14`. Tiếp điểm `-K1 21-22` mở ra, nên nhấn "Ngược" `-S3` lúc này không có tác dụng.
- Nhấn Stop `-S1`: `-K1` nhả, `-K1 21-22` đóng lại.
- Nhấn "Ngược" `-S3`: `-K2` hút, tự giữ qua `-K2 13-14`, khóa `-K1` bằng `-K2 21-22`.

**Kiểm tra khi lắp đặt:**
- chiều quay thực tế khớp với nút "Thuận" không; nếu ngược, đổi hai pha ở **đầu vào chung** chứ không đổi trong mạch đảo chiều;
- ngắt mạch động lực, cấp điện riêng cho mạch điều khiển, nhấn thử để xác nhận khóa chéo hoạt động: `-K1` đang hút thì `-K2` không hút được.

## Lưu ý theo hãng
- **Siemens 3RA23:** bộ đảo chiều dải 3 đến 37 kW (AC-3); cỡ S00/S0 rộng 90 mm, S2 rộng 120 mm. Khóa chéo cơ khí của cỡ S00/S0 không bán rời, chỉ có trong bộ lắp ráp.
- Khi dùng PLC, đừng chỉ khóa chéo bằng chương trình: vẫn giữ khóa chéo bằng tiếp điểm phụ và khóa cơ khí ở phần cứng, để vẫn an toàn khi chương trình hoặc đầu ra PLC bị lỗi.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
