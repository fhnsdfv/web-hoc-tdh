---
title: "Lập trình offline so với dạy điểm trực tiếp"
sources: [wiki-offline-programming, robodk-robot-programs, robodk-getting-started, robodk-collision-avoidance, robodk-tips, ur-offline-simulator]
terms: [online-programming, offline-programming, teach-pendant, simulation, robot-target, work-object-frame]
verified: false
---

## Mục tiêu bài học
- Phân biệt dạy điểm trực tiếp trên robot (lập trình online) với lập trình offline.
- Nêu được lợi ích và giới hạn của lập trình offline.
- Giải thích được vì sao khi lập trình offline nên gắn điểm vào hệ tọa độ phôi.

## Lý thuyết

### Dạy điểm trực tiếp trên robot
Cách lập trình truyền thống diễn ra ngay cạnh robot thật. Người lập trình dùng teach pendant lái robot đến từng vị trí cần đi qua, rồi lưu vị trí đó thành một điểm đích (target). Vì chương trình được tạo trên chính robot đã lắp trong cell, cách này gọi là lập trình online.

- **Ưu điểm:** điểm lưu đúng vị trí thật của robot, dụng cụ, phôi và đồ gá, nên không phụ thuộc vào mô hình.
- **Nhược điểm:**
  - Robot phải dừng sản xuất trong suốt thời gian dạy điểm.
  - Phải có cell thật mới bắt đầu lập trình được.
  - Đường đi dài và phức tạp (đường hàn, đường keo theo biên dạng cong) cần rất nhiều điểm. Dạy tay vừa lâu, vừa khó giữ hướng dụng cụ đều nhau.

### Lập trình offline
Lập trình offline (OLP) là tạo chương trình robot tách khỏi cell thật.
1. Cell được dựng thành mô hình 3D trong phần mềm mô phỏng, gồm robot, dụng cụ, phôi và đồ gá.
2. Điểm và chương trình được tạo trên máy tính, rồi chạy thử trong mô phỏng.
3. Sau đó chương trình mới được nạp xuống robot thật.

Lợi ích chính:
- **Không chiếm robot:** chương trình được viết trên máy tính ngoài dây chuyền, robot vẫn sản xuất bình thường.
- **Thử trước khi lắp:** so sánh được nhiều phương án bố trí cell và phát hiện sớm lỗi thiết kế cell, trước khi lắp đặt thật.
- **Dùng dữ liệu CAD:** điểm và hướng dụng cụ được lấy thẳng từ cạnh và bề mặt của mô hình phôi. Ví dụ, RoboDK có chức năng tạo điểm ngay trên bề mặt được chọn, hướng dụng cụ mặc định vuông góc với bề mặt.
- **Kiểm tra trước trong mô phỏng:** tầm với, va chạm, thời gian chu kỳ (bài 3).

RoboDK và bài Wikipedia về lập trình offline cùng nêu rằng thời gian đưa một chương trình mới vào sản xuất có thể rút từ vài tuần xuống còn một ngày. Đây là đánh giá của các nguồn này; con số thực tế còn tùy ứng dụng.

![So sánh dạy điểm trực tiếp và lập trình offline](../images/n3-day-diem-va-offline.svg)

### Giới hạn: mô hình không giống hệt cell thật
Chương trình offline chỉ đúng khi mô hình khớp với cell thật. Các sai lệch thường gặp:
- Phôi và đồ gá thật đặt lệch so với bản vẽ bố trí.
- Dụng cụ thật có TCP khác với mô hình.
- Robot thật có sai số so với mô hình động học danh định. Khi robot được lệnh đến một tọa độ tính toán, đầu dụng cụ vẫn lệch một chút. Chương 7 trình bày cách hiệu chuẩn để giảm sai số này.

Vì vậy, sau khi nạp xuống robot, chương trình offline thường phải được hiệu chỉnh trên cell thật rồi mới chạy tự động.

### Gắn điểm vào hệ tọa độ phôi
Cách giảm công hiệu chỉnh là tạo điểm theo hệ tọa độ phôi (chương 1), thay vì theo hệ tọa độ đế.
- **Trong phần mềm mô phỏng:** phôi được đặt lồng trong một hệ tọa độ tham chiếu. Khi dời hệ tọa độ này, phôi và mọi điểm gắn với nó dời theo.
- **Trên cell thật:** cũng vậy, chỉ cần đo lại vị trí thật của hệ tọa độ phôi (ví dụ bằng phương pháp 3 điểm ở chương 7) là toàn bộ điểm dời theo, không phải dạy lại từng điểm.

Đây chính là chuỗi biến đổi ở chương 1:

```
T_BT = T_BW · T_WT
```

- `T_WT` là tư thế của điểm so với hệ tọa độ phôi. Giá trị này lấy từ mô hình CAD và không đổi.
- `T_BW` là tư thế của hệ tọa độ phôi so với đế. Đây là đại lượng duy nhất cần đo lại trên cell thật.

Nếu sau đó vẫn còn vài điểm lệch, chỉ cần dạy lại riêng các điểm đó bằng teach pendant. Hai cách lập trình vì thế không loại trừ nhau.

## Ví dụ trên máy thực tế
Robot bôi keo dọc mép một nắp nhựa có biên dạng cong tự do, đường keo dài 600 mm. Giả sử bộ điều khiển chỉ có lệnh đi thẳng và đi cung tròn, và đường cong được xấp xỉ bằng các đoạn thẳng ngắn 2 mm:

```
Số điểm ≈ 600 / 2 = 300 điểm
```

Ở mỗi điểm, đầu keo còn phải giữ đúng góc so với bề mặt.
- **Dạy tay:** phải lái robot đến 300 vị trí và chỉnh hướng ở từng điểm. Giả sử mỗi điểm mất khoảng 1 phút thì đã hết 5 giờ dừng máy, chưa kể đường keo khó đều.
- **Lập trình offline:** phần mềm lấy 300 điểm cùng hướng dụng cụ từ cạnh của mô hình CAD. Mọi điểm được gắn vào hệ tọa độ phôi `wobj_nap`.

Lên cell thật, chỉ cần đo lại `wobj_nap` bằng 3 điểm trên đồ gá để cả 300 điểm dời theo. Sau đó chạy thử chậm để kiểm tra đường keo, và chỉnh lại vài điểm nếu cần.

## Lưu ý theo hãng
- **Universal Robots:** UR có bộ mô phỏng offline URSim, cài trên Linux, chạy phần mềm giao diện và phần mềm điều khiển của UR. Theo trang tải của UR, bản mô phỏng có các giới hạn sau:
  - Không phát hiện va chạm, cả va chạm của robot với chính nó lẫn với vật xung quanh.
  - Không mô phỏng được tín hiệu vào số và analog.
  - Không cài đặt được màn hình cảm ứng và mạng từ giao diện.

  Vì vậy, chạy được trên URSim chưa có nghĩa là chương trình đã an toàn trên robot thật.
- **Phần mềm OLP đa hãng (ví dụ RoboDK):** mô hình robot trong thư viện được dựng theo đúng cách bộ điều khiển của hãng xử lý, gồm giới hạn trục, chiều quay và các trục liên kết với nhau.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
