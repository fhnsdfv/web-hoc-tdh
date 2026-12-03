## Ý chính
- **IEC 61131-3 bản 3** (2013) thêm lập trình hướng đối tượng: method, interface, kế thừa cho FB, lớp và namespace. Bản 3 tương thích ngược với bản 2. Property là phần mở rộng của CODESYS, không có trong chuẩn. Dùng OOP là lựa chọn, không bắt buộc.
- **Method:**
  - Chỉ chạy khi được gọi; biến của method là biến tạm, khởi tạo lại mỗi lần gọi.
  - Việc phải làm mỗi chu kỳ (bộ định thời, giám sát lỗi, ghi biến ra) đặt trong thân FB.
- **Phạm vi truy cập:**
  - `PUBLIC`: mọi nơi.
  - `INTERNAL`: cùng namespace.
  - `PROTECTED`: FB đó và FB dẫn xuất.
  - `PRIVATE`: chỉ FB đó, không kế thừa.
  
  Property gồm Get/Set, dùng để đọc và lọc dữ liệu.
- **Interface:**
  - Là bản hợp đồng chỉ có khai báo.
  - Biến kiểu interface là tham chiếu, bằng 0 khi chưa gán.
  - Liên kết động gọi method của kiểu FB thật, nhờ đó có đa hình.
- **Kế thừa** (`EXTENDS`):
  - FB dẫn xuất có mọi thứ của FB cơ sở và dùng thay được FB cơ sở.
  - Chỉ kế thừa đơn.
  - `SUPER^` gọi phần của FB cơ sở. `ABSTRACT` là chưa có phần thực thi; `FINAL` là không cho ghi đè.
- **Kết hợp** ("có một") thường phù hợp hơn kế thừa ("là một"), nhưng không có nghĩa phải tránh kế thừa. Mẫu của PLCopen: FB cơ sở giữ phần cố định `PRIVATE FINAL`, FB dẫn xuất ghi đè các method `PROTECTED`.
- **SOLID:** trách nhiệm đơn nhất, đóng/mở, thay thế Liskov, tách interface, đảo phụ thuộc.
- **Chi phí khi chạy:** gọi method qua liên kết động có thể tốn thời gian hơn, tùy phần cứng. Cần đo thời gian chu kỳ trên đúng phần cứng sẽ dùng.

## Công thức cần nhớ
```
METHOD <phạm vi> <tên> : <kiểu trả về>
FUNCTION_BLOCK FB_B EXTENDS FB_A IMPLEMENTS I_X, I_Y
SUPER^();             // thân FB cơ sở (TwinCAT 3)
SUPER^.Start();       // method của FB cơ sở
IF itf <> 0 THEN itf.Reset(); END_IF
```

## Tự kiểm tra
1. Vì sao bộ định thời giám sát phản hồi không nên đặt trong method `Start()`?
2. Biến `aDev[i]` kiểu `I_Device` chưa được gán. Nên làm gì trước khi gọi `aDev[i].Reset()`?
3. Trạm cấp phôi gồm một băng tải và hai xi lanh. Nên kế thừa từ băng tải hay kết hợp?
4. Trên PLC không có OOP, làm theo mẫu FB của PLCopen thế nào?

<details><summary>Đáp án</summary>
1. Method chỉ chạy khi được gọi, nên bộ định thời chỉ được cập nhật trong chu kỳ có gọi <code>Start()</code> và không đếm đủ thời gian.<br>2. Kiểm tra <code>IF aDev[i] &lt;&gt; 0 THEN</code>: trước lần gán đầu, biến interface bằng 0.<br>3. Kết hợp: trạm "có một" băng tải, không phải "là một" băng tải.<br>4. Coi FB cơ sở như bản mẫu: chép thành FB mới, thay phần gọi method <code>PROTECTED</code> bằng code riêng của ứng dụng.
</details>
