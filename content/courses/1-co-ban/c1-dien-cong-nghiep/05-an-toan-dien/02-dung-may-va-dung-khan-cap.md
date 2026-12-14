---
title: "Dừng máy, dừng khẩn cấp và làm việc an toàn"
sources: [lenze-stop-categories, wenglor-stop-category, abb-pilot-devices, kuphaldt-liec]
terms: [stop-category, emergency-stop, lockout-tagout, push-button, normally-closed-contact, electrical-safety]
verified: false
---

## Mục tiêu bài học
- Phân biệt ba loại dừng 0, 1, 2 theo IEC 60204-1 và biết loại nào dùng được khi có nguy hiểm.
- Nắm yêu cầu cơ bản của nút dừng khẩn cấp.
- Biết quy trình khóa và treo thẻ (LOTO) trước khi sửa chữa.

## Lý thuyết

### Ba loại dừng
IEC 60204-1 (an toàn điện của máy) định nghĩa ba loại dừng. Lenze tóm tắt theo hướng truyền động điện, wenglor bổ sung loại nào được dùng khi có nguy hiểm:

| Loại | Cách dừng | Dùng khi có nguy hiểm? |
|---|---|---|
| **0** | Cắt ngay năng lượng tới cơ cấu chấp hành. Động cơ quay trớn rồi dừng, hoặc được phanh cơ khí | **Được** |
| **1** | Cho động cơ giảm tốc có điều khiển (theo dốc) tới khi đứng yên, **rồi mới** cắt năng lượng | **Được** |
| **2** | Cho động cơ giảm tốc tới khi đứng yên, **vẫn giữ** năng lượng; mọi chức năng điều khiển còn hoạt động, vị trí đứng yên được giám sát | **Không**, chỉ dùng cho dừng thông thường, ví dụ khi đổi chế độ |

![Ba loại dừng: tốc độ và năng lượng cấp cho động cơ theo thời gian](../images/c1-loai-dung.svg)

Ví dụ trong khóa này:
- mạch contactor ở chương 4 khi nhấn Stop là dừng **loại 0**: contactor nhả, động cơ quay trớn;
- động cơ chạy qua biến tần, nhấn Stop thì biến tần hãm theo dốc rồi cắt là dừng **loại 1**.

Chọn loại dừng nào là kết quả của **đánh giá rủi ro** cho từng máy (khóa N5).

### Nút dừng khẩn cấp
Tài liệu đào tạo về thiết bị điều khiển của ABB tóm tắt:
- **Tiêu chuẩn liên quan:**
  - IEC 60947-5-5 cho thiết bị dừng khẩn cấp có chốt cơ khí;
  - IEC 60204-1 cho yêu cầu lắp đặt trên máy;
  - ISO 13850 cho chức năng dừng khẩn cấp. Theo ISO 13850, nút không được chốt lại mà không phát ra lệnh dừng.
- **Tự giữ ở vị trí dừng:** nhấn vào thì nút khóa ở trạng thái dừng cho tới khi được nhả bằng tay. Nhờ vậy máy không chạy lại ngoài ý muốn trong lúc người còn đang kiểm tra.
- **Ba kiểu nhả:** kéo ra (push-pull), xoay (twist-release), dùng chìa khóa (key-release).
- **Màu:** đầu đỏ trên nền vàng là chuẩn chung trong ngành. Nút có màu khác không được coi là nút dừng khẩn cấp.
- **Tiếp điểm mở cưỡng bức:** lực nhấn tác động thẳng vào tiếp điểm thường đóng, bảo đảm nó mở ra khi nút được nhấn.

Vì vậy nút dừng khẩn cấp luôn dùng **tiếp điểm thường đóng**. Nếu đứt dây, mạch cũng bị hở, nghĩa là máy dừng chứ không mất chức năng dừng.

### Khóa và treo thẻ (LOTO)
Sách *Lessons in Electric Circuits* mô tả quy trình khóa và treo thẻ dùng rộng rãi trong công nghiệp:
1. **Cắt nguồn** bằng thiết bị cách ly (cầu dao, CB tổng của máy).
2. **Mỗi người** làm việc trên hệ thống gắn **ổ khóa riêng** của mình vào cần gạt của thiết bị cách ly, kèm thẻ ghi tên.
3. Nếu có **nhiều nguồn năng lượng** (nhiều cầu dao, khí nén, thủy lực, lò xo…), phải khóa hết.
4. **Kiểm tra lại** bằng đồng hồ rằng điện áp thật sự bằng 0, trước khi chạm vào.
5. Chỉ người gắn khóa mới được tháo khóa của mình. Máy chỉ được cấp điện lại khi mọi khóa đã được tháo.

Kuphaldt nhấn mạnh: kể cả khi đã có quy trình LOTO tốt, vẫn phải cẩn trọng. Có người không biết quy trình, có người biết nhưng chủ quan không làm theo.

## Ví dụ trên máy thực tế
**Máy đóng gói có nút dừng khẩn cấp ở hai phía:**
- Hai nút dừng khẩn cấp có tiếp điểm thường đóng, mắc **nối tiếp**, nối vào thiết bị an toàn (rơ-le an toàn hoặc PLC an toàn, khóa N5). Nhấn bất kỳ nút nào thì máy dừng.
- Nhả nút dừng khẩn cấp **không** làm máy chạy lại. Người vận hành phải nhấn Reset (màu xanh dương), rồi nhấn Start.

**Thay dây băng tải:**
- Gạt CB tổng của máy về OFF, gắn khóa và thẻ của mình.
- Xả khí nén còn trong bình chứa, khóa van khí.
- Đo kiểm không còn điện ở đầu vào contactor. Kiểm tra đồng hồ trên một nguồn đang có điện trước và sau khi đo, để chắc đồng hồ không hỏng.
- Làm việc xong, tháo khóa, báo người vận hành trước khi cấp điện lại.

## Lưu ý theo hãng
- **ABB:** nút dừng khẩn cấp của ABB có tiếp điểm mở cưỡng bức, tuổi thọ cơ khí tối thiểu 50 000 lần; có loại đầu 30, 40 và 60 mm, nhả bằng xoay, kéo hoặc chìa khóa.
- **Lenze, wenglor:** tài liệu của các hãng truyền động và cảm biến dùng chung định nghĩa ba loại dừng theo IEC 60204-1. Khi cấu hình biến tần, xem nó thực hiện loại dừng nào khi nhận lệnh dừng hoặc lệnh an toàn.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
