---
title: "Từ khối chức năng đến đối tượng: bản 3 của IEC 61131-3 bổ sung gì"
sources: [plcopen-oop-guidelines, codesys-oop-help, beckhoff-tc3-plc-intro, omron-w504-sysmac-studio, inovance-codesys, plcopen-coding-guidelines, plcopen-compliant-libraries]
terms: [object-oriented-programming, function-block, class, instance, method, interface, inheritance, namespace]
verified: false
---

## Mục tiêu bài học
- Thấy được FB đã mang sẵn ý tưởng "đối tượng" ở mức nào.
- Nắm các thành phần hướng đối tượng mà bản 3 của IEC 61131-3 bổ sung.
- So sánh OOP trong PLC với OOP trong C++, Java, C#, và biết khi nào nên dùng.

## Lý thuyết

### FB là điểm xuất phát
Ở khóa T1, mỗi thiết bị lặp lại (xi lanh, động cơ, van) được viết thành một FB, rồi khai báo nhiều instance.
- **Kiểu FB** mô tả dữ liệu (biến vào, ra, biến trong) và một phần thân xử lý.
- **Instance** là một bản sao có tên của cấu trúc dữ liệu đó. Instance giữ nguyên giá trị các biến từ lần gọi này sang lần gọi sau.

Như vậy FB đã gói dữ liệu và xử lý vào một chỗ, rất gần với khái niệm đối tượng. Điều còn thiếu ở bản 2 (năm 2003) là:
- mỗi FB chỉ có một phần thân; muốn có nhiều thao tác riêng thì phải thêm biến vào, hoặc dùng action (PLCopen xem action là cách gần tương đương với method);
- không có cách nói "các FB khác nhau này dùng chung một kiểu giao tiếp";
- không tạo được FB mới bằng cách mở rộng một FB có sẵn.

### Bản 3 bổ sung những gì
Theo PLCopen, bản 3 của IEC 61131-3 tích hợp các tính năng hướng đối tượng: lớp, method, interface, tính năng OOP cho FB, và namespace. Bản 3 tương thích ngược hoàn toàn với bản 2, nên chương trình cũ vẫn hợp lệ.

Các định nghĩa chính (viết lại theo tài liệu của PLCopen):

| Khái niệm | Ý nghĩa |
|---|---|
| **Lớp (class)** | Một loại đơn vị chương trình mới, gồm một cấu trúc dữ liệu và một tập method thao tác trên dữ liệu đó |
| **Method** | Giống một function, nhưng chỉ được định nghĩa bên trong FB hoặc lớp, và tự truy cập được biến của instance. Ví dụ: một nồi hơi có method `Fill` và `HeatUp` |
| **Interface** | Một tập các method chỉ có khai báo, không có phần thực thi. PLCopen ví interface như mặt bích động cơ: mô tả đường kính lỗ, khoảng cách lỗ, cỡ trục, nhưng bản thân nó không phải động cơ |
| **Kế thừa** | Tạo lớp, kiểu FB hoặc interface mới dựa trên một cái đã có. Cái có trước gọi là kiểu cơ sở, cái tạo ra gọi là kiểu dẫn xuất |
| **Ghi đè (override)** | Kiểu dẫn xuất viết lại thân của một method cùng chữ ký với method của kiểu cơ sở |
| **Liên kết động** | Method nào thực sự chạy được quyết định lúc chạy, theo kiểu thật của instance hoặc interface |
| **Namespace** | Nhóm tên các kiểu dữ liệu, function, FB để tránh trùng tên giữa các thư viện |

**Chữ ký** của một method gồm tên method, cùng tên, kiểu và thứ tự của mọi tham số (vào, ra, vào–ra) và kiểu giá trị trả về.

![FB của bản 2 và FB của bản 3](../images/n1-fb-ban-2-va-ban-3.svg)

### So sánh với các ngôn ngữ OOP khác
PLCopen so sánh như sau (dấu "~" nghĩa là có cách làm gần tương đương):

| Tính năng | IEC 61131-3 bản 2 | IEC 61131-3 bản 3 | C++ | Java | C# |
|---|---|---|---|---|---|
| Nhiều ngôn ngữ lập trình (LD, FBD, ST…) | có | có | không | không | không |
| Trộn OOP với lập trình thủ tục | không | có | có | không | không |
| Lớp | ~ (FB) | có | có | có | có |
| Method | ~ (action) | có | có | có | có |
| Interface | không | có | không | có | có |
| Đa hình | không | có | một phần | có | có |
| Property | không | không | không | không | có |
| Cấp phát bộ nhớ động (`new`) | không | không | có | có | có |

Hai dòng cuối đáng chú ý:
- **Property không có trong chuẩn.** CODESYS có property, nhưng tài liệu CODESYS ghi rõ đây là phần mở rộng của IEC 61131-3. Bài 2 sẽ nói thêm.
- **Không cấp phát bộ nhớ động.** Mọi instance được khai báo sẵn và có chỗ cố định trong bộ nhớ. Bộ quy tắc viết code của PLCopen cấm dùng cấp phát động, kể cả khi PLC có cung cấp tính năng này. Lý do PLCopen nêu: cấp phát động có thể gây rò rỉ bộ nhớ, cạn bộ nhớ, dữ liệu không nhất quán và hành vi không xác định trước.

### Khi nào nên dùng OOP
- **Không bắt buộc.** Lập trình kiểu cũ và OOP có thể dùng song song, mỗi kiểu ở chỗ nó phù hợp nhất. Mục tiêu của nhóm làm việc PLCopen là hướng dẫn dùng OOP *bên cạnh* cách làm cũ, không thay thế.
- **Lợi ích:** theo PLCopen, các khái niệm OOP giúp chương trình dễ đọc hơn, chia module tốt hơn, và dễ bảo trì hơn. Đây cũng là bối cảnh của khóa này: dự án lớn, nhiều máy, nhiều người cùng làm.
- **Phải chọn từ đầu.** Khi bắt đầu dùng OOP có nhiều lựa chọn: chỉ dùng method hay vẫn cho đọc biến trực tiếp, có dùng interface không, ưu tiên kết hợp hay kế thừa… Mỗi lựa chọn tạo ra một "phong cách" khác nhau. Một đội nên thống nhất các lựa chọn này trước khi viết.
- **Chi phí:** người đọc chương trình phải hiểu OOP; trên một số phần cứng, gọi method qua liên kết động tốn thời gian hơn hẳn gọi chương trình con thường (bài 4).

## Ví dụ trên máy thực tế
Một dây chuyền có nhiều băng tải giống nhau. Mỗi băng tải chỉ cần lệnh chạy và dừng.

**Cách viết theo bản 2:** lệnh đi vào qua biến vào.

```
FUNCTION_BLOCK FB_Conveyor
VAR_INPUT
    xStart : BOOL;
    xStop  : BOOL;
END_VAR
VAR_OUTPUT
    xMotor : BOOL;     // lệnh chạy động cơ
END_VAR

IF xStop THEN
    xMotor := FALSE;
ELSIF xStart THEN
    xMotor := TRUE;
END_IF
```

Gọi: `fbConv1(xStart := xBtnStart, xStop := xBtnStop);`

**Cách viết có method (bản 3):** lệnh là các method, thân FB chỉ còn phần chạy mỗi chu kỳ.

```
FUNCTION_BLOCK FB_Conveyor
VAR_OUTPUT
    xMotor : BOOL;
END_VAR
VAR
    xRunReq : BOOL;    // chỉ các method mới đổi biến này
END_VAR

xMotor := xRunReq;     // thân FB: gọi đúng một lần mỗi chu kỳ

METHOD PUBLIC Start
xRunReq := TRUE;

METHOD PUBLIC Stop
xRunReq := FALSE;
```

Gọi:

```
IF xBtnStart THEN fbConv1.Start(); END_IF
IF xBtnStop  THEN fbConv1.Stop();  END_IF
fbConv1();
```

Hai cách cho cùng kết quả, nhưng có hai điểm khác:
- **Thứ tự ưu tiên:** ở cách 1, Stop ưu tiên vì nằm trong `IF` trước. Ở cách 2, nếu cả hai nút cùng nhấn thì method gọi sau cùng thắng; ở đây `Stop()` gọi sau nên Stop vẫn ưu tiên. Khi đổi sang method, phải xem lại thứ tự gọi.
- **Đọc chương trình:** `fbConv1.Start()` nói rõ ý định hơn việc gán một biến vào. Khi băng tải có thêm thao tác (chạy chậm, đảo chiều), mỗi thao tác là một method riêng thay vì thêm biến vào.

## Lưu ý theo hãng
- **CODESYS và các nền tảng dựa trên CODESYS:** có method, interface, property và kế thừa (từ khóa `EXTENDS`, `IMPLEMENTS`).
- **Inovance:** bộ điều khiển chuyển động AM600, AM400 được lập trình bằng InoProShop, phần mềm dựa trên CODESYS. IPC AC800, AC700 cũng lập trình bằng các ngôn ngữ của CODESYS. Mức hỗ trợ OOP cụ thể cần kiểm tra trong phần trợ giúp của phiên bản phần mềm đang dùng.
- **Beckhoff TwinCAT 3:** hỗ trợ OOP theo bản 3 trong mọi ngôn ngữ IEC 61131-3. Beckhoff cũng nhấn mạnh OOP không bắt buộc, có thể trộn với cách viết thủ tục.
- **Omron Sysmac Studio:** manual vận hành (W504, bản E1-48) mô tả namespace cho kiểu dữ liệu, function và FB, nhưng không có mục nào về method, interface hay kế thừa. Theo PLCopen, mô hình FB chuẩn ở chương 2 không cần tính năng nào của bản 3: mọi lời gọi method đều thay được bằng chính đoạn code của method. Vì vậy chương 2 vẫn áp dụng được trên NJ/NX.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
