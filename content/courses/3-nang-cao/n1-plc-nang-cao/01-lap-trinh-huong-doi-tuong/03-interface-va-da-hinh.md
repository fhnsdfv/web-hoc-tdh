---
title: "Interface và đa hình"
sources: [codesys-oop-help, plcopen-oop-guidelines, plcopen-coding-guidelines]
terms: [interface, polymorphism, dynamic-binding, method, instance, function-block]
verified: false
---

## Mục tiêu bài học
- Khai báo được interface và FB thực thi interface.
- Hiểu biến kiểu interface là tham chiếu, và method nào được gọi lúc chạy.
- Dùng interface để xử lý chung nhiều loại thiết bị khác nhau.

## Lý thuyết

### Interface là một "bản hợp đồng"
Interface là một tập các method (trong CODESYS có thêm property) **chỉ có khai báo, không có phần thực thi**. Interface không có biến, không có thân, không có action. Nó chỉ nói: "ai thực thi tôi thì phải có các method này, với đúng các tham số này".

```
INTERFACE I_Device
METHOD Reset
METHOD GetFault : BOOL
```

Một FB thực thi interface bằng từ khóa `IMPLEMENTS`:

```
FUNCTION_BLOCK FB_Cylinder IMPLEMENTS I_Device
```

Khi đó FB **phải** viết code cho mọi method của interface, với tên và các biến vào, ra, vào–ra giống hệt khai báo trong interface.

Theo trợ giúp CODESYS:
- **Nhiều interface:** một FB có thể thực thi nhiều interface: `IMPLEMENTS I_Device, I_Diagnostic`.
- **Interface mở rộng interface:** một interface có thể mở rộng một hay nhiều interface khác. Interface được phép kế thừa nhiều, còn FB thì không (bài 4).
- **Thêm method về sau:** nếu sau này thêm method vào interface, các FB đã thực thi nó **không tự được cập nhật**. Phải chạy lệnh *Implement Interface* để thêm method còn thiếu vào từng FB.

### Biến kiểu interface là một tham chiếu
Có thể khai báo biến có kiểu là một interface:

```
VAR
    itfDev : I_Device;
END_VAR
```

- **Là tham chiếu:** biến này luôn là một tham chiếu tới một instance FB đã thực thi interface đó. Bản thân nó không chứa dữ liệu của thiết bị.
- **Phải gán trước khi gọi:** phải gán một instance cho biến, ví dụ `itfDev := fbCylA;`, rồi mới gọi được method. Trước lần gán đầu tiên, biến có giá trị 0 và chưa gọi method được. Khi chưa chắc biến đã được gán, kiểm tra trước: `IF itfDev <> 0 THEN … END_IF`.
- **Đổi được lúc chạy:** instance mà biến tham chiếu tới có thể thay đổi lúc chạy.

### Liên kết động và đa hình
Khi gọi `itfDev.Reset()`, chương trình biên dịch chưa biết `itfDev` đang tham chiếu tới xi lanh hay băng tải. Lúc chạy, `Reset` của **kiểu FB thật** mới được gọi. Đó là **liên kết động**.

Nhờ liên kết động, cùng một dòng lệnh có thể làm những việc khác nhau tùy đối tượng. Đó là **đa hình**:
- `Reset()` của xi lanh xóa lỗi hành trình;
- `Reset()` của băng tải xóa lỗi phản hồi biến tần;
- nơi gọi không cần biết thiết bị là loại gì.

![Mảng interface tham chiếu tới nhiều loại FB khác nhau](../images/n1-interface-va-da-hinh.svg)

### Ví dụ trong tài liệu PLCopen: bộ xử lý lỗi chung
Trong ví dụ nồi hơi, PLCopen xây một FB xử lý lỗi theo dõi mọi FB thiết bị:
- **Danh sách chỉ chứa interface.** Bộ xử lý lỗi giữ một mảng các tham chiếu kiểu interface, không giữ con trỏ tới từng loại FB cụ thể.
- **Đăng ký thiết bị bằng method.** Mỗi thiết bị được đưa vào danh sách bằng method `AttachDevice`, gỡ ra bằng `DetachDevice`.
- **Hỏi trạng thái bằng một method chung.** Mỗi chu kỳ, bộ xử lý lỗi duyệt mảng và gọi cùng một method để lấy trạng thái của từng thiết bị, rồi tạo danh sách thông báo lỗi.
- **Thêm loại thiết bị mới không phải sửa gì.** Loại thiết bị mới chỉ cần thực thi interface là gắn được vào bộ xử lý lỗi.

PLCopen cũng gợi ý một cải tiến: thay vì bộ xử lý lỗi hỏi tuần tự mọi thiết bị, thiết bị tự báo khi trạng thái thay đổi (mẫu thiết kế Observer).

### Thiết kế interface
- **Nhỏ và đúng việc.** Interface chỉ nên chứa những method mà nơi dùng thật sự cần. Bộ xử lý lỗi chỉ cần đọc trạng thái, nên interface của nó không cần method chạy, dừng. PLCopen gọi đây là nguyên tắc tách interface (bài 4).
- **Đặt tên dễ nhận ra.** Nên có tiền tố riêng cho interface, ví dụ `I_` hay `I` như `IModule`, `IAxis` trong tài liệu PLCopen. Bộ quy tắc của PLCopen có quy tắc riêng về tiền tố cho kiểu do người dùng định nghĩa.
- **Hạn chế sửa interface đã phát hành.** Mọi FB thực thi interface đều phải sửa theo.

## Ví dụ trên máy thực tế
Một trạm có hai xi lanh và một băng tải. Yêu cầu:
- sau khi nhấn nút Reset, xóa lỗi mọi thiết bị;
- đèn lỗi chung sáng khi có bất kỳ thiết bị nào lỗi.

Cả `FB_Cylinder` và `FB_ConveyorVfd` (bài 2) đều khai báo `IMPLEMENTS I_Device` và có `Reset`, `GetFault`.

```
PROGRAM PRG_Station
VAR
    fbCylA, fbCylB : FB_Cylinder;
    fbConv         : FB_ConveyorVfd;
    aDev           : ARRAY[1..3] OF I_Device;
    i              : INT;
    xAnyFault      : BOOL;
    xInit          : BOOL := TRUE;
END_VAR

IF xInit THEN                  // gán một lần khi khởi động
    aDev[1] := fbCylA;
    aDev[2] := fbCylB;
    aDev[3] := fbConv;
    xInit := FALSE;
END_IF

xAnyFault := FALSE;
FOR i := 1 TO 3 DO
    IF aDev[i] <> 0 THEN
        IF xBtnReset THEN
            aDev[i].Reset();
        END_IF
        xAnyFault := xAnyFault OR aDev[i].GetFault();
    END_IF
END_FOR
qLampFault := xAnyFault;
```

Thân của từng FB thiết bị vẫn được gọi riêng mỗi chu kỳ, ví dụ `fbCylA(...)`. Mảng interface chỉ dùng để gọi method chung.

Khi trạm có thêm một bàn xoay, chỉ cần:
1. viết `FB_RotaryTable IMPLEMENTS I_Device`;
2. tăng kích thước mảng và gán thêm một phần tử.

Vòng `FOR` xóa lỗi và tính đèn lỗi giữ nguyên. Nếu không dùng interface, mỗi lần thêm thiết bị lại phải sửa cả đoạn xóa lỗi lẫn đoạn tính đèn.

## Lưu ý theo hãng
- **CODESYS, sửa chương trình online (online change):**
  - Với trình biên dịch trước bản 3.4.1.0: khi biến của một FB thay đổi, các instance bị chép sang vùng nhớ mới, nhưng tham chiếu interface vẫn trỏ vào vùng nhớ cũ.
  - Từ bản 3.4.1.0: CODESYS tự cập nhật lại các tham chiếu interface. Việc này cần thêm code và thời gian, nên có thể gây dao động thời gian chu kỳ (jitter) khi có nhiều đối tượng. Trước khi online change, CODESYS hiện số biến và tham chiếu interface bị ảnh hưởng để người dùng quyết định chạy tiếp hay hủy.
- **Omron Sysmac Studio:** manual W504 không mô tả interface. Muốn xử lý chung nhiều thiết bị, có thể cho mọi FB thiết bị cùng một bộ biến chuẩn (ví dụ `Error`, `ErrorID`) theo mô hình ở chương 2, rồi gom các biến đó vào một mảng cấu trúc.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
