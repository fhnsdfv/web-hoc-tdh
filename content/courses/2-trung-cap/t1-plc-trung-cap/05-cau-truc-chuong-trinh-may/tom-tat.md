## Ý chính
- **Thiết kế trước, lập trình sau** (PLCopen CP5): chia module, dùng mảng, cấu trúc, FB.
- **Quy trình 5 bước:**
  1. yêu cầu và lưu trình;
  2. phần cứng;
  3. bản vẽ điện;
  4. lập trình, có thử offline;
  5. chạy thử và tối ưu.
- **Omron W501** cũng xếp bước tương tự: thiết kế → cài đặt, lập trình → gỡ lỗi offline → lắp đặt → đi dây → chạy thử trên máy thật.
- **Sáu phần chương trình:**
  - IO: bit trung gian, không dùng địa chỉ vật lý ngoài phần này;
  - State: trạng thái loại trừ nhau, chế độ tay và tự động;
  - Units: trình tự, FB thiết bị;
  - Alarm, Data, Communication.
- **Hành vi chuẩn:**
  - bật nguồn và sau dừng khẩn → phải khởi tạo;
  - chỉ nhận Start khi sẵn sàng;
  - lỗi giữ bước hiện tại; Reset xong, Start chạy tiếp.
- **Dừng khẩn cấp:** chương trình quyết định hành vi sau khi dừng; mạch an toàn theo đánh giá rủi ro, không dựa vào chương trình PLC thường.

## Công thức cần nhớ
```
Yêu cầu → Phần cứng → Bản vẽ → Lập trình → Chạy thử
IO → State → Units → Alarm → Data → Comm
Sẵn sàng = đã khởi tạo AND không lỗi AND không dừng khẩn
```

## Tự kiểm tra
1. Bảng I/O được dùng ở những bước nào của quy trình?
2. Thay mô-đun đầu vào, đổi địa chỉ 10 cảm biến. Với cấu trúc 6 phần, sửa ở đâu?
3. Vì sao sau dừng khẩn cấp phải khởi tạo lại?
4. Kể bốn mục phải kiểm khi chạy thử.

<details><summary>Đáp án</summary>
1. Lập ở bước 2, hoàn thiện địa chỉ ở bước 3, dùng cho phần IO ở bước 4, kiểm từng điểm ở bước 5.<br>2. Chỉ sửa phần IO.<br>3. Cơ cấu có thể đã bị dừng giữa hành trình hoặc bị người can thiệp; vị trí không còn chắc chắn, phải đưa về gốc theo thứ tự an toàn.<br>4. Kiểm I/O, khởi tạo, chu trình, lỗi và reset, dừng khẩn cấp, thời gian chu kỳ.
</details>
