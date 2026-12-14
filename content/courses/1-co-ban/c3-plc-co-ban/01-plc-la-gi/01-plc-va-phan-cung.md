---
title: "PLC và phần cứng"
sources: [kuphaldt-lia, hnue-plc, omron-w479-cp1e-hardware, inovance-h5u-guide]
terms: [plc, cpu-unit, digital-input, digital-output, relay-output, transistor-output, power-supply]
verified: false
---

## Mục tiêu bài học
- Biết PLC gồm những bộ phận nào và mỗi bộ phận làm gì.
- Phân biệt PLC liền khối và PLC dạng module.
- Phân biệt đầu ra rơ-le và đầu ra transistor, chọn đúng cho tải.

## Lý thuyết

### PLC là gì
PLC (bộ điều khiển logic khả trình) thay cho mạch rơ-le của khóa C1. Thay vì đấu dây cứng giữa nút nhấn, rơ-le và contactor, ta:
- đấu **cảm biến, nút nhấn** vào **đầu vào** PLC;
- đấu **cuộn contactor, van, đèn** vào **đầu ra** PLC;
- viết **chương trình** quyết định đầu ra nào bật khi đầu vào nào thế nào.

Muốn đổi cách máy chạy thì sửa chương trình, không phải đi lại dây.

### Năm bộ phận
Giáo trình Lập trình PLC của Trường ĐH Sư phạm Hà Nội liệt kê năm bộ phận cơ bản:

| Bộ phận | Nhiệm vụ |
|---|---|
| **Bộ xử lý (CPU)** | Đọc tín hiệu vào, chạy chương trình trong bộ nhớ, đưa quyết định ra đầu ra |
| **Bộ nhớ** | Chứa chương trình và dữ liệu |
| **Bộ nguồn** | Cấp điện cho PLC |
| **Giao diện vào/ra** | Nối PLC với thiết bị ngoài: cảm biến, nút nhấn, van, contactor |
| **Thiết bị lập trình** | Máy tính có phần mềm để viết, nạp, theo dõi chương trình |

![Các bộ phận của PLC và thiết bị nối vào đầu vào, đầu ra](../images/c3-cau-tao-plc.svg)

### PLC liền khối và PLC module
Sách *Lessons in Industrial Automation* phân biệt:
- **PLC liền khối** (brick): số đầu vào, đầu ra cố định trong một khối. Người dùng không tùy biến được cấu hình I/O, nên thường dùng cho máy nhỏ, ít I/O, ít nhu cầu mở rộng.
- **PLC module** (rack): gồm các **card** cắm vào giá. Cần thêm cảm biến thì cắm thêm card đầu vào. Card hỏng chỉ cần thay đúng card đó; một số hệ còn cho thay card khi đang có điện.

PLC cỡ nhỏ như Omron CP1E hay Inovance H5U là loại liền khối, nhưng vẫn gắn thêm được khối I/O mở rộng.

### Đầu vào
Đầu vào số nhận tín hiệu ON/OFF từ nút nhấn, công tắc, cảm biến. Hai điều cần xem trong manual:
- kiểu đấu (sink/source, NPN/PNP; khóa C2);
- **thời gian đáp ứng**. Ví dụ Omron CP1E: ngoài trễ do phần cứng, còn có bộ lọc đầu vào chỉnh được trong PLC Setup, từ 0 đến 32 ms (mặc định 8 ms). Lọc dài giúp chống rung tiếp điểm và nhiễu, lọc ngắn giúp bắt được xung ngắn.

### Đầu ra rơ-le và transistor
Manual phần cứng CP1E liệt kê CPU có **đầu ra rơ-le** hoặc **đầu ra transistor** (loại sink hoặc source). Manual H5U ghi đầu ra transistor là loại **NPN**.

| | Đầu ra rơ-le | Đầu ra transistor |
|---|---|---|
| Đóng cắt | Tiếp điểm cơ khí | Bán dẫn |
| Tải | AC hoặc DC | Chỉ DC (theo đúng cực tính NPN/PNP) |
| Tốc độ, tuổi thọ | Chậm hơn, tiếp điểm mòn theo số lần đóng cắt | Nhanh, không mòn; dùng được cho xung tốc độ cao |
| Dùng cho | Cuộn contactor 230 VAC, tải hỗn hợp | Van 24 VDC, xung điều khiển step/servo |

Dòng cho phép của từng đầu ra và của cả nhóm (chung một chân COM) ghi trong manual; tải lớn hơn thì đóng cắt qua rơ-le trung gian hoặc contactor.

## Ví dụ trên máy thực tế
**Chọn PLC cho máy dán nhãn:** 14 cảm biến và nút nhấn 24 VDC, 6 van điện từ 24 VDC, 1 contactor có cuộn 230 VAC, 1 trục step chạy bằng xung.
- Đầu ra cho trục step phải là **transistor** (cần xung nhanh).
- Van 24 VDC dùng đầu ra transistor được, đúng loại NPN hay PNP như van và cách đấu chung.
- Cuộn contactor 230 VAC không đấu vào đầu ra transistor DC: dùng một đầu ra rơ-le, hoặc đầu ra transistor điều khiển một rơ-le trung gian 24 VDC.
- Tổng I/O: 14 vào, 8 ra. Chọn CPU có đủ I/O và dự phòng, hoặc thêm khối mở rộng.

## Lưu ý theo hãng
- **Omron CP1E:** dòng E và N có các mã CPU đầu ra rơ-le hoặc transistor (sink/source), nguồn AC hoặc DC, tùy số I/O; tra bảng chọn mã trong manual phần cứng W479.
- **Inovance H5U:** đầu ra transistor NPN; đầu vào chọn sink hoặc source bằng chân SS0/SS1 (khóa C2).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
