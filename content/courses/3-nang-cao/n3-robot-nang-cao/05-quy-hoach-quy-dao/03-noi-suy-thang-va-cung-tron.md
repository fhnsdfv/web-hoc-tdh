---
title: "Nội suy đường thẳng và cung tròn"
sources: [lynch-park-modern-robotics, uhh-intro-robotics, abb-rapid-reference, ur-script-manual, ur-what-is-singularity]
terms: [linear-interpolation, circular-interpolation, interpolation, singularity]
verified: false
---

## Mục tiêu bài học
- Hiểu bộ điều khiển nội suy vị trí và hướng của TCP như thế nào.
- Biết cách xác định một cung tròn bằng 3 điểm.
- Nhận biết các lỗi hay gặp khi chạy thẳng và chạy tròn.

## Lý thuyết

### Nội suy là gì
Chương trình chỉ chứa vài điểm. Bộ điều khiển phải tự sinh ra hàng trăm tư thế trung gian mỗi giây giữa các điểm đó. Việc này gọi là **nội suy**. Ở mỗi chu kỳ nội suy, bộ điều khiển làm 3 việc:
1. Tính tư thế TCP tiếp theo trên đường đi, theo quy luật thời gian (bài 5.2).
2. Giải động học nghịch ra góc khớp (chương 3).
3. Gửi góc khớp xuống các servo.

### Nội suy đường thẳng
- **Vị trí:** p(s) = p_đầu + s·(p_cuối − p_đầu).
- **Hướng:** không thể nội suy từng số của ma trận quay, vì ma trận ở giữa sẽ không còn là ma trận quay. Lynch & Park đưa ra hai cách:
  - Quay đều quanh **một trục cố định** từ hướng đầu tới hướng cuối (dùng biểu diễn trục–góc), trong khi vị trí đi thẳng.
  - Đi theo **chuyển động vít**: quay quanh và trượt dọc một trục vít cố định. Khi đó cả vị trí lẫn hướng cùng thay đổi đều.

Dù dùng cách nào, hướng cũng thay đổi đều theo s. Không nên nội suy góc Euler vì dễ gặp khóa gimbal (bài 1.2).

### Nội suy cung tròn
![Cung tròn xác định bởi 3 điểm](../images/n3-noi-suy-cung-tron.svg)

Ba điểm không thẳng hàng (điểm đầu, điểm trung gian, điểm cuối) xác định đúng một đường tròn. Bộ điều khiển làm 3 bước:
1. Tính tâm và bán kính của đường tròn.
2. Nội suy góc quay quanh tâm.
3. Giữ hướng dụng cụ theo một trong hai cách: cố định so với tiếp tuyến của cung, hoặc nội suy từ hướng đầu tới hướng cuối.

### Lỗi hay gặp
Đây chính là ba khó khăn của chuyển động Đề-các ở bài 5.1:
- **Điểm giữa đường ra ngoài vùng làm việc**, dù hai đầu tới được. Robot báo lỗi khi đang chạy.
- **Đường đi qua gần điểm kỳ dị:** khớp quay quá nhanh, robot giảm tốc hoặc dừng (chương 4).
- **Đổi cấu hình:** điểm đầu và điểm cuối được dạy ở hai cấu hình khác nhau.
- **Riêng với cung tròn:** điểm trung gian quá gần điểm đầu hoặc điểm cuối làm tâm tính ra kém chính xác. Ba điểm gần thẳng hàng thì bán kính tính ra rất lớn và không ổn định.

## Ví dụ trên máy thực tế
Robot dán keo quanh một nắp hộp chữ nhật có 4 góc bo tròn R20:
- Mỗi cạnh thẳng viết bằng 1 lệnh nội suy thẳng.
- Mỗi góc bo viết bằng 1 lệnh nội suy cung tròn. Điểm trung gian đặt ở giữa cung (cách đều hai đầu), không đặt sát điểm đầu.
- Hướng vòi keo giữ cố định so với tiếp tuyến, để vòi luôn nghiêng đều về phía sau so với chiều đi.
- Chạy thử ở tốc độ thấp và theo dõi góc trục 5. Nếu trục 5 đi gần 0° ở góc nào thì gá lại vòi keo hoặc xoay lại đồ gá (bài 4.3).

## Lưu ý theo hãng
- **ABB:** `MoveC p1, p2, v500, z30, tool2;` đi theo cung tròn từ điểm hiện tại, qua điểm trung gian `p1`, tới `p2`. Trong khi chạy, hướng dụng cụ thường giữ không đổi so với đường tròn.
- **Universal Robots:**
  - `movec(pose_via, pose_to, a, v, r, mode)`: với `mode = 1`, hướng được giữ cố định so với tiếp tuyến của cung.
  - `movep` chạy với tốc độ dụng cụ không đổi, các góc được nối bằng cung tròn. Hay dùng cho dán keo và hàn.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
