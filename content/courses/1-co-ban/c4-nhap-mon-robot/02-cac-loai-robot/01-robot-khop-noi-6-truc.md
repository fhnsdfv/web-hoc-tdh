---
title: "Robot khớp nối 6 trục"
sources: [ifr-industrial-robots, wiki-industrial-robot, lynch-park-modern-robotics, abb-irb120-product-manual]
terms: [articulated-robot, revolute-joint, degree-of-freedom, spherical-wrist, workspace, reach]
verified: false
---

## Mục tiêu bài học
- Nhận ra robot khớp nối và cách đánh số trục của robot 6 trục.
- Hiểu vai trò của 3 trục chính và 3 trục cổ tay.
- Biết ưu, nhược điểm và ứng dụng tiêu biểu của robot 6 trục.

## Lý thuyết

### Robot khớp nối
IFR phân loại theo cấu trúc cơ khí: **robot khớp nối** là tay máy có **ba khớp quay trở lên**. Robot 6 trục là dạng phổ biến nhất: cả 6 khớp đều quay.

Wikipedia ghi một trong những robot khớp nối đầu tiên có sáu trục dẫn động điện cơ là FAMULUS của KUKA (1973).

### 6 trục làm gì
| Trục | Vị trí | Vai trò chính |
|---|---|---|
| 1 | Đế | Xoay cả tay máy quanh trục đứng |
| 2 | Vai | Nâng hạ cánh tay trên |
| 3 | Khuỷu | Gập duỗi cánh tay dưới |
| 4, 5, 6 | Cổ tay | Xoay, gập, xoay mặt bích: quyết định **hướng** của dụng cụ |

Ba trục đầu chủ yếu đưa cổ tay tới **vị trí** cần thiết, ba trục cổ tay chỉnh **hướng** của dụng cụ. Với nhiều robot, ba trục cổ tay giao nhau tại một điểm (cổ tay cầu), giúp việc tính toán đơn giản hơn (khóa N3).

![Robot khớp nối 6 trục: ba trục chính và ba trục cổ tay](../images/c4-robot-6-truc.svg)

### Điều khiển theo tọa độ
Người lập trình thường muốn ra lệnh "đi thẳng tới điểm X, Y, Z". Wikipedia giải thích: với tay máy khớp nối, tủ điều khiển phải **đổi tọa độ Descartes sang góc khớp**, gọi là phép biến đổi Descartes (động học nghịch). Việc này có thể phải tính lặp với robot nhiều trục (khóa N3).

### Điểm mạnh và điểm cần lưu ý
- **Điểm mạnh:** đặt được dụng cụ ở vị trí và hướng bất kỳ trong vùng làm việc, nên rất đa năng. Ứng dụng điển hình theo Wikipedia: hàn, sơn, lắp ráp, cấp phôi cho máy đúc, máy ép nhựa, máy đùn.
- **Cần lưu ý:** điều khiển phức tạp hơn robot có các trục thẳng, vì phải đổi tọa độ sang góc khớp, và có những tư thế đặc biệt (điểm kỳ dị) mà robot không đi thẳng qua được (khóa N3).

## Ví dụ trên máy thực tế
**Robot hàn hồ quang:** mỏ hàn phải nghiêng đúng góc so với mối hàn khi đi dọc đường hàn cong. Robot 6 trục làm được vì nó điều khiển cả vị trí lẫn hướng của mỏ hàn.

**Robot nhỏ cấp phôi:** tay máy nhỏ, tải trọng vài kg (ví dụ dòng ABB IRB 120) gắp chi tiết nhỏ từ khay vào máy gia công.

## Lưu ý theo hãng
- Mỗi hãng đánh số và đặt chiều dương cho các trục theo quy ước riêng; tra manual sản phẩm của tay máy (ví dụ manual IRB 120 có hình vẽ vùng làm việc và chiều các trục).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
