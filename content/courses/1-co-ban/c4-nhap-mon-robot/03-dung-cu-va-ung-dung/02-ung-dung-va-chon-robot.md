---
title: "Ứng dụng và cách chọn robot"
sources: [wiki-industrial-robot, ifr-industrial-robots, iso-9283, wiki-delta-robot, wiki-scara, abb-irb120-product-manual]
terms: [payload, reach, repeatability, absolute-accuracy, arc-welding, palletizing, pick-and-place, cycle-time]
verified: false
---

## Mục tiêu bài học
- Biết các ứng dụng phổ biến của robot công nghiệp.
- Hiểu các thông số chính khi chọn robot: số trục, tải trọng, tầm với, độ lặp lại, tốc độ.
- Chọn được loại robot phù hợp cho gắp đặt, hàn, lắp ráp.

## Lý thuyết

### Ứng dụng
Wikipedia liệt kê các ứng dụng điển hình: **hàn, sơn, lắp ráp, tháo rời, gắp đặt linh kiện lên bo mạch, đóng gói và dán nhãn, xếp pallet, kiểm tra và thử nghiệm sản phẩm**, làm việc bền bỉ, nhanh, chính xác. IFR thống kê robot lắp mới theo lĩnh vực ứng dụng, ngành và loại robot.

### Các thông số khi chọn
| Thông số | Ý nghĩa | Lưu ý |
|---|---|---|
| **Số trục** | Robot điều khiển được bao nhiêu chuyển động | Cần hướng dụng cụ bất kỳ → 6 trục; gắp đặt trên mặt phẳng → SCARA, delta có thể đủ |
| **Tải trọng** | Khối lượng lớn nhất mang ở mặt bích | Tính cả tay kẹp, vật, và vị trí trọng tâm |
| **Tầm với** | Khoảng cách xa nhất cổ tay hoặc mặt bích đi tới được | Xem cả hình vùng làm việc, không chỉ con số lớn nhất |
| **Độ lặp lại** | Quay lại cùng một điểm đã dạy chính xác tới đâu | Định nghĩa và cách đo theo ISO 9283 |
| **Độ chính xác tuyệt đối** | Đi tới một tọa độ tính toán chính xác tới đâu | Quan trọng khi lập trình offline (khóa N3) |
| **Tốc độ, chu kỳ** | Làm một chu trình mất bao lâu | Tính theo đường đi thật, gia tốc, tải |

Độ lặp lại và độ chính xác tuyệt đối khác nhau: robot có thể quay lại điểm đã dạy rất chuẩn (độ lặp lại tốt) nhưng đi tới một tọa độ tính sẵn thì lệch hơn (độ chính xác kém hơn). Cách đo cả hai đại lượng được ISO 9283 quy định (khóa N3, chương 7).

![Chọn loại robot theo ứng dụng](../images/c4-chon-robot.svg)

### Chọn loại theo ứng dụng
| Ứng dụng | Loại thường hợp | Lý do (từ chương 2) |
|---|---|---|
| Hàn hồ quang, sơn | Khớp nối 6 trục | Cần điều khiển cả vị trí và hướng dụng cụ |
| Lắp ráp nhỏ từ trên xuống | SCARA | Cứng theo Z, mềm X–Y |
| Gắp vật nhẹ rất nhanh | Delta | Tay nhẹ, quán tính nhỏ |
| Cấp phôi nặng cho dãy máy | Gantry | Tải nặng, chạy dọc nhiều máy |
| Cấp phôi cho máy đúc, ép nhựa | Khớp nối | Wikipedia nêu đây là ứng dụng phổ biến |

## Ví dụ trên máy thực tế
**Chọn robot gắp hộp từ băng tải bỏ vào thùng:**
- Hộp 2 kg, tay kẹp hút 1,5 kg → tải ≥ 3,5 kg, cộng dự phòng và xét trọng tâm.
- Khoảng cách từ băng tải tới thùng xa nhất 900 mm → tầm với phải đủ, xem cả vùng làm việc theo chiều cao.
- Chỉ cần lấy từ trên xuống, xoay hộp quanh trục đứng → SCARA hoặc robot 4 trục có thể đủ; nếu thùng nghiêng hoặc cần đặt hộp nghiêng thì chọn 6 trục.
- Yêu cầu 20 hộp/phút → kiểm tra chu kỳ bằng phần mềm mô phỏng của hãng trước khi chốt.

## Lưu ý theo hãng
- Bảng thông số của hãng thường ghi tải trọng, tầm với, độ lặp lại (đo theo ISO 9283) và biểu đồ tải theo vị trí trọng tâm. Đọc cả biểu đồ tải, không chỉ con số tải trọng lớn nhất.
- **ABB IRB 120:** manual sản phẩm ghi biểu đồ tải và các tải phụ cho phép nằm trong tài liệu đặc tả sản phẩm, và **tải phải được khai báo trong phần mềm**. Khai báo sai tải có thể làm robot dừng khi đang chạy hoặc hư hỏng nặng.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
