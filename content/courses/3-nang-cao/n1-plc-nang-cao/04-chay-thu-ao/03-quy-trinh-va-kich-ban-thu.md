---
title: "Quy trình và kịch bản chạy thử ảo"
sources: [johansson-vc-2017, raffaeli-vc-2022, omron-w618-3d-simulation]
terms: [virtual-commissioning, simulation, cycle-time, alarm, commissioning]
verified: false
---

## Mục tiêu bài học
- Nắm các bước của một dự án chạy thử ảo.
- Viết được kịch bản thử: chạy bình thường, lỗi, tình huống biên.
- Biết sắp xếp chương trình PLC để chuyển qua lại giữa máy ảo và máy thật dễ dàng.

## Lý thuyết

### Các bước
Park và cộng sự kiểm chứng mười ứng dụng PLC trong công nghiệp theo năm bước (dẫn theo luận văn Chalmers):
1. **Dựng mô hình 3D** của hệ thống, thường bằng phần mềm CAD.
2. **Dựng mô hình ảo** gồm trạng thái, động học và thời gian.
3. **Ánh xạ vào ra** giữa thế giới ảo và PLC: đầu ra PLC nối vào thao tác tương ứng của mô hình, đầu vào PLC nối với cảm biến ảo.
4. **Chạy đồng thời** hệ thống ảo và PLC.
5. **So sánh hành vi** của hệ thống ảo với ý đồ của chương trình.

Makris và cộng sự dùng bốn bước gần giống: dựng mô hình mô phỏng 3D; định nghĩa vào ra của PLC; định nghĩa dòng vật liệu rồi nối vào ra; định nghĩa giao diện người–máy (nút bấm…). Hai cách khác nhau ở mức chi tiết, còn trình tự công việc giống nhau.

Trên Sysmac Studio, trình tự trong manual W618 cũng theo đúng hướng đó: tạo dữ liệu hình 3D (cơ cấu, phôi, cảm biến phôi ảo) → cài đặt và viết script cho chuyển động → chạy mô phỏng 3D và gỡ lỗi script.

![Các bước của một dự án chạy thử ảo](../images/n1-quy-trinh-chay-thu-ao.svg)

### Bảng ánh xạ tín hiệu
Bước 3 là nơi hay sai nhất. Nên lập bảng ngay từ đầu:

| Tín hiệu PLC | Hướng | Đối tượng ảo | Hành vi trong mô hình |
|---|---|---|---|
| `qCylPushOut` | PLC → máy ảo | Xi lanh đẩy | Ra hết hành trình sau 0,5 s |
| `iCylPushEx` | Máy ảo → PLC | Cảm biến cuối hành trình | TRUE khi xi lanh ra hết |
| `iPartAtStop` | Máy ảo → PLC | Cảm biến phôi ảo | TRUE khi phôi chạm vùng cảm biến |

Trong bài báo MDPI, phần mềm của tác giả có hai thao tác đồng bộ theo đúng hai hướng: đọc tín hiệu từ RobotStudio ghi vào biến TwinCAT, và đọc biến TwinCAT ghi ra tín hiệu RobotStudio, dựa trên một bảng ánh xạ tên tín hiệu.

### Kịch bản thử
Chạy thử ảo đáng giá nhất ở những tình huống khó hoặc nguy hiểm khi thử trên máy thật. Một bộ kịch bản nên có:

| Nhóm | Ví dụ |
|---|---|
| Chạy bình thường | Một chu kỳ đủ bước; chạy liên tục nhiều phôi; đo thời gian chu kỳ |
| Chế độ, trạng thái | Đủ các chuyển trạng thái PackML: Hold, Suspend, Stop, Abort rồi phục hồi |
| Lỗi thiết bị | Cảm biến không lên (xi lanh kẹt); cảm biến lên sai lúc; servo báo lỗi |
| Lỗi vật liệu | Mất phôi giữa chừng; hai phôi dính nhau; hết phôi ở đầu vào |
| Người vận hành | Nhấn Start khi chưa Reset; đổi chế độ sai lúc; nhấn liên tục nhiều nút |
| Khởi động lại | Mất điện giữa chu kỳ rồi có điện lại; phôi nằm sẵn trong máy khi khởi động |

Mỗi kịch bản ghi rõ: điều kiện ban đầu, thao tác, kết quả mong đợi (trạng thái, báo động, vị trí an toàn của cơ cấu), kết quả thật. Kịch bản này dùng lại khi chạy thử thật và mỗi lần sửa chương trình về sau.

### Chuẩn bị chương trình PLC
Để chuyển giữa máy ảo và máy thật không phải sửa logic:
- **Không dùng địa chỉ vật lý trong logic** (quy tắc N1, chương 2): logic chỉ đọc ghi biến có tên, phần gán I/O nằm riêng một chỗ.
- **Đọc vào và ghi ra tập trung** ở đầu và cuối chương trình (chương 2), nên chỉ cần đổi phần này khi nối với mô hình, nếu công cụ không tự làm.
- **Thời gian chờ và giám sát lỗi đặt bằng tham số**, để thử được cả trường hợp quá thời gian.

## Ví dụ trên máy thực tế
Kịch bản "xi lanh đẩy bị kẹt" cho trạm cấp phôi ở chương 2:

| Bước | Nội dung |
|---|---|
| Điều kiện ban đầu | Máy ở Execute, chế độ Production, có phôi ở vị trí đẩy |
| Thao tác | Trong mô hình, khóa xi lanh đẩy: van có điện nhưng cảm biến cuối hành trình không bao giờ lên |
| Mong đợi | Sau 3 s, `FB_CylExtend` báo `xError` với mã `TIME_OUT`; máy vào Aborting rồi Aborted; báo động hiện tên thiết bị; van đẩy mất điện |
| Phục hồi | Bỏ khóa trong mô hình, nhấn Clear rồi Reset: máy về Stopped rồi Idle; xi lanh về vị trí đầu |
| Kết quả lần thử đầu | Máy vào Aborted đúng, nhưng van đẩy vẫn có điện vì nhánh Aborting quên tắt van → sửa chương trình, thử lại đạt |

Lỗi "quên tắt van khi Abort" nếu để tới lúc chạy thử thật thì có thể làm hỏng phôi hay cơ cấu. Trên máy ảo, nó chỉ tốn vài phút.

## Lưu ý theo hãng
- **Omron Sysmac Studio (W618):** có chức năng cấu hình nhanh chuyển động của phôi (Easy Part Simulation Configuration), bên cạnh việc tự viết Shape Script bằng C#. Cảm biến phôi ảo gán vào biến BOOL của bộ điều khiển; cơ cấu servo gán vào biến trục.
- **Beckhoff + ABB RobotStudio (bài báo MDPI):** tác giả viết một thành phần mở rộng trong RobotStudio ("PLC Smart Component") để trao đổi tín hiệu với TwinCAT, chạy đồng thời chương trình PLC và chương trình robot trên một máy tính.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
