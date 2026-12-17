---
title: "Bài toán động học nghịch: số nghiệm và cấu hình robot"
sources: [lynch-park-modern-robotics, uhh-intro-robotics, abb-rapid-reference, ur-script-manual]
terms: [inverse-kinematics, robot-configuration, workspace, singularity]
verified: false
---

## Mục tiêu bài học
- Hiểu bài toán động học nghịch và vì sao nó khó hơn động học thuận.
- Biết các trường hợp: vô nghiệm, hữu hạn nghiệm, vô số nghiệm.
- Hiểu khái niệm cấu hình robot và cách bộ điều khiển chọn nghiệm.

## Lý thuyết

### Bài toán
**Động học nghịch:** biết tư thế T cần đạt của dụng cụ, tìm bộ góc khớp θ sao cho động học thuận cho ra đúng T.

Động học thuận luôn có đúng một đáp án. Động học nghịch thì khác: phải giải một hệ phương trình lượng giác phi tuyến, có thể **không có nghiệm, có vài nghiệm, hoặc có vô số nghiệm**.

### Số nghiệm
- **Không có nghiệm:**
  - Điểm nằm ngoài vùng làm việc.
  - Hoặc robot tới được vị trí đó nhưng không với được hướng yêu cầu (điểm nằm trong vùng với tới được nhưng ngoài vùng khéo léo).
- **Hữu hạn nghiệm:**
  - **Tay máy phẳng 2 khâu** có 2 nghiệm (khuỷu trên, khuỷu dưới) khi điểm nằm trong vành khuyên làm việc, và 1 nghiệm khi điểm nằm đúng trên biên.
  - **Robot 6 trục kiểu PUMA** (có độ lệch vai) có 4 nghiệm cho bài toán vị trí: vai trái hoặc phải, khuỷu trên hoặc dưới. Mỗi nghiệm đó lại có 2 cách đặt cổ tay (trục 5 dương hoặc âm), tổng cộng 8 cấu hình.
  - **Robot 6 khớp quay tổng quát** có tối đa 16 nghiệm. Kết quả này được Lee & Liang và Raghavan & Roth chứng minh.
- **Vô số nghiệm:**
  - **Robot thừa bậc tự do** (7 trục).
  - **Robot đang ở điểm kỳ dị.** Ví dụ trục 4 và trục 6 thẳng hàng: chỉ tổng θ4 + θ6 được xác định, còn chia cho từng khớp thế nào cũng được.

Ngoài ra, khớp quay được hơn một vòng thì θ và θ ± 360° cho cùng một tư thế, sinh thêm nghiệm.

### Cấu hình robot
Mỗi nhánh nghiệm gọi là một **cấu hình** của robot. Với robot 6 trục, cấu hình là tổ hợp của 3 lựa chọn:
- **Vai:** tâm cổ tay nằm phía trước hay phía sau trục 1.
- **Khuỷu:** khuỷu ở trên hay ở dưới.
- **Cổ tay:** trục 5 dương hay âm (cổ tay "lật" hay "không lật").

![Hai cấu hình khuỷu trên và khuỷu dưới cùng tới một điểm](../images/n3-khuyu-tren-duoi.svg)

Ranh giới giữa các cấu hình chính là các **điểm kỳ dị** (chương 4). Vì vậy robot không thể đổi cấu hình giữa chừng một đường thẳng mà không đi qua điểm kỳ dị.

Bộ điều khiển chọn nghiệm theo một trong hai cách:
1. **Theo dữ liệu cấu hình lưu kèm điểm** khi dạy điểm.
2. **Theo nghiệm gần góc khớp hiện tại nhất,** tức là chọn đường đi ít phải quay khớp nhất.

## Ví dụ trên máy thực tế
- **Khi dạy điểm bằng teach pendant,** robot lưu luôn cấu hình hiện tại. Nếu sau đó sửa tọa độ bằng tay, hoặc nạp điểm từ phần mềm offline mà cấu hình không khớp:
  - Robot có thể dừng và báo lỗi cấu hình.
  - Hoặc robot chạy tới đúng tư thế nhưng bằng tư thế khớp rất khác: cổ tay xoay 180°, kéo căng cáp và ống khí của dụng cụ.
- **Khi tạo lưới điểm trên pallet bằng cách cộng offset,** cổ tay có thể nhảy sang nhánh nghiệm khác ở một vài ô. Cần chạy thử trong mô phỏng hoặc chạy chậm để phát hiện (chương 6).

## Lưu ý theo hãng
- **ABB:**
  - Cấu hình ghi bằng `confdata [cf1, cf4, cf6, cfx]`.
    - `cf1`, `cf4`, `cf6` là góc phần tư của trục 1, 4, 6. Giá trị 0 ứng với khoảng 0°…90°, 1 ứng với 90°…180°, −1 ứng với 0°…−90°, cứ thế tiếp tục.
    - `cfx` (0–7) chọn 1 trong 8 cấu hình, theo 3 tiêu chí: tâm cổ tay trước hay sau trục 1, trước hay sau cánh tay dưới, trục 5 dương hay âm.
  - `ConfJ \On`: robot chạy MoveJ tới đúng cấu hình đã lập trình.
  - `ConfJ \Off`: robot giữ cấu hình trục chính hiện tại và chọn cách đặt cổ tay gần nhất.
  - `ConfL \On`: khi chạy thẳng, robot kiểm tra để trục 1, 4, 6 không quay quá 180° và cfx không đổi. Nếu không đạt được cấu hình đã lập trình thì dừng chương trình.
- **Universal Robots:**
  - `get_inverse_kin(x, qnear)` trả về nghiệm gần bộ góc `qnear` nhất. Nếu không có `qnear`, hàm trả về nghiệm gần vị trí khớp hiện tại nhất.
  - `get_inverse_kin_has_solution()` kiểm tra xem tư thế có nghiệm hay không.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
