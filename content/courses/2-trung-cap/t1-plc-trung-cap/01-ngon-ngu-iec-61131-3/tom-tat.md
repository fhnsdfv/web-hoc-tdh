## Ý chính
- **IEC 61131-3** (phần 3 của IEC 61131) quy định kiến trúc phần mềm và ngôn ngữ lập trình PLC; bản đầu 1993, bản hiện hành là bản thứ tư (2025). Phần lớn hãng tuân theo, có mở rộng riêng.
- **Ba loại POU:**
  - **program:** không có instance, do task gọi;
  - **function block:** gọi qua instance, giữ trạng thái;
  - **function:** không lưu trạng thái, trả đúng một giá trị, không dùng FB bên trong.
- **Task** quyết định program nào chạy và theo chu kỳ nào.
- **Bốn ngôn ngữ:** LD, FBD, ST, SFC. IL lỗi thời từ 2013, bị bỏ năm 2025.
- **LD, FBD** là ngôn ngữ biến thiên hạn chế; ngôn ngữ càng linh hoạt càng dễ sinh lỗi lúc chạy phức tạp.
- **ST:** CASE không rơi xuống nhánh sau.
- **Hãng:** Omron NJ/NX có LD và ST (có inline ST); Inovance H5U có LD và SFC, FB/FC viết bằng LD.

## Công thức cần nhớ
```
Task → Program → FB (qua instance) / Function
FB: có nhớ, nhiều đầu ra        Function: không nhớ, 1 giá trị
LD, FBD, SFC: đồ họa             ST: văn bản (IL đã bỏ)
```

## Tự kiểm tra
1. Vì sao timer phải là function block chứ không là function?
2. Hai instance của cùng một FB xi lanh có dùng chung timer không?
3. Viết bằng ST: đèn `Lamp` sáng khi `A` hoặc `B` bật và `C` tắt.
4. Dự án dùng Omron NJ, có trình tự máy 20 bước. Viết bằng ngôn ngữ nào?

<details><summary>Đáp án</summary>
1. Timer phải nhớ thời gian đã trôi qua giữa các lần gọi; function không lưu trạng thái.<br>2. Không, mỗi instance có bộ nhớ riêng.<br>3. <code>Lamp := (A OR B) AND NOT C;</code><br>4. NJ không có SFC; viết trình tự bằng LD hoặc ST (máy trạng thái, thanh ghi dịch: chương 2).
</details>
