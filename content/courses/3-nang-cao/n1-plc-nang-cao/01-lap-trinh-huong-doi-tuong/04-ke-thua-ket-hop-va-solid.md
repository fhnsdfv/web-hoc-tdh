---
title: "Kế thừa, kết hợp và các nguyên tắc SOLID"
sources: [codesys-oop-help, beckhoff-tc3-super, beckhoff-tc3-method, beckhoff-tc3-abstract, plcopen-oop-guidelines, plcopen-compliant-libraries]
terms: [inheritance, composition, method-override, polymorphism, interface, function-block]
verified: false
---

## Mục tiêu bài học
- Viết được FB dẫn xuất bằng `EXTENDS`, ghi đè method và gọi lại FB cơ sở bằng `SUPER`.
- Phân biệt kế thừa và kết hợp, biết khi nào dùng cái nào.
- Nắm năm nguyên tắc SOLID và chi phí thời gian chạy của OOP trên PLC.

## Lý thuyết

### Kế thừa bằng EXTENDS
```
FUNCTION_BLOCK FB_ConveyorRev EXTENDS FB_ConveyorVfd
```

Theo trợ giúp CODESYS, FB dẫn xuất:
- **Có mọi thứ của FB cơ sở:** chứa toàn bộ dữ liệu và method của FB cơ sở, rồi thêm phần riêng của nó.
- **Dùng thay được FB cơ sở:** một instance của FB dẫn xuất dùng được ở mọi chỗ cần FB cơ sở.
- **Ghi đè được method:** FB dẫn xuất được định nghĩa lại một method cùng tên, cùng biến vào, cùng biến ra với method của FB cơ sở.
- **Không trùng tên biến:** FB dẫn xuất không được khai báo biến trùng tên với biến của FB cơ sở. Trình biên dịch báo lỗi; ngoại lệ duy nhất là biến `VAR_TEMP` của FB cơ sở.
- **Chỉ kế thừa đơn:** mỗi FB chỉ mở rộng được một FB cơ sở. Muốn "giống" nhiều thứ thì thực thi nhiều interface (bài 3).

**Con trỏ SUPER** trỏ tới phần FB cơ sở của chính instance:
- `SUPER^.Start()` gọi method `Start` của FB cơ sở, kể cả khi FB dẫn xuất đã ghi đè `Start`.
- Trong TwinCAT 3, `SUPER^();` đặt trong thân FB dẫn xuất sẽ chạy thân của FB cơ sở.

**ABSTRACT và FINAL** (theo manual TwinCAT 3 của Beckhoff):
- **`ABSTRACT`** dùng được cho FB, method và property.
  - Method hay property trừu tượng chỉ có khai báo, không có phần thực thi.
  - FB có method hay property trừu tượng thì bản thân FB cũng phải khai báo `ABSTRACT`. FB trừu tượng không tạo instance được.
  - FB dẫn xuất phải viết phần thực thi cho các method, property đó; nếu không thì nó cũng phải là `ABSTRACT`.
  - Interface giống một FB "trừu tượng hoàn toàn": chỉ có method và property trừu tượng.
- **`FINAL`** đặt cho method hay property: FB dẫn xuất không được ghi đè.

### Mẫu "khung cố định, chi tiết ghi đè" của PLCopen
Thư viện mẫu của PLCopen dùng kế thừa theo một cách rất rõ ràng:
- **FB cơ sở giữ phần cố định.** Ví dụ `ETrig` chạy một máy trạng thái chung trong thân FB. Các method xử lý từng trạng thái được khai báo `PRIVATE FINAL`: đây là phần cốt lõi, không ai được sửa.
- **FB dẫn xuất viết phần riêng.** Phần riêng của ứng dụng nằm trong các method `PROTECTED` như `CyclicAction` (làm việc chính), `ResetAction` (dọn dẹp, khởi tạo lại). PLCopen gọi các method này là "khuôn mẫu", phải viết lại theo yêu cầu thật của ứng dụng.
- **Không dùng trực tiếp FB cơ sở.** FB cơ sở không dùng thẳng trong ứng dụng. Muốn dùng thì tạo FB dẫn xuất và ghi đè các method `PROTECTED`.

Điều này chạy được nhờ liên kết động: khi một method gọi method khác của cùng FB, method của FB dẫn xuất (nếu có ghi đè) sẽ được gọi.

![Kế thừa ("là một") và kết hợp ("có một")](../images/n1-ke-thua-va-ket-hop.svg)

### Kết hợp: "có một" thay vì "là một"
- **Kế thừa** là quan hệ "là một": băng tải đảo chiều *là một* băng tải biến tần.
- **Kết hợp** là quan hệ "có một": trạm cấp phôi *có một* băng tải và *có hai* xi lanh, khai báo bằng các instance bên trong FB trạm.

Ví dụ nồi hơi của PLCopen cho thấy giới hạn của kế thừa:
1. Lúc đầu, mọi FB thiết bị kế thừa từ một FB mô hình hành vi.
2. Đến khi muốn thêm tính năng chung cho mọi thiết bị (ví dụ tên đầy đủ để báo lỗi), thì không còn cách kế thừa thêm, vì mỗi FB chỉ có một FB cơ sở và chỗ đó đã bị dùng.
3. Lời giải: đổi sang kết hợp. Mô hình hành vi trở thành một biến thành viên. Nó được "tiêm" vào từ bên ngoài qua một property (dependency injection), còn các FB thiết bị chuyển sang kế thừa từ một FB cơ sở thiết bị mới do người lập trình tự viết.

Về lựa chọn giữa hai cách, PLCopen tóm tắt:
- nhiều nhà thiết kế OOP khuyên ưu tiên kết hợp, chỉ kế thừa khi cần;
- kinh nghiệm cho thấy kết hợp phù hợp hơn trong đa số trường hợp, nhưng không có nghĩa phải tránh kế thừa;
- mỗi cách đều có chỗ dùng đúng của nó.

### Năm nguyên tắc SOLID
PLCopen khuyên áp dụng SOLID khi thiết kế ứng dụng và thư viện tự động hóa:

| Nguyên tắc | Ý chính | Ví dụ trong PLC |
|---|---|---|
| **S** – Trách nhiệm đơn nhất | Mỗi FB chỉ lo một việc | FB xi lanh điều khiển xi lanh, không tự vẽ màn hình HMI |
| **O** – Đóng/mở | Mở để mở rộng, đóng để sửa đổi | Thêm hành vi bằng FB dẫn xuất hay FB mới thực thi interface, không sửa FB đã chạy ổn |
| **L** – Thay thế Liskov | Đối tượng dẫn xuất phải thay được đối tượng cơ sở mà không làm sai chương trình | `FB_ConveyorRev` dùng ở mọi chỗ cần `FB_ConveyorVfd` mà vẫn đúng |
| **I** – Tách interface | Interface nhỏ, đúng nhu cầu của nơi dùng | Bộ xử lý lỗi chỉ cần interface đọc trạng thái (bài 3) |
| **D** – Đảo phụ thuộc | Phụ thuộc vào cái trừu tượng (interface), không phụ thuộc FB cụ thể | Bộ xử lý lỗi làm việc với `I_Device`, không biết `FB_Cylinder` là gì |

Trong ví dụ nồi hơi, PLCopen áp dụng nguyên tắc đóng/mở như sau:
- code trong thân các FB cũ được chép nguyên vào method `CyclicAction` của mô hình hành vi;
- FB giữ nguyên chức năng, code cũ không phải sửa, nhưng từ đó FB đã "mở" để mở rộng.

### Chi phí khi chạy trên PLC
PLCopen nhắc rằng PLC khác máy tính văn phòng: chỉ cần thêm một chút thời gian chạy trong mỗi chu kỳ cũng thường đã đáng kể.
- **Phần cứng:** tùy phần cứng, một lời gọi method qua liên kết động có thể tốn thời gian hơn hẳn, hoặc gần như không khác, so với gọi một chương trình con thường. Bộ nhớ đệm (cache) của CPU ảnh hưởng nhiều.
- **Trình biên dịch:** cách hãng hiện thực interface, method, property, tham chiếu phải phù hợp với PLC. Việc sửa chương trình online và gỡ lỗi cũng phải tính đến.
- **Người viết chương trình:**
  - dùng có chủ ý `ABSTRACT`, `FINAL`, `PRIVATE`;
  - để ý biến cục bộ được khởi tạo lúc nào, vì khởi tạo một cấu trúc dữ liệu lớn ở mỗi lần gọi có thể tốn nhiều thời gian.

Cách làm thực tế: đo thời gian chu kỳ trước và sau khi áp dụng OOP trên đúng phần cứng sẽ dùng.

## Ví dụ trên máy thực tế
Cần thêm băng tải chạy được hai chiều. Thay vì sửa `FB_ConveyorVfd` (bài 2) đang chạy tốt ở nhiều máy, viết FB dẫn xuất (cú pháp TwinCAT 3):

```
FUNCTION_BLOCK FB_ConveyorRev EXTENDS FB_ConveyorVfd
VAR_OUTPUT
    xRev : BOOL;                    // lệnh chạy ngược ra biến tần
END_VAR

SUPER^();                           // chạy thân FB cơ sở: giám sát, ghi ra

METHOD PUBLIC Start : BOOL          // ghi đè: Start luôn là chạy thuận
xRev  := FALSE;
Start := SUPER^.Start();

METHOD PUBLIC StartReverse : BOOL
xRev         := TRUE;
StartReverse := SUPER^.Start();
```

Phân tích:
- **Không sửa FB cũ** (nguyên tắc đóng/mở). Mọi máy đang dùng `FB_ConveyorVfd` không bị ảnh hưởng.
- **Dùng lại logic cũ.** Việc kiểm tra lỗi trước khi nhận lệnh vẫn nằm ở `SUPER^.Start()`, không chép lại.
- **Vẫn dùng chung được.** `FB_ConveyorRev` vẫn thực thi `I_Device` vì kế thừa từ `FB_ConveyorVfd`, nên vòng xóa lỗi ở bài 3 dùng được cho nó mà không sửa gì (nguyên tắc Liskov).

Còn trạm cấp phôi thì nên dùng kết hợp: `FB_FeedStation` khai báo bên trong một `FB_ConveyorRev` và hai `FB_Cylinder`, rồi có method `Feed()` điều phối chúng. Trạm không phải "là một" băng tải, nên không kế thừa từ băng tải.

## Lưu ý theo hãng
- **CODESYS:** khi thêm method hay property dưới một FB dẫn xuất, hộp thoại thêm đối tượng liệt kê sẵn các method có thể ghi đè của FB cơ sở. Method `PRIVATE` không có trong danh sách vì không được kế thừa.
- **Beckhoff TwinCAT 3:** `SUPER^();` gọi thân FB cơ sở, `SUPER^.Method()` gọi method của FB cơ sở. Từ khóa `FINAL` được thêm tay vào khai báo method, cạnh phạm vi truy cập.
- **Omron Sysmac Studio:** manual W504 không mô tả kế thừa. Có thể làm theo cách PLCopen nêu cho môi trường không có OOP: coi FB cơ sở như một bản mẫu, chép thành FB mới rồi thay phần gọi method `PROTECTED` bằng code riêng của ứng dụng.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
