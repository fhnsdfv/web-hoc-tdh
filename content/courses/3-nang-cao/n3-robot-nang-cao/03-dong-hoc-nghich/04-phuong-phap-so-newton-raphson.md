---
title: "Phương pháp số Newton–Raphson"
sources: [lynch-park-modern-robotics, abb-rapid-reference, ur-script-manual]
terms: [inverse-kinematics, numerical-solution, newton-raphson, jacobian, initial-guess, pseudo-inverse]
verified: false
---

## Mục tiêu bài học
- Biết khi nào phải giải động học nghịch bằng phương pháp số.
- Hiểu vòng lặp Newton–Raphson dùng Jacobian.
- Thấy được điểm xuất phát quyết định hội tụ về nghiệm nào, và có hội tụ hay không.

## Lý thuyết

### Khi nào cần phương pháp số
Lời giải dạng đóng (giải tích) chỉ có với một số kết cấu đặc biệt như cổ tay cầu (bài 3.3). Các trường hợp sau phải giải bằng phương pháp số:
- Robot có kết cấu không tìm được lời giải dạng đóng.
- Robot 7 trục.
- Robot đã hiệu chuẩn, có các trục hơi lệch khỏi thiết kế (chương 7).

Bài giảng của ĐH Hamburg chia lời giải thành hai nhóm:
- **Dạng đóng:** lời giải đại số hoặc hình học, chính xác nhưng phải làm riêng cho từng robot.
- **Dạng số:** phương pháp lặp, dùng chung cho mọi robot.

Lynch & Park dùng phương pháp Newton–Raphson cho nhóm thứ hai.

### Ý tưởng một chiều
Cần tìm θ sao cho f(θ) = x_d. Các bước:
1. Đoán một điểm xuất phát θ0.
2. Kẻ tiếp tuyến của đường cong f tại θ0.
3. Lấy giao điểm của tiếp tuyến với đường x_d làm điểm mới θ1.
4. Lặp lại từ bước 2.

Nếu θ0 đủ gần nghiệm, vòng lặp hội tụ rất nhanh.

![Một bước Newton–Raphson trong trường hợp một chiều](../images/n3-newton-raphson.svg)

### Với robot nhiều khớp
Đạo hàm f′ trở thành **ma trận Jacobian J** (chương 4). Vòng lặp như sau:
1. Tính sai số e = x_d − f(θ_i), tức là tư thế cần tới trừ tư thế tính bằng động học thuận.
2. Nếu ‖e‖ nhỏ hơn dung sai thì dừng.
3. Cập nhật **θ_(i+1) = θ_i + J⁺(θ_i) · e**.
4. Quay lại bước 1.

**J⁺ là ma trận giả nghịch đảo.** Nó bằng J⁻¹ khi J vuông và khả nghịch. Nó vẫn dùng được khi robot thừa bậc tự do (J không vuông) hoặc gần điểm kỳ dị. Sách Lynch & Park có sẵn hàm `IKinSpace` và `IKinBody` cài đặt đúng thuật toán này.

### Ưu và nhược
| Ưu | Nhược |
|---|---|
| Dùng được cho mọi robot, chỉ cần động học thuận và Jacobian | Mỗi lần chỉ cho **một** nghiệm, là nghiệm gần điểm xuất phát |
| Hội tụ rất nhanh khi điểm xuất phát tốt | Điểm xuất phát xấu (ví dụ gần điểm kỳ dị) thì hội tụ chậm, nhảy sang nghiệm khác, hoặc không hội tụ |

## Ví dụ trên máy thực tế
Dùng lại tay máy phẳng ở bài 3.2 (L1 = 400 mm, L2 = 300 mm), điểm cần tới (346,4; 500) mm. Cho chạy vòng lặp từ 3 điểm xuất phát khác nhau:

| Điểm xuất phát (θ1, θ2) | Số vòng lặp | Hội tụ về |
|---|---|---|
| (20°, 70°) | 3 | (30°, 60°): khuỷu dưới |
| (90°, −90°) | 3 | (80,57°, −60°): khuỷu trên |
| (0°, 0°): tay duỗi thẳng, đúng điểm kỳ dị | 6 | (30°, 60°), nhưng giữa chừng nhảy tới (−11°, 151°) |

Kết luận thực tế:
- Bộ điều khiển dùng **vị trí khớp hiện tại** làm điểm xuất phát. Vì vậy nó tự nhiên chọn nghiệm gần nhất, robot ít phải quay khớp nhất.
- Nên tránh xuất phát từ tư thế kỳ dị, như tay duỗi thẳng.

## Lưu ý theo hãng
- **ABB:** manual RAPID ghi rằng một số loại robot dùng phương pháp số lặp để tính góc khớp. Với các robot này, dữ liệu cấu hình `confdata` được dùng làm giá trị khởi đầu tốt cho vòng lặp.
- **Universal Robots:** `get_inverse_kin(x, qnear, maxPositionError, maxOrientationError)` có tham số sai số vị trí và sai số hướng cho phép. Đây là dung sai dừng vòng lặp. `qnear` quyết định nghiệm trả về là nghiệm gần bộ góc nào.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
