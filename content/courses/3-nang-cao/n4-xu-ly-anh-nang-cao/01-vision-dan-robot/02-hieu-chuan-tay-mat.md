---
title: "Hiệu chuẩn tay – mắt"
sources: [wiki-hand-eye-calibration, wiki-camera-resectioning, robodk-general]
terms: [hand-eye-calibration, eye-in-hand, eye-to-hand, calibration-target, tool-center-point]
verified: false
---

## Mục tiêu bài học
- Hiểu bài toán hiệu chuẩn tay – mắt dưới dạng phương trình ma trận.
- Biết quy trình thu dữ liệu và kiểm tra kết quả.
- Nhận ra các nguồn sai số.

## Lý thuyết

### Bài toán
Wikipedia: **hiệu chuẩn tay – mắt** (còn gọi robot – cảm biến, robot – thế giới) là tìm biến đổi giữa **mặt bích robot và cảm biến** (camera, máy quét laser), hoặc giữa **đế robot và hệ tọa độ thế giới**.

Dạng tổng quát **AX = ZB**:
- **A:** phía robot, biết từ bộ điều khiển robot (tư thế, chuyển động của robot);
- **B:** phía camera, tính từ ảnh tấm mẫu (hiệu chuẩn ngoại, khóa T5);
- **X, Z:** hai biến đổi chưa biết.

Trường hợp đặc biệt được nghiên cứu nhiều là **X = Z**, dạng **AX = XB**. Phương trình AX = XB có vô số nghiệm nếu chỉ có một cặp; muốn tìm X cần **ít nhất hai cặp chuyển động** (A₁X = XB₁, A₂X = XB₂).

Phương pháp giải:
- **Tách rời:** giải phần quay trước, rồi phần tịnh tiến.
- **Lặp:** tối thiểu hóa ‖AX − XB‖ qua nhiều tư thế.

![Hiệu chuẩn tay – mắt: robot, camera, tấm mẫu và các biến đổi](../images/n4-tay-mat.svg)

### Quy trình (camera gắn trên robot)
1. **TCP, hiệu chuẩn nội camera xong trước** (khóa T4, T5).
2. Đặt **tấm mẫu cố định** trong vùng làm việc.
3. Robot đưa camera tới **nhiều tư thế** khác nhau (đổi cả vị trí và hướng); mỗi tư thế lưu tư thế robot và chụp ảnh tấm mẫu.
4. Phần mềm giải AX = XB → quan hệ camera – mặt bích.
5. **Kiểm tra:** robot đưa một mũi nhọn (TCP) chạm các điểm của tấm mẫu mà vision tính ra; đo sai lệch.

Với camera cố định, vai trò đổi lại: tấm mẫu gắn trên robot, camera đứng yên; kết quả là quan hệ camera – đế robot.

### Nguồn sai số
- Độ chính xác tuyệt đối của robot (khóa T4: robot lặp lại tốt nhưng chưa chắc chính xác).
- Sai số TCP, sai số hiệu chuẩn nội camera.
- Số tư thế thu dữ liệu quá ít hoặc quá giống nhau (một cặp chuyển động không đủ xác định X).
- Tấm mẫu không phẳng, bị dịch trong lúc thu.

## Ví dụ trên máy thực tế
**Robot gắp chi tiết trong thùng, camera trên cổ tay:**
- Thu 15 tư thế quanh tấm mẫu, xoay cổ tay khác nhau mỗi lần.
- Giải được quan hệ camera – mặt bích; kiểm tra bằng TCP chạm 5 điểm: sai lệch nằm trong dung sai gắp thì dùng.
- Đổi giá đỡ camera, va chạm làm lệch camera → phải hiệu chuẩn lại.

Số tư thế là ví dụ; số tối thiểu và yêu cầu tư thế theo phần mềm đang dùng.

## Lưu ý theo hãng
- Phần mềm vision, robot thường có trợ lý hiệu chuẩn tay – mắt với tấm mẫu riêng; dùng đúng loại tấm và quy trình của phần mềm đó.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
