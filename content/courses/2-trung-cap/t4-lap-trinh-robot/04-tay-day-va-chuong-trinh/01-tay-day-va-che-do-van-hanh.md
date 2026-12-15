---
title: "Tay dạy và chế độ vận hành"
sources: [wiki-teach-pendant, abb-s4cplus-spec, robodk-general]
terms: [teach-pendant, enabling-device, manual-reduced-speed, emergency-stop, robot-target]
verified: false
---

## Mục tiêu bài học
- Biết các phần chính của tay dạy và chức năng an toàn trên đó.
- Phân biệt chế độ tay và chế độ tự động.
- Biết quy trình dạy điểm cơ bản.

## Lý thuyết

### Tay dạy
Tay dạy (teach pendant) là thiết bị cầm tay để điều khiển robot từ xa: có màn hình, phím hoặc cần điều khiển, **nút dừng khẩn cấp** và **nút cho phép** (khóa C4, Wikipedia).

### Chế độ vận hành (ABB S4Cplus)
| Chế độ | Đặc điểm |
|---|---|
| **Tay, giảm tốc** | Tốc độ TCP tối đa **250 mm/s**; robot chỉ chạy khi giữ **nút cho phép 3 vị trí** ở vị trí giữa |
| **Tự động** | Chạy chương trình với tốc độ lập trình; người phải ở ngoài vùng bảo vệ, cửa an toàn đóng |

Nút cho phép 3 vị trí (tài liệu ABB): mọi chuyển động của robot dừng khi nút bị **ấn hết** hoặc **nhả hoàn toàn**; chỉ ở vị trí giữa robot mới chạy. ABB ghi cách này giúp vận hành robot an toàn hơn.

### Dạy điểm
1. Chọn **dụng cụ** và **hệ tọa độ phôi** đúng trước khi dạy.
2. JOG robot (theo khớp, theo base, theo tool hoặc theo hệ phôi) tới vị trí mong muốn.
3. Lưu vị trí vào biến điểm (ABB `robtarget`).
4. Chạy thử từng bước ở chế độ tay, tốc độ thấp.

JOG theo hệ tọa độ dụng cụ rất tiện khi đưa tay gắp xuống thẳng theo hướng của chính nó; JOG theo hệ phôi tiện khi chỉnh dọc cạnh đồ gá.

![Tay dạy: màn hình, cần JOG, nút dừng khẩn, nút cho phép 3 vị trí](../images/t4-tay-day.svg)

### Dạy điểm hay lập trình offline
- **Dạy điểm trực tiếp:** chính xác theo độ lặp lại (chương 1), nhưng robot phải dừng sản xuất trong lúc dạy.
- **Lập trình offline** (RoboDK…): soạn và mô phỏng trên máy tính, rồi tải xuống; phải hiệu chuẩn tốt (khóa N3). Thường kết hợp: lập trình offline, rồi chỉnh vài điểm trên robot.

## Ví dụ trên máy thực tế
**Dạy điểm đặt mới khi đổi thùng:**
- Chuyển chế độ tay, mang tay dạy vào cell (cửa mở, robot giảm tốc 250 mm/s).
- Chọn `tGripper`, `wobjBox`; JOG theo hệ phôi tới điểm đặt; giữ nút cho phép trong lúc JOG; lưu điểm.
- Chạy thử chậm từng bước; ra khỏi cell, đóng cửa, chuyển tự động.

## Lưu ý theo hãng
- Giá trị 250 mm/s và cơ chế nút cho phép lấy theo tài liệu ABB S4Cplus, phù hợp yêu cầu an toàn cho robot công nghiệp; hãng khác tra manual an toàn của hãng (khóa C4, N5).
- Tên chế độ và khóa chuyển chế độ khác nhau theo hãng.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
