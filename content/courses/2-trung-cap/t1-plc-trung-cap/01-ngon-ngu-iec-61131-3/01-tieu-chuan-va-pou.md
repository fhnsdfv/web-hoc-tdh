---
title: "Tiêu chuẩn IEC 61131-3 và POU"
sources: [wiki-iec-61131-3, kuphaldt-lia, codesys-pou-help, omron-w501-nj-nx-software]
terms: [iec-61131-3, pou, function-plc, function-block, plc-task, global-variable, local-variable]
verified: false
---

## Mục tiêu bài học
- Biết IEC 61131-3 quy định những gì và vì sao nên học theo nó.
- Phân biệt ba loại POU: program, function, function block.
- Hiểu program được gọi bởi task.

## Lý thuyết

### IEC 61131-3 là gì
IEC 61131 là bộ tiêu chuẩn về PLC gồm 10 phần; **phần 3** quy định **kiến trúc phần mềm** và **ngôn ngữ lập trình** của chương trình điều khiển.
- Bản đầu tiên ra năm 1993.
- Bản thứ ba năm 2013 bổ sung lập trình hướng đối tượng (học ở N1).
- Bản hiện hành là bản thứ tư, tháng 5/2025.

Kuphaldt nhận xét: phần lớn hãng PLC ít nhất đều cố gắng tuân theo IEC 61131-3. Vì vậy học theo tiêu chuẩn này thì chuyển sang PLC hãng khác dễ hơn; kể cả PLC không theo đúng tiêu chuẩn thì các nguyên lý vẫn áp dụng được.

Hãng thường thêm phần mở rộng riêng. Ví dụ manual Omron W501 ghi bộ điều khiển NJ/NX theo IEC 61131-3 nhưng có cải tiến riêng của Omron.

### POU: đơn vị tổ chức chương trình
Mã chương trình được viết trong các **POU** (program organization unit). Có ba loại:

| | Program | Function block (FB) | Function |
|---|---|---|---|
| Giữ giá trị giữa các lần gọi | Có | Có, **mỗi instance một bản** | Không |
| Gọi qua instance | Không có instance | Bắt buộc khai báo instance | Gọi trực tiếp |
| Kết quả | Một hay nhiều giá trị | Một hay nhiều đầu ra | Đúng **một** giá trị |
| Ai gọi được | Task, program, FB | Program, FB | Program, FB, function |
| Ví dụ | Chương trình chính của máy | Timer, counter, FB xi lanh | ADD, MAX, SQRT, hàm đổi thang đo |

Theo CODESYS và Omron W501:
- **Function** không lưu trạng thái: cùng đầu vào thì luôn cùng đầu ra. Vì thế function **không** được dùng FB bên trong (W501), và không nên dùng biến toàn cục (CODESYS).
- **Function block** giữ giá trị biến nội và đầu ra tới lần gọi sau, nên dùng được cho timer, counter, trình tự. Cùng đầu vào chưa chắc cùng đầu ra.
- **Program** không có instance; thứ tự chạy các program do **task** quyết định. Program không được gọi từ function.

![Task gọi program; program gọi FB qua instance và gọi function](../images/t1-pou.svg)

### Cấu hình, tài nguyên, tác vụ
IEC 61131-3 còn quy định phần **cấu hình** (configuration): tài nguyên xử lý, vùng nhớ I/O, chu kỳ chạy, số task.
- **Task** quyết định program nào chạy và chạy theo chu kỳ nào.
- Omron W501: thực thi task là thực thi các program gán vào task đó; một task gán được tới 128 program; dự án phải có ít nhất một program.

### Biến thay cho địa chỉ
W501 nêu một điểm khác với PLC kiểu cũ: mọi dữ liệu truy cập qua **biến**; CPU tự cấp vùng nhớ, người lập trình không cần nhớ địa chỉ vật lý. Biến khai báo trong POU là **biến cục bộ**; biến dùng chung cho mọi POU là **biến toàn cục**.

## Ví dụ trên máy thực tế
**Máy dán nhãn, tổ chức theo POU:**
- Task chính chu kỳ cố định gọi các program: `P_IO`, `P_State`, `P_Unit`, `P_Alarm`…
- `P_Unit` gọi 3 instance của FB xi lanh: `Cyl_Push`, `Cyl_Lift`, `Cyl_Clamp`. Mỗi instance có timer, trạng thái riêng.
- Đổi giá trị analog sang mm dùng một **function** `F_Scale`, vì phép tính không cần nhớ gì giữa các lần gọi.

## Lưu ý theo hãng
- **Omron NJ/NX:** có đủ ba loại POU; FB của hãng gọi là FB instruction, function của hãng gọi là FUN instruction (W501).
- **Inovance H5U:** hỗ trợ FB/FC viết bằng ladder (H5U user guide); tra manual lập trình của H5U để biết khác biệt giữa FB và FC trước khi dùng.
- **Omron CP1E:** dùng địa chỉ bộ nhớ (CIO, W, D…), không phải PLC kiểu biến như NJ/NX (khóa C3).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
