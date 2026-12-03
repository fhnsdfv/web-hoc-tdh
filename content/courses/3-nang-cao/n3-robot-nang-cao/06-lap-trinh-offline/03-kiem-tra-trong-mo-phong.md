---
title: "Kiểm tra trong mô phỏng: tầm với, va chạm, thời gian chu kỳ"
sources: [robodk-robot-programs, robodk-collision-avoidance, robodk-tips, robodk-general, wiki-offline-programming, ur-offline-simulator]
terms: [simulation, reachability, robot-configuration, joint-limit, singularity, collision-detection, cycle-time]
verified: false
---

## Mục tiêu bài học
- Nắm những gì cần kiểm tra trong mô phỏng trước khi nạp chương trình xuống robot.
- Biết cách xử lý khi gặp lỗi tầm với, điểm kỳ dị, giới hạn khớp hoặc va chạm.
- Hiểu vì sao thời gian chu kỳ trong mô phỏng chỉ là ước lượng.

## Lý thuyết
Trước khi nạp chương trình xuống robot, cần chạy mô phỏng để kiểm tra:
- đường đi của robot;
- khả năng với tới;
- va chạm và gần va chạm;
- thời gian chu kỳ.

Các mục dưới đây đi lần lượt từng việc, lấy chức năng của RoboDK làm ví dụ.

### 1. Tầm với và cấu hình
- **Tầm với:** điểm phải nằm trong vùng làm việc và có nghiệm động học nghịch (chương 3). Điểm nằm ngoài vùng làm việc thì không có nghiệm.
- **Cấu hình:** cùng một tư thế dụng cụ có thể đạt được bằng nhiều cấu hình robot khác nhau. Chọn đúng cấu hình xuất phát giúp tránh điểm kỳ dị, giới hạn khớp và va chạm ở các đoạn sau.

Tài liệu RoboDK khuyên chọn điểm đầu tiên sao cho các khớp nằm gần giữa hành trình nhất có thể. Nhờ vậy, robot không chạm giới hạn trục khi đi các đoạn thẳng tiếp theo.

### 2. Điểm kỳ dị và giới hạn khớp trên đoạn đi thẳng
Đi khớp nội suy trực tiếp giá trị các khớp. Vì vậy, chỉ cần điểm đầu và điểm cuối nằm trong giới hạn khớp là cả quãng giữa cũng nằm trong giới hạn, và điểm kỳ dị không gây ảnh hưởng.

Đi thẳng thì khác: mọi điểm trên đoạn thẳng đều phải giải động học nghịch, nên đi thẳng dễ vướng điểm kỳ dị và giới hạn khớp. Hầu hết robot không đi thẳng xuyên qua điểm kỳ dị được (chương 4).

Ví dụ, RoboDK báo khớp 5 quá gần điểm kỳ dị (0°). Có hai cách xử lý:
- Nếu đoạn đó không bắt buộc phải thẳng, đổi thành đi khớp.
- Nếu bắt buộc phải thẳng, đổi điểm đích, TCP hoặc vị trí hệ tọa độ phôi để tránh điểm kỳ dị.

Lệnh kiểm tra đường đi của RoboDK (phím F5) duyệt cả chương trình rồi báo các lỗi như điểm kỳ dị hay giới hạn trục.

### 3. Va chạm
Phần mềm kiểm tra va chạm giữa các khâu robot, dụng cụ, phôi và đồ gá. Khi phát hiện va chạm, chuyển động mô phỏng dừng lại và các vật đang chạm nhau được tô đỏ.

Cần nắm mấy điểm sau:
- **Chọn cặp cần kiểm tra:** bản đồ va chạm (collision map) cho phép chọn những cặp vật nào cần kiểm tra. Hai khâu liền nhau của robot thì không kiểm tra, vì chúng luôn chạm nhau ở khớp.
- **Kiểm tra theo bước:** va chạm được xét tại các vị trí rời rạc dọc đường đi, cách nhau một bước cài trong phần mềm.
- **Chừa khoảng an toàn:** mô hình ảo không bao giờ giống hệt cell thật, nên mô hình dùng để kiểm tra va chạm cần đơn giản và lớn hơn vật thật. Ví dụ, trục chính (spindle) có thể được mô hình hóa chỉ bằng một khối hộp.
- **Rút gọn lưới 3D:** giảm độ chi tiết của mô hình giúp mô phỏng chạy nhanh hơn, nhưng độ phân giải khi phát hiện va chạm cũng giảm theo.

![Kiểm tra va chạm với khối bao lớn hơn vật thật](../images/n3-kiem-tra-va-cham.svg)

Trong hình, đường thẳng A→B cắt khối bao của đồ gá nên bị báo va chạm. Khi thêm điểm trung gian V để vòng qua phía trên, va chạm không còn. Ngoài cách sửa tay như vậy, RoboDK còn có chức năng tự tìm đường không va chạm giữa các điểm bằng thuật toán PRM.

### 4. Thời gian chu kỳ
Phần mềm tính thời gian chu kỳ khi chạy mô phỏng. Độ chính xác của con số này phụ thuộc vào nhiều yếu tố:
- bộ điều khiển;
- kiểu chuyển động (đi khớp hay đi thẳng);
- có dùng vùng bo hay không;
- giới hạn tốc độ và gia tốc thật của robot.

Với RoboDK:
- **Cách tính:** mỗi chuyển động được tính theo biên dạng hình thang, tức tăng tốc đều đến tốc độ lớn nhất rồi giảm tốc đều (chương 5).
- **Khi nào sát:** thời gian tính ra khá sát khi robot đi điểm–điểm chính xác, không bo, và tốc độ, gia tốc được đặt trong khả năng thật của robot.
- **Khi nào chỉ là ước lượng:** nếu tốc độ, gia tốc đặt gần giới hạn của robot, tốc độ thật còn tùy tải và tư thế robot. Khi đó con số chỉ là ước lượng, có thể sai đến 2 lần hoặc hơn.
- **Tốc độ chạy mô phỏng:** mặc định, mô phỏng chạy nhanh gấp 5 lần thời gian thực. Vì vậy, đừng ước lượng chu kỳ bằng cách bấm giờ khi xem mô phỏng; hãy đọc con số phần mềm tính ra.

### 5. Tín hiệu I/O và sự kiện chỉ có trong mô phỏng
- **Sự kiện mô phỏng:** gắn phôi vào tay gắp hay thả phôi xuống bàn chỉ để hình ảnh mô phỏng giống thật. Các sự kiện này không có trong chương trình sinh ra cho robot.
- **Phản hồi cảm biến:** mô phỏng thường không có phản hồi thật từ cảm biến; ví dụ URSim không mô phỏng được tín hiệu vào số và analog. Phần chờ tín hiệu và xử lý lỗi vẫn phải thử trên cell thật.

## Ví dụ trên máy thực tế
Một chuyển động đi khớp từ băng tải sang pallet, khớp dẫn đầu quay Δθ = 120°. Giả sử robot được đặt tốc độ khớp 180°/s và gia tốc 360°/s².

Kiểm tra điều kiện biên dạng hình thang (chương 5):

```
v² / a = 180² / 360 = 90° ≤ Δθ = 120°  → có đoạn chạy đều
t = Δθ / v + v / a = 120/180 + 180/360 ≈ 0,67 + 0,5 ≈ 1,17 s
```

Con số 1,17 s đáng tin khi tốc độ và gia tốc này nằm trong khả năng thật của robot với tải đang mang. Nếu đặt sát giới hạn của robot, phải đo lại thời gian trên robot thật.

Giả sử kiểm tra cả chương trình gắp–đặt cho kết quả như sau:

| Mục | Kết quả mô phỏng | Cách xử lý |
|---|---|---|
| Tầm với | Ô xếp cuối cùng của pallet không có nghiệm | Dời pallet về phía robot, kiểm tra lại |
| Điểm kỳ dị | Đoạn đi thẳng từ băng tải sang pallet báo khớp 5 gần 0° | Đoạn này không cần thẳng, đổi thành đi khớp |
| Va chạm | Đường đi cắt khối bao của cột đỡ | Thêm điểm trung gian phía trên cột |
| Tín hiệu I/O | Không mô phỏng cảm biến chân không | Thử phần chờ hút và báo lỗi trên cell thật |

## Lưu ý theo hãng
- **Universal Robots:** URSim chạy được chương trình nhưng không phát hiện va chạm và không mô phỏng tín hiệu vào. Hai phần này phải kiểm tra bằng cách khác: phần mềm có mô hình cell, hoặc chạy chậm trên robot thật.
- **Cách áp tốc độ, gia tốc:** mỗi hãng áp tốc độ và gia tốc cho từng kiểu chuyển động theo cách riêng.
  - Robot UR dùng tốc độ, gia tốc thẳng cho chuyển động thẳng, và tốc độ, gia tốc khớp cho chuyển động khớp.
  - Một số bộ điều khiển khác lấy ràng buộc chặt nhất.

  Phải cài đúng cách này trong phần mềm mô phỏng thì thời gian chu kỳ mới sát với thực tế.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
