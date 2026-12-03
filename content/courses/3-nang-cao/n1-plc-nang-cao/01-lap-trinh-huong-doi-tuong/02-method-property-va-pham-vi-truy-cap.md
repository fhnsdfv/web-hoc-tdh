---
title: "Method, property và phạm vi truy cập"
sources: [codesys-oop-help, plcopen-oop-guidelines, plcopen-compliant-libraries, plcopen-coding-guidelines]
terms: [method, property, access-specifier, encapsulation, instance, function-block]
verified: false
---

## Mục tiêu bài học
- Khai báo và gọi được method; hiểu biến của method sống bao lâu.
- Phân biệt việc chạy trong thân FB với việc chạy trong method.
- Dùng đúng bốn phạm vi truy cập và property để đóng gói dữ liệu.

## Lý thuyết

### Khai báo method
Cú pháp trong CODESYS:

```
METHOD <phạm vi truy cập> <tên method> : <kiểu trả về>
```

- **Phạm vi truy cập** và **kiểu trả về** đều không bắt buộc.
- Method có thể khai báo biến vào (`VAR_INPUT`), biến ra (`VAR_OUTPUT`), biến vào–ra (`VAR_IN_OUT`) và biến cục bộ (`VAR`), giống một function.
- Biến vào có giá trị đầu thì khi gọi có thể bỏ qua; đó là tham số tùy chọn.

Gọi method qua tên instance:

```
xOk := fbConv1.Start();
rPos := fbAxis.GetPos(iAxis := 2);
```

### Biến của method chỉ sống trong một lần gọi
Đây là điểm khác lớn nhất giữa method và FB:
- **Biến của method là biến tạm.** Mọi biến khai báo trong method được khởi tạo lại mỗi lần method được gọi. Method không "nhớ" được gì từ lần gọi trước.
- **Muốn nhớ thì dùng biến của FB.** Method truy cập trực tiếp được biến của instance chứa nó. Trạng thái cần giữ (đang chạy, đang lỗi, bộ định thời) phải khai báo ở FB.
- **Không đụng được biến tạm của FB.** Method không truy cập được biến `VAR_TEMP` của FB.

Khi một biến cục bộ của method trùng tên với biến của FB, biến cục bộ được ưu tiên. Muốn chỉ đúng biến của FB thì dùng con trỏ `THIS`: `THIS^.iCount := 0;`. `THIS` là con trỏ tới chính instance đang chạy, chỉ dùng được trong FB và method của FB.

### Thân FB và method: cái nào chạy khi nào
![Thân FB chạy mỗi chu kỳ, method chỉ chạy khi được gọi](../images/n1-than-fb-va-method.svg)

- **Thân FB** chạy khi instance được gọi, ví dụ `fbConv1();`. Theo quy tắc của PLCopen, mỗi instance nên được gọi không quá một lần mỗi chu kỳ.
- **Method** chỉ chạy khi có lệnh gọi, tại đúng chỗ gọi trong chương trình. Trong một chu kỳ, method có thể không chạy lần nào, hoặc chạy nhiều lần.

Hệ quả: phần việc phải làm **mỗi chu kỳ** thì đặt trong thân FB, không đặt trong method gọi theo sự kiện. Ví dụ:
- bộ định thời giám sát phản hồi;
- giám sát lỗi;
- ghi biến ra.

Một bộ định thời `TON` đặt trong method `Start()` chỉ được cập nhật vào chu kỳ có gọi `Start()`, nên sẽ không bao giờ đếm đủ thời gian.

Các FB mẫu của PLCopen làm theo đúng cách này: thân FB chạy một máy trạng thái mỗi chu kỳ, và gọi các method riêng (`PRIVATE`, `PROTECTED`) cho từng trạng thái.

### Bốn phạm vi truy cập
Theo trợ giúp của CODESYS:

| Từ khóa | Gọi được từ đâu |
|---|---|
| `PUBLIC` (hoặc bỏ trống) | Mọi nơi |
| `INTERNAL` | Chỉ trong cùng namespace, tức là trong cùng thư viện |
| `PROTECTED` | Chỉ trong chính FB đó và các FB dẫn xuất từ nó (bài 4) |
| `PRIVATE` | Chỉ trong chính FB đó. Method `PRIVATE` không được kế thừa |

Cách chọn:
- Chỉ để `PUBLIC` những method mà người dùng FB thật sự cần.
- Method chỉ phục vụ bên trong thì để `PRIVATE`, hoặc `PROTECTED` nếu FB dẫn xuất cần ghi đè.
- PLCopen nhắc phải dùng có chủ ý các từ khóa `ABSTRACT`, `FINAL`, `PRIVATE`…, vì chúng ảnh hưởng cả đến thời gian chạy.

Đây là **đóng gói dữ liệu**: dữ liệu bên trong chỉ thay đổi qua một số method đã định. Khi biến `xRunReq` chỉ được đổi trong `Start()` và `Stop()`, muốn biết vì sao băng tải chạy chỉ cần xem hai method này.

### Property
Property là một cặp method truy cập: **Get** để đọc và **Set** để ghi. Bên ngoài dùng property như một biến, nhưng mỗi lần đọc hoặc ghi thực chất là gọi Get hoặc Set. Nhờ vậy property vừa cho truy cập dữ liệu vừa lọc dữ liệu, ví dụ giới hạn giá trị khi ghi.

```
PROPERTY PUBLIC Speed : REAL
// Get
Speed := rSpeedReq;
// Set: tên property đóng vai biến vào
rSpeedReq := LIMIT(0.0, Speed, 100.0);
```

Một số điểm cần nhớ:
- **Không có trong chuẩn.** Property là phần mở rộng của CODESYS, không có trong IEC 61131-3. Chương trình dùng property khó chuyển sang nền tảng khác hơn.
- **Chỉ đọc hoặc chỉ ghi:** xóa bớt Get hoặc Set.
- **Khi theo dõi online:** CODESYS có hai cách hiển thị giá trị property.
  - Hiện giá trị lưu ở lần truy cập gần nhất: giá trị này có thể đã cũ nếu chương trình không còn truy cập property.
  - Gọi Get mỗi lần hiển thị: nếu Get có tác dụng phụ thì việc theo dõi cũng gây ra tác dụng phụ đó.

  Vì vậy nên viết Get chỉ đọc, không thay đổi gì.

## Ví dụ trên máy thực tế
Băng tải chạy bằng biến tần, có phản hồi chạy. Yêu cầu:
- lệnh chạy, dừng, xóa lỗi;
- tốc độ đặt từ 0 đến 100 %;
- báo lỗi nếu ra lệnh chạy mà sau 2 s chưa có phản hồi.

```
FUNCTION_BLOCK FB_ConveyorVfd
VAR_INPUT
    xRunFb    : BOOL;          // phản hồi chạy từ biến tần
END_VAR
VAR_OUTPUT
    xRun      : BOOL;          // lệnh chạy ra biến tần
    rSpeedRef : REAL;          // tốc độ đặt, %
    xFault    : BOOL;
END_VAR
VAR
    xRunReq   : BOOL;
    rSpeedReq : REAL := 50.0;
    tonFb     : TON;
END_VAR

// Thân FB: gọi mỗi chu kỳ
tonFb(IN := xRunReq AND NOT xRunFb, PT := T#2S);
IF tonFb.Q THEN
    xFault  := TRUE;
    xRunReq := FALSE;
END_IF
xRun      := xRunReq;
rSpeedRef := rSpeedReq;

METHOD PUBLIC Start : BOOL     // FALSE: không nhận lệnh vì đang lỗi
IF xFault THEN
    Start := FALSE;
ELSE
    xRunReq := TRUE;
    Start   := TRUE;
END_IF

METHOD PUBLIC Stop
xRunReq := FALSE;

METHOD PUBLIC Reset
xFault := FALSE;
```

Cộng thêm property `Speed` như ở trên. Chương trình gọi:

```
IF xBtnStart AND NOT fbConv1.Start() THEN
    xLampRefused := TRUE;      // báo cho người vận hành biết lệnh bị từ chối
END_IF
fbConv1.Speed := rHmiSpeed;    // nhập 120 thì lưu 100
fbConv1(xRunFb := xVfdRunning);
```

Phân tích:
- **Bộ định thời nằm trong thân FB**, nên được cập nhật mỗi chu kỳ dù `Start()` chỉ gọi một lần.
- **`Start()` trả về kết quả** để nơi gọi biết lệnh có được nhận không. Quy tắc của PLCopen yêu cầu thông tin lỗi trả về phải được kiểm tra; ở đây nơi gọi kiểm tra và báo đèn.
- **Property `Speed` tự giới hạn giá trị.** Không nơi nào ghi được tốc độ ngoài khoảng 0–100 %.

## Lưu ý theo hãng
- **CODESYS:** method và property được thêm bằng *Project → Add Object → Method* hoặc *Property*, nằm dưới FB hoặc program trong cây dự án. Method của interface chỉ có khai báo; nếu chép một method có code vào dưới interface, phần code bị xóa.
- **Omron Sysmac Studio:** manual W504 không mô tả method và property (bài 1). Cách gần nhất là tách mỗi thao tác thành một biến vào kiểu `BOOL` của FB, hoặc viết thành FB riêng.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
