## Ý chính
- **POU** gồm phần khai báo và phần thực thi. Biến: `VAR_INPUT`, `VAR_OUTPUT`, `VAR_IN_OUT` (dùng chung biến với nơi gọi), `VAR` (nội), `VAR_EXTERNAL` (nên tránh).
- **Instance:** FB luôn gọi qua instance; mỗi instance có bộ nhớ riêng; đọc biến ra bằng `<instance>.<biến>`.
- **Function:** trả đúng một giá trị, không lưu trạng thái, không dùng FB, không dùng biến toàn cục. Hợp cho phép tính thuần.
- **FB:** nhớ trạng thái; hợp cho timer, chốt lỗi, điều khiển một thiết bị. Nhiều thiết bị giống nhau → một FB, nhiều instance.
- **Quy tắc PLCopen:**
  - N1: không dùng địa chỉ vật lý;
  - CP6: không dùng biến ngoài trong FB;
  - CP7: kiểm tra thông tin lỗi;
  - CP20: mỗi instance gọi một lần mỗi chu kỳ.
- **Giao diện FB** chia nhóm: lệnh, cảm biến/phản hồi, thông số, reset → van/contactor, trạng thái, lỗi. Trình tự chỉ ra lệnh và chờ trạng thái.

## Công thức cần nhớ
```
Mọi thứ FB cần → biến vào;  mọi thứ FB báo → biến ra
Trình tự: đặt CmdGo → chờ InEnd (không bật van trực tiếp)
Lỗi FB xi lanh: quá TimeOut chưa tới cảm biến → chốt Alarm
```

## Tự kiểm tra
1. Viết hàm đổi mA sang bar là function hay FB? Vì sao?
2. Trong FB xi lanh có dòng đọc trực tiếp đầu vào `X5`. Vi phạm quy tắc nào, hậu quả gì?
3. Gọi cùng một instance `Cyl_Clamp` ở hai chỗ trong chương trình gây ra vấn đề gì?
4. Kể ba lỗi FB động cơ nên phát hiện.

<details><summary>Đáp án</summary>
1. Function: phép tính thuần, không cần nhớ gì giữa các lần gọi.<br>2. Vi phạm N1 (địa chỉ vật lý) và tinh thần CP6: FB không dùng lại được cho xi lanh khác; phải đi qua biến vào.<br>3. Vi phạm CP20: hai chỗ gán đầu vào, kết quả phụ thuộc thứ tự gọi, khó gỡ lỗi.<br>4. Ra lệnh chạy quá thời gian chưa có phản hồi contactor; đang chạy mất phản hồi; rơ-le nhiệt tác động.
</details>
