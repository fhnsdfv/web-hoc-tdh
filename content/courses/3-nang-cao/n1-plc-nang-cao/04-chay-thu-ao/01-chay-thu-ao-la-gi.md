---
title: "Chạy thử ảo là gì"
sources: [raffaeli-vc-2022, johansson-vc-2017, omron-w618-3d-simulation]
terms: [virtual-commissioning, commissioning, simulation, digital-twin]
verified: false
---

## Mục tiêu bài học
- Hiểu chạy thử ảo là gì và khác chạy thử truyền thống thế nào.
- Phân biệt mô phỏng (simulation) và giả lập điều khiển (emulation).
- Biết lợi ích và khó khăn khi áp dụng chạy thử ảo.

## Lý thuyết

### Chạy thử truyền thống và chạy thử ảo
**Chạy thử truyền thống** là đưa chương trình PLC lên máy thật đã lắp xong rồi sửa dần. Cách này có mấy vấn đề:
- chương trình chỉ được thử khi cơ khí, điện đã xong, nên dồn hết vào cuối dự án;
- lỗi chương trình làm chậm tiến độ, có thể làm hỏng máy hay phôi;
- muốn thử trước thì phải dựng một bản sao của cell, vừa tốn kém vừa thiếu phần còn lại của nhà máy nối vào nó. Hệ băng tải lớn thì gần như không dựng thử ở nơi khác được.

**Chạy thử ảo** (virtual commissioning, VC) là kiểm chứng phần mềm điều khiển bằng một **mô hình mô phỏng của máy**, trong môi trường ảo, từ sớm trong dự án:
- mô hình có hình học của cell, động học của robot và thiết bị, cùng logic điều khiển với các tín hiệu trao đổi;
- chương trình PLC (và chương trình robot) chạy thật, điều khiển máy ảo thay cho máy thật;
- những việc thường làm khi chạy thử thật, như gỡ lỗi, tối ưu năng suất, kiểm tra an toàn và xử lý lỗi, được làm trước trên máy tính.

Nhờ vậy người lập trình làm song song với kỹ sư cơ khí, không phải chờ máy lắp xong.

![Chạy thử truyền thống dồn phần mềm vào cuối; chạy thử ảo kéo nó lên song song](../images/n1-chay-thu-ao-tien-do.svg)

### Mô phỏng và giả lập điều khiển
Luận văn của Chalmers (2017) phân biệt hai khái niệm:
- **Mô phỏng (simulation):** dựng mô hình của hệ thống thật rồi thử nghiệm trên mô hình để hiểu hệ thống hoặc so sánh các phương án. Có thể cho chạy nhanh hơn thời gian thật để xem năng suất hay tìm chỗ kẹt.
- **Giả lập điều khiển (emulation):** dùng mô hình mô phỏng để thử **chính hệ điều khiển** của máy. Hệ điều khiển được thiết kế để chạy theo thời gian thật, nên giả lập phải chạy theo thời gian thật. Cho chạy nhanh hơn có thể gây hành vi bất thường.

Chạy thử ảo thuộc loại thứ hai: mục đích là kiểm chứng chương trình, không phải thử các phương án cải tiến dây chuyền.

### Lợi ích
Theo các tài liệu được tổng hợp trong luận văn Chalmers:
- dùng đúng cách, chạy thử ảo có thể giảm thời gian chạy thử thật tới khoảng 50 %;
- giảm rủi ro và chi phí ở giai đoạn đưa dây chuyền vào chạy;
- tối ưu chương trình mà không làm dừng máy thật, ít phôi hỏng, ít phải cử người đi công trình;
- trình diễn và đánh giá trước các tình huống nguy hiểm;
- đào tạo người vận hành trước khi có máy.

Omron (manual W618) nêu lợi ích của chức năng mô phỏng 3D trên Sysmac Studio: giảm thời gian kiểm tra lợi ích đầu tư, thời gian thiết kế và đưa máy vào chạy, và thời gian kiểm tra khi đổi sản phẩm.

### Khó khăn
- **Công dựng mô hình lớn**, đòi hỏi nhiều kiến thức mô hình hóa. Đây là lý do chính khiến chạy thử ảo chưa được dùng rộng rãi.
- **Mô hình vật lý** gồm mô hình hình học và mô hình động học (kinetic). Mô hình hình học có sẵn từ CAD, còn mô hình động học thường phải làm tay, tốn thời gian.
- **Mô hình logic của thiết bị** (thiết bị phản ứng thế nào với tín hiệu) cũng phải dựng.
- **Chuyển từ ảo sang thật** vẫn có thể gặp khó khăn.

### Chạy thử ảo và bản sao số
Bài báo MDPI (2022) đặt chạy thử ảo trong xu hướng số hóa nhà máy, với các mô hình mô phỏng "độ trung thực cao" gắn với hệ thống thật. Mô hình dựng để chạy thử ảo có thể dùng tiếp về sau: thử thay đổi chương trình, đào tạo, kiểm tra khi đổi sản phẩm. Khi mô hình được giữ đồng bộ với máy thật suốt vòng đời, nó tiến gần tới khái niệm **bản sao số** (digital twin).

## Ví dụ trên máy thực tế
Dự án một cell gắp đặt gồm băng tải, robot và hai xi lanh:

| Giai đoạn | Không chạy thử ảo | Có chạy thử ảo |
|---|---|---|
| Thiết kế cơ khí | Lập trình viên viết code "trên giấy" | Dựng cell ảo từ file CAD, nối tín hiệu với PLC |
| Lắp máy | Chờ | Chạy chương trình PLC với cell ảo: sửa trình tự, khóa liên động, các nhánh lỗi |
| Chạy thử tại xưởng | Tìm lỗi logic, va chạm, thiếu khóa liên động | Chủ yếu chỉnh thông số theo thực tế: thời gian, tốc độ, vị trí |
| Đổi sản phẩm sau này | Thử trên máy thật, phải dừng sản xuất | Thử trước trên mô hình |

Những lỗi tìm được trên cell ảo thường là lỗi logic: quên chờ cảm biến, sai thứ tự hai xi lanh, thiếu khóa liên động giữa robot và băng tải, xử lý sai khi mất phôi giữa chừng.

## Lưu ý theo hãng
- **Omron Sysmac Studio:** mô phỏng 3D (manual W618) dựng mô hình thiết bị ảo từ dữ liệu CAD, hình hộp, hình trụ. Có thành phần cơ khí chạy bằng servo, cơ cấu tự ghép (kẹp điện, xi lanh điện), robot song song, và cảm biến phát hiện phôi ảo gán vào biến BOOL. Chuyển động của phôi viết bằng script C#.
- **Beckhoff:** TwinCAT 3 biến máy tính thành bộ điều khiển thời gian thực, nên dùng được cho cả hai cách chạy thử ảo ở bài 2 (bài báo MDPI ghép nó với ABB RobotStudio).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
