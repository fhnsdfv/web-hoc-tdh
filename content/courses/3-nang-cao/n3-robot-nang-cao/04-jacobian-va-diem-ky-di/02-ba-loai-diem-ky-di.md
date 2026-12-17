---
title: "Điểm kỳ dị và 3 loại điểm kỳ dị của robot 6 trục"
sources: [lynch-park-modern-robotics, beckhoff-tf5240-singularities, ur-what-is-singularity, abb-rapid-reference]
terms: [singularity, wrist-singularity, elbow-singularity, shoulder-singularity, spherical-wrist, jacobian]
verified: false
---

## Mục tiêu bài học
- Hiểu điểm kỳ dị theo nghĩa toán học và theo hiện tượng trên robot thật.
- Nhận biết 3 loại điểm kỳ dị của robot 6 trục: cổ tay, khuỷu, vai.
- Giải thích vì sao gần điểm kỳ dị có khớp quay rất nhanh.

## Lý thuyết

### Định nghĩa
Lynch & Park định nghĩa: **điểm kỳ dị** là tư thế mà Jacobian J(θ) không còn đủ hạng (với robot 6 trục là det J = 0). Ý nghĩa vật lý gồm 3 điểm:
- Đầu công tác **mất khả năng di chuyển** tức thời theo ít nhất một hướng, dù các khớp quay thế nào.
- **Gần** điểm kỳ dị, muốn đi theo hướng "khó" đó với vận tốc bình thường thì θ̇ = J⁻¹·V trở nên rất lớn. Thực tế, một số khớp phải quay rất nhanh.
- Tại điểm kỳ dị, động học nghịch có **vô số nghiệm** (bài 3.1).

Lynch & Park liệt kê các trường hợp hình học gây kỳ dị, ví dụ:
- Hai trục khớp quay thẳng hàng.
- Ba trục khớp quay song song và cùng nằm trong một mặt phẳng.
- Bốn trục khớp quay cắt nhau tại một điểm.

### Ba loại điểm kỳ dị của robot 6 trục
Tài liệu Beckhoff (TF5240) chia làm 3 loại. Manual ABB cũng nói robot 6 trục có 3 điểm kỳ dị trong vùng làm việc.

![Ba loại điểm kỳ dị: cổ tay, khuỷu, vai](../images/n3-ba-loai-ky-di.svg)

| Loại | Khi nào xảy ra | Hiện tượng |
|---|---|---|
| **Cổ tay** | Góc trục 5 bằng 0: trục 4 và trục 6 thẳng hàng | Trục 4 và 6 quay rất nhanh, ngược chiều nhau |
| **Khuỷu** | Tâm cổ tay nằm trên đường thẳng qua trục vai và trục khuỷu (tay duỗi thẳng hoặc gập hẳn) | Không đi tiếp ra xa được, thường gặp ở mép vùng làm việc |
| **Vai** | Tâm cổ tay nằm trên trục 1. Nếu robot có độ lệch vai: tâm cổ tay nằm trên mặt trụ quanh trục 1, bán kính bằng độ lệch | Trục 1 và trục 4, 6 phải quay rất nhanh |

Liên hệ với các bài trước:
- Ba loại kỳ dị trùng với 3 ranh giới cấu hình ở bài 3.1. ABB dùng đúng 3 tiêu chí này để đánh số `cfx`: tâm cổ tay so với trục 1 (vai), so với cánh tay dưới (khuỷu), dấu của trục 5 (cổ tay).
- Kỳ dị khuỷu và kỳ dị vai trùng với giới hạn ngoài và giới hạn trong của vùng làm việc (bài 2.1).

### Vì sao chạy thẳng mới bị, chạy khớp thì không
- **Chuyển động khớp (MoveJ):** bộ điều khiển nội suy trực tiếp góc khớp, không cần tính θ̇ = J⁻¹·V. Đi qua điểm kỳ dị không có vấn đề gì.
- **Chuyển động thẳng, tròn (MoveL, MoveC):** TCP bị ép theo một đường hình học. Mỗi chu kỳ nội suy, bộ điều khiển phải giải động học nghịch. Gần điểm kỳ dị, khớp phải quay vượt giới hạn tốc độ, nên robot:
  - Hoặc giảm tốc độ TCP.
  - Hoặc dừng và báo lỗi.
  - Hoặc lệch khỏi đường đã lập trình.

## Ví dụ trên máy thực tế
- **Universal Robots** mô tả kỳ dị cổ tay riêng cho robot UR: các trục vai, khuỷu và cổ tay 1 cùng quay trong một mặt phẳng. Khi cổ tay 2 ở góc 0° hoặc 180°, chuyển động của nó cũng nằm trong mặt phẳng này, và tầm chuyển động của robot bị hạn chế ở bất kỳ vị trí nào trong vùng làm việc.
- **Hàn hoặc dán keo theo đường thẳng dài ngang qua trước mặt robot,** với mỏ hàn chĩa theo phương cẳng tay: trục 5 đi qua 0 giữa chừng. Trục 4 và 6 đột ngột quay nửa vòng, cáp dụng cụ bị xoắn, robot dừng báo lỗi.
- **Dời băng tải vào sát chân robot** để "đỡ xa": điểm gắp rơi vào cột quanh trục 1 (kỳ dị vai). Robot chạy thẳng tới đó bị giật hoặc báo lỗi tốc độ khớp.

## Lưu ý theo hãng
- **ABB:** `ConfL \On` kiểm tra để trục 1, 4, 6 không quay quá 180° trong một chuyển động thẳng. Đây là một cách phát hiện sớm việc đi qua điểm kỳ dị hoặc đổi cấu hình (manual RAPID, `confdata`).
- **Beckhoff (TF5240):** gọi tên 3 loại là wrist singularity, elbow singularity, shoulder singularity. Định nghĩa đúng như bảng trên.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
