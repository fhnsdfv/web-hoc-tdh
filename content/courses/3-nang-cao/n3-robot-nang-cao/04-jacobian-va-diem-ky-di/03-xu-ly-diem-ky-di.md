---
title: "Tránh và xử lý điểm kỳ dị khi lập trình"
sources: [ur-what-is-singularity, abb-rapid-reference, lynch-park-modern-robotics, uhh-intro-robotics]
terms: [singularity, wrist-singularity, interpolation, manipulability, redundancy]
verified: false
---

## Mục tiêu bài học
- Biết các cách tránh điểm kỳ dị ngay từ khâu bố trí cell và thiết kế dụng cụ.
- Chọn đúng kiểu chuyển động khi phải đi gần điểm kỳ dị.
- Biết chức năng xử lý kỳ dị của bộ điều khiển (ví dụ của ABB).

## Lý thuyết
Cách xử lý tốt nhất là **không để chương trình đi qua điểm kỳ dị**. Có 5 nhóm biện pháp, xếp từ sớm (khi thiết kế) đến muộn (khi chạy).

### 1. Bố trí cell
- Đặt các điểm làm việc trong vùng tầm với khuyến nghị. Không đặt quá xa (kỳ dị khuỷu) hoặc ngay trên, dưới đế (kỳ dị vai). Universal Robots khuyên rõ: tránh làm việc trong hoặc sát cột quanh trục đế.
- Có thể đổi cách lắp robot (lắp nghiêng, lắp lên vách, lắp treo ngược) để vùng kỳ dị nằm ngoài khu vực làm việc.

### 2. Thiết kế dụng cụ
- **Gá dụng cụ nghiêng** một góc so với mặt bích. Khi đó dụng cụ chĩa theo phương cần thiết mà cổ tay vẫn gập (θ5 khác 0), tránh kỳ dị cổ tay. Universal Robots gợi ý đúng cách này: lệch hướng dụng cụ để dụng cụ chĩa ngang được mà không rơi vào tình trạng thẳng hàng của cổ tay.
- Cân nhắc dụng cụ có thêm trục xoay riêng nếu việc cần xoay nhiều vòng.

![Gá dụng cụ nghiêng để tránh kỳ dị cổ tay](../images/n3-dung-cu-ga-nghieng.svg)

### 3. Chọn kiểu chuyển động
- **Đoạn nào không bắt buộc đi thẳng thì dùng chuyển động khớp** (MoveJ). Chuyển động khớp không phải đổi tọa độ qua động học nghịch nên không bị ảnh hưởng bởi điểm kỳ dị. Đây là khuyến nghị của Universal Robots.
- **Đoạn bắt buộc đi thẳng** (hàn, dán keo, cắt): kiểm tra trước trong mô phỏng xem góc trục 5 và khoảng cách tới trục 1 có đủ xa vùng kỳ dị không.

### 4. Đo khoảng cách tới điểm kỳ dị
Lynch & Park dùng elip độ linh hoạt để đo mức gần điểm kỳ dị. Tỉ số giữa trục dài nhất và trục ngắn nhất của elip càng gần 1 thì robot càng xa điểm kỳ dị.

Phần mềm mô phỏng và lập trình offline dùng các chỉ số kiểu này để cảnh báo trước. Khi tự viết phần mềm, có thể kiểm tra:
- |θ5| nhỏ hơn một ngưỡng (ví dụ vài độ).
- Khoảng cách từ tâm cổ tay tới trục 1 quá nhỏ.

### 5. Dùng chức năng của bộ điều khiển hoặc robot thừa bậc tự do
- **Bộ điều khiển:** nhiều hãng cho phép nới yêu cầu về hướng dụng cụ khi đi qua vùng kỳ dị (xem lưu ý theo hãng).
- **Robot 7 trục:** có bậc tự do thừa. Bài giảng của ĐH Hamburg dùng ma trận giả nghịch đảo J⁺ để phân bổ chuyển động cho các khớp. Nhờ vậy robot có thể đổi tư thế khuỷu để tránh kỳ dị mà TCP vẫn đi đúng đường.

## Ví dụ trên máy thực tế
Một cell dán keo viền cửa kính có robot báo lỗi giữa đường:
- **Nguyên nhân:** đường keo đi ngang trước robot, vòi keo chĩa theo phương cẳng tay, trục 5 đi qua 0.
- **Cách xử lý 1:** gá vòi keo nghiêng 30° so với mặt bích, dạy lại hướng. Trục 5 giữ quanh 30°, robot chạy hết đường không lỗi.
- **Cách xử lý 2:** dời đồ gá ra xa thêm 150 mm và xoay 20° quanh trục đứng, để đường keo không cắt ngang vùng có θ5 ≈ 0.
- **Các đoạn chạy không** (về vị trí chờ, sang đầu đường keo) đổi từ chuyển động thẳng sang chuyển động khớp, vừa nhanh hơn vừa không bị kỳ dị.

## Lưu ý theo hãng
- **ABB:** lệnh `SingArea` chọn cách nội suy gần điểm kỳ dị:
  - `SingArea \Wrist;` cho phép hướng dụng cụ lệch một chút để đi qua điểm kỳ dị (trục 4 và 6 thẳng hàng).
  - `SingArea \LockAxis4;` khóa trục 4 ở 0° hoặc ±180° để tránh vấn đề khi trục 5 gần 0. Điểm đích nếu không được dạy với trục 4 ở các góc đó sẽ đạt được với hướng dụng cụ khác đi. Nếu trục 4 lúc bắt đầu lệch hơn 2° so với góc khóa, chuyển động đầu tiên chạy như `\Wrist`.
  - `SingArea \Off;` không cho hướng dụng cụ lệch. Khi đi qua điểm kỳ dị, một hoặc nhiều trục có thể quay quét, làm giảm tốc độ TCP.
- **Universal Robots:** bài viết hướng dẫn của UR khuyên dùng MoveJ với tùy chọn "Use joint angles" thay cho MoveL khi phải làm việc gần cột quanh trục đế.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
