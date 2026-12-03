Khóa N1 đi từ cách viết một khối chức năng tốt đến cách cả nhóm làm, thử và giao một chương trình máy lớn. Mỗi chương dùng kết quả của chương trước.

## Mạch kiến thức của khóa
| Chương | Trả lời câu hỏi | Công cụ chính |
|---|---|---|
| 1. Lập trình hướng đối tượng | Làm sao viết FB gọn, dễ mở rộng, đổi thiết bị mà không sửa logic gọi? | Method, property, interface, `EXTENDS`, ABSTRACT/FINAL |
| 2. Thiết kế thư viện FB | Chia máy thành phần nào, FB dùng chung phải có giao diện ra sao? | Mô hình vật lý ISA-88, FB theo sườn `xExecute` (ETrig) và theo mức `xEnable` (LCon), mã lỗi, quy tắc PLCopen |
| 3. Chuẩn PackML | Máy đang ở trạng thái nào, chế độ nào, báo ra ngoài những gì? | 17 trạng thái, lệnh chuyển trạng thái, chế độ vận hành, PackTags |
| 4. Chạy thử ảo | Làm sao thử chương trình trước khi có máy thật? | HiL, SiL, mô hình thiết bị, bảng ánh xạ tín hiệu, kịch bản thử |
| 5. Quản lý phiên bản | Ai sửa gì, bản nào đang chạy trên máy, nhiều người cùng sửa thế nào? | Git, `.gitignore`, nhánh, gộp, nhãn phát hành |

Mấy mối nối quan trọng giữa các chương:
- **Interface và kế thừa** (chương 1) là cách hiện thực các FB trong thư viện (chương 2): nhiều loại xi lanh cùng một interface thì `PRG_Machine` gọi giống nhau.
- **Module thiết bị** (chương 2) là đơn vị mà máy trạng thái PackML (chương 3) điều phối: lệnh Start, Stop, Abort của máy truyền xuống từng module qua các FB có `xExecute`, `xDone`, `xError`.
- **Mã lỗi của FB** (chương 2) là đầu vào để máy chuyển sang Aborting hoặc Holding (chương 3), và là thứ kịch bản lỗi trên máy ảo (chương 4) phải kiểm.
- **Kịch bản thử** (chương 4) đi theo đúng các chuyển trạng thái PackML (chương 3); quy tắc không dùng địa chỉ vật lý trong logic (chương 2) giúp nối chương trình với máy ảo mà không sửa logic.
- **Thư viện có số phiên bản** (chương 2) và **dự án có nhãn phát hành** (chương 5) cùng phục vụ một mục tiêu: biên dịch lại đúng bản đã giao cho khách.

## Nhắc lại kết quả đạt được
- **Thiết kế được chương trình theo module:** chương 2, bài 1 (chia máy theo ISA-88, đọc vào và ghi ra tập trung).
- **Xây dựng được thư viện FB dùng chung:** chương 1 (công cụ hướng đối tượng) và chương 2, bài 2–4 (giao diện FB, mã lỗi, quy tắc viết và phát hành thư viện).
- **Áp dụng được mô hình trạng thái PackML:** chương 3 (trạng thái, chế độ, PackTags, cách hiện thực trên Beckhoff và Siemens).
- **Hiểu quy trình chạy thử ảo trước khi lên máy thật:** chương 4; chương 5 bổ sung cách quản lý và phát hành đúng bản đã thử.

## Bài tập tổng hợp
Máy đóng gói gồm trạm cấp phôi (xi lanh đẩy), trạm dán nhãn và băng tải ra, do ba người cùng làm.
1. **Hướng đối tượng (chương 1):** trạm cấp phôi có thể dùng xi lanh có một hoặc hai cảm biến. Thiết kế thế nào để `PRG_Machine` không phải sửa khi đổi loại xi lanh?
2. **Module và FB (chương 2):** chia máy thành các module. FB điều khiển xi lanh nên theo sườn (`xExecute`) hay theo mức (`xEnable`)? Nó cần những đầu ra nào?
3. **PackML (chương 3):** xi lanh đẩy báo quá thời gian. Máy nên vào trạng thái nào? Sau khi người vận hành xử lý xong, cần những lệnh nào để máy chạy lại?
4. **Chạy thử ảo (chương 4):** dự án chưa có PLC. Chọn HiL hay SiL? Viết một kịch bản thử cho lỗi ở câu 3.
5. **Quản lý phiên bản (chương 5):** ai nên sửa Configurations and Setup trên Sysmac Studio? Bản nạp xuống máy khi giao cần được đánh dấu thế nào?

<details><summary>Gợi ý</summary>
1. Định nghĩa một interface chung cho xi lanh; hai FB cho hai loại xi lanh cùng hiện thực interface đó; <code>PRG_Machine</code> chỉ gọi qua interface.<br>2. Ví dụ: cấp phôi, dán nhãn, băng tải ra. Đẩy xi lanh là một lệnh có kết thúc nên theo sườn <code>xExecute</code>, có <code>xBusy</code>, <code>xDone</code>, <code>xError</code>, <code>eErrorID</code>.<br>3. Lỗi thiết bị cần dừng ngay nên vào Aborting rồi Aborted. Sau đó Clear về Stopped, Reset về Idle, Start để chạy.<br>4. SiL, vì chỉ cần máy tính. Kịch bản: khóa xi lanh trong mô hình, kiểm mã <code>TIME_OUT</code>, trạng thái Aborted, van mất điện, rồi phục hồi bằng Clear và Reset.<br>5. Chỉ một người, vì phần này không gộp được. Gộp vào nhánh chính, gắn nhãn cho đúng commit đã nạp, ghi chú thay đổi và phiên bản thư viện đã dùng.
</details>

## Học tiếp
- **N2 Chuyển động nâng cao:** khối hàm PLCopen Motion dùng đúng kiểu giao diện `Execute`, `Done`, `Busy`, `Error` của chương 2.
- **N5 Hệ thống và an toàn máy:** PackTags (chương 3) là dữ liệu máy gửi lên các hệ thống cấp trên qua OPC UA, MES.
