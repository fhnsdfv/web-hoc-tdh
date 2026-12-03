---
title: "Chia máy thành module"
sources: [wiki-isa88, plcopen-oop-guidelines, plcopen-coding-guidelines, omron-w504-sysmac-studio]
terms: [module, equipment-module, control-module, function-block, interface, global-variable, local-variable]
verified: false
---

## Mục tiêu bài học
- Chia được chương trình của một máy thành các module theo đúng cấu trúc thiết bị.
- Nắm các cấp của mô hình vật lý ISA-88 và cách dùng chúng để sắp xếp chương trình.
- Áp dụng các quy tắc của PLCopen về task, chương trình, biến toàn cục và đầu ra vật lý.

## Lý thuyết

### Vì sao phải chia module
Khi chương trình của cả máy nằm trong một khối dài:
- khó đọc, khó thử từng phần;
- sửa một trạm dễ làm hỏng trạm khác;
- không dùng lại được cho máy sau.

Chia module là tách chương trình theo đúng cách máy được ghép lại. Mỗi cụm thiết bị là một khối code có ranh giới rõ, giao tiếp với bên ngoài qua biến vào, biến ra hoặc method. Bộ quy tắc của PLCopen cũng yêu cầu giới hạn độ phức tạp của mỗi POU (quy tắc CP9, mức quan trọng cao).

### Mô hình vật lý ISA-88
ISA-88 (còn gọi là S88) là tiêu chuẩn về điều khiển mẻ (batch control). Mô hình vật lý của nó chia thiết bị thành các cấp lồng nhau:
1. **Enterprise** (doanh nghiệp) chứa **site** (nhà máy).
2. Site chứa **area** (khu vực).
3. Area chứa **process cell** (cụm sản xuất).
4. Process cell phải chứa ít nhất một **unit**.
5. Unit chứa **equipment module** (module thiết bị).
6. Equipment module chứa **control module** (module điều khiển).

Có thể bỏ bớt một số cấp, nhưng không bỏ được unit.

Mô hình này không chỉ dùng cho quá trình chạy theo mẻ. Tài liệu kỹ thuật ISA-TR88.00.02, nền của PackML (chương 3), có tên đầy đủ là "Machine and Unit States: An Implementation Example of ISA-88": trạng thái và chế độ vận hành được định nghĩa cho một unit, tức là cho một máy.

![Mô hình vật lý ISA-88 và ví dụ một máy đóng gói](../images/n1-mo-hinh-vat-ly-isa88.svg)

Với chương trình PLC của một máy, có thể dùng ba cấp dưới cùng như sau (ví dụ máy đóng gói):

| Cấp | Ví dụ | Trong chương trình |
|---|---|---|
| Unit | Cả máy đóng gói | `PRG_Machine`: chế độ, trạng thái của máy |
| Equipment module | Trạm cấp phôi, trạm dán nhãn | `FB_FeedStation`, `FB_LabelStation`: trình tự của từng trạm |
| Control module | Xi lanh, băng tải, motor, cảm biến | `FB_Cylinder`, `FB_ConveyorRev`: điều khiển từng thiết bị |

Cách làm gợi ý khi chia:
- **Cấp trên ra lệnh, cấp dưới báo trạng thái.** Trạm gọi method của xi lanh; xi lanh không cần biết trạm nào đang dùng nó.
- **Phối hợp giữa hai module cùng cấp thì để cấp trên lo.** Ví dụ trạm dán nhãn chờ tín hiệu "phôi sẵn sàng" của trạm cấp phôi: tín hiệu này nên đi qua chương trình của unit, để mỗi trạm vẫn thử riêng được.
- **Mỗi thiết bị là một instance FB.** Cùng một FB xi lanh dùng cho mọi xi lanh của máy.

### Module và lệnh trong hướng dẫn OOP của PLCopen
Khi thiết kế ứng dụng và thư viện hướng đối tượng, PLCopen tách hai khái niệm:
- **Module:** một phần của ứng dụng cùng chức năng phần mềm của nó, lồng nhau được theo nhiều cấp. Cơ cấu chấp hành, cảm biến hay một cụm máy đều có thể biểu diễn bằng module.
- **Lệnh (command):** một hành động cụ thể của module. Lệnh gán cho một module, hoặc cho một nhóm module cùng thực thi một interface.

Cách hiện thực:
- Mọi module thực thi một interface chung `IModule`. Module có chức năng riêng thì thực thi thêm interface chuyên biệt, ví dụ module trục thực thi `IAxis`.
- Mọi lệnh thực thi interface chung `ICommand` và tuân theo mô hình FB của PLCopen (bài 2 và bài 3 của chương này).
- Lệnh liên quan đến trục có một biến vào kiểu `IAxis` để biết sẽ tác động lên trục nào.

Theo PLCopen, cách làm này nối được hai cách dùng: các FB PLCopen Motion cổ điển vẫn dùng được như cũ, đồng thời điều khiển được qua interface mới. Nó còn mở ra khả năng như cấu hình lại ứng dụng ngay lúc đang chạy.

### Quy tắc của PLCopen về cấu trúc chương trình
Bộ quy tắc viết code của PLCopen có một số quy tắc liên quan trực tiếp đến cách chia module:

| Quy tắc | Nội dung | Mức quan trọng |
|---|---|---|
| N1 | Không dùng địa chỉ vật lý trong code, luôn khai báo biến | Cao |
| CP16 | Task chỉ gọi POU kiểu `PROGRAM`, không gán task trực tiếp cho function hay FB | Cao |
| CP6 | Function và FB không dùng `VAR_EXTERNAL` để truy cập biến toàn cục | Cao |
| CP18 | Hạn chế biến toàn cục, ưu tiên biến cục bộ | Cao |
| CP10 | Tránh để nhiều task cùng ghi một biến | Cao |
| CP26 | Mỗi biến toàn cục chỉ được một `PROGRAM` ghi | Thấp |
| CP12 | Mỗi đầu ra vật lý chỉ được ghi một lần trong một chu kỳ | Cao |

Lý do, theo PLCopen:
- **N1:** địa chỉ vật lý làm code khó chuyển sang PLC hãng khác, thậm chí sang một máy khác cùng hãng. Không có bảng ký hiệu thì cũng khó biết địa chỉ đó nối với thiết bị gì.
- **CP16:** tránh nhập nhằng về việc ai điều khiển lời gọi của các instance FB.
- **CP6:** FB không dính vào biến toàn cục thì dễ dùng lại. Thay vì đọc biến toàn cục, mở rộng danh sách tham số của FB.
- **CP18:** biến toàn cục chỉ thật sự cần khi trao đổi dữ liệu với bên ngoài chương trình hoặc với task khác.
- **CP12:** ghi một đầu ra nhiều lần trong chu kỳ làm hành vi khó đoán, và logic của đầu ra rải khắp nơi thì khó bảo trì. Nên chuẩn bị các biến trung gian trước, rồi ghi đầu ra ở một chỗ.

### Một cách bố trí chương trình của máy
Thứ tự gợi ý trong mỗi chu kỳ:
1. **Đọc vào:** đầu vào vật lý đã là biến có tên (N1).
2. **Unit:** xử lý chế độ và trạng thái của máy (chương 3).
3. **Equipment module:** gọi mỗi trạm một lần; trạm gọi các module điều khiển bên trong nó.
4. **Ghi ra:** gán đầu ra vật lý, mỗi đầu ra ở một chỗ (CP12).

## Ví dụ trên máy thực tế
Máy đóng gói có trạm cấp phôi và trạm dán nhãn. Task chính chỉ gọi `PRG_Machine`:

```
PROGRAM PRG_Machine
VAR
    fbFeed  : FB_FeedStation;    // equipment module: trạm cấp phôi
    fbLabel : FB_LabelStation;   // equipment module: trạm dán nhãn
    xRun    : BOOL;              // lệnh chạy của cả máy
END_VAR

// 1. Unit: lệnh chạy của máy (chương 3 thay bằng máy trạng thái PackML)
xRun := (xRun OR iBtnStart) AND NOT iBtnStop;

// 2. Equipment module: mỗi trạm gọi một lần trong chu kỳ
fbFeed (xRun := xRun, xPartIn := iFeedPart);
fbLabel(xRun := xRun AND fbFeed.xPartReady, xPartIn := iLabelPart);

// 3. Ghi ra: mỗi đầu ra vật lý gán ở một chỗ
qFeedPush   := fbFeed.xCylPush;
qLabelMotor := fbLabel.xMotor;
```

Bên trong `FB_FeedStation` là các module điều khiển, khai báo theo kiểu kết hợp như bài 4 chương 1:

```
FUNCTION_BLOCK FB_FeedStation
VAR
    fbConv : FB_ConveyorRev;     // control module: băng tải
    fbCylA : FB_Cylinder;        // control module: xi lanh đẩy
    fbCylB : FB_Cylinder;        // control module: xi lanh chặn
END_VAR
```

Phân tích:
- **Task chỉ gọi `PRG_Machine`** (CP16). Muốn biết máy chạy những gì, chỉ cần đọc chương trình này.
- **Không có địa chỉ vật lý.** `iFeedPart`, `qFeedPush`… là biến đã gán vào I/O trong cấu hình (N1).
- **Hai trạm không gọi nhau.** Trạm dán nhãn nhận tín hiệu phôi sẵn sàng qua `PRG_Machine`, nên từng trạm vẫn thử riêng được.
- **Đầu ra ghi ở cuối, mỗi đầu ra một dòng** (CP12).
- **Thêm trạm thứ ba** chỉ cần thêm một instance, một lời gọi và các dòng ghi ra của trạm đó.

## Lưu ý theo hãng
- **Omron Sysmac Studio (manual W504):**
  - Chương trình chạy theo task. Phần *Program Assignments* trong cài đặt task quy định mỗi task chạy những chương trình nào. Task chu kỳ chính (primary periodic task, mức ưu tiên 4) có sẵn và không xóa được.
  - Biến thiết bị (device variable) là cầu nối giữa chương trình và I/O của các slave, các Unit; được đăng ký trong I/O Map. Dùng biến thiết bị trong code thay cho địa chỉ là đúng tinh thần quy tắc N1.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
