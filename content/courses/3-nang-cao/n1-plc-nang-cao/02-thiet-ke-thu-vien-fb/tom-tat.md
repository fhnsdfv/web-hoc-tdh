## Ý chính
- **Chia module theo cấu trúc máy.** Mô hình vật lý ISA-88: enterprise → site → area → process cell → unit → equipment module → control module. Có thể bỏ bớt cấp, nhưng không bỏ được unit. Với một máy: unit là cả máy, equipment module là các trạm, control module là từng thiết bị.
- **Quy tắc cấu trúc của PLCopen:**
  - N1: không dùng địa chỉ vật lý.
  - CP16: task chỉ gọi `PROGRAM`.
  - CP6, CP18: FB không dùng biến toàn cục; hạn chế biến toàn cục.
  - CP12: mỗi đầu ra vật lý chỉ ghi một lần mỗi chu kỳ.
- **Mô hình hành vi chung:** FB theo sườn (`xExecute`) hoặc theo mức (`xEnable`), cùng bộ biến ra `xBusy`, `xDone`, `xError`, `eErrorID`. Tại một thời điểm chỉ một trong `xBusy`, `xDone`, `xError` được TRUE.
- **Theo sườn:**
  - Biến vào được lấy mẫu ở sườn lên; sườn xuống của `xExecute` không hủy thao tác.
  - Kết quả giữ ít nhất một lần gọi.
  - Có bắt tay chuẩn và bắt tay nhanh.
- **Theo mức:**
  - `xEnable` về FALSE là hủy; biến vào không chốt.
  - Biến thể liên tục (`LConC`) không có `xDone`, ví dụ `MC_Power`.
- **Chọn mô hình:** phát hiện sườn cần hai chu kỳ, nên việc phải xử lý giá trị mới mỗi chu kỳ thì dùng mô hình theo mức.
- **Thời gian:**
  - `udiTimeLimit`: giới hạn thời gian mỗi lần gọi.
  - `udiTimeOut`: giới hạn cả thao tác, vượt thì báo lỗi `TIME_OUT`.
- **Mã lỗi:**
  - Miền lỗi bằng namespace của thư viện; `NO_ERROR = 0`, `TIME_OUT = 1`.
  - Mã lỗi của thư viện con được ánh xạ sang dải mã của thư viện mình.
- **Thư viện:**
  - Theo bộ quy tắc viết code (N, C, CP, L, E) do nhóm chọn và quy định.
  - Có namespace, phiên bản; không sửa interface đã phát hành.

## Công thức cần nhớ
```
Theo sườn:  xExecute ↑ → xBusy → xDone | xError → (xExecute = FALSE) → chờ lệnh
Theo mức:   xEnable = TRUE → xBusy → xDone | xError;  xEnable = FALSE → hủy, khởi tạo lại
ERROR enum: NO_ERROR = 0, TIME_OUT = 1, lỗi riêng từ 2
Tên FB mẫu: ETrig | LCon  +  Tl (udiTimeLimit)  To (udiTimeOut)  A (hủy)  C (liên tục)
```

## Tự kiểm tra
1. Một máy có hai trạm. Trạm sau cần biết trạm trước đã đưa phôi sang. Nên nối tín hiệu này ở đâu, và vì sao?
2. FB đọc một giá trị mới từ hàng đợi ở mỗi chu kỳ thì nên theo mô hình nào?
3. FB theo sườn đang chạy, nơi gọi đổi một biến vào. FB có dùng giá trị mới không?
4. Thư viện không có lỗi quá thời gian. Có được dùng giá trị 1 cho lỗi "dải đặt sai" không?
5. Trong Sysmac Studio, làm sao để dự án khác thấy được một FB của thư viện trong Toolbox?

<details><summary>Đáp án</summary>
1. Ở chương trình của cấp trên (unit, ví dụ <code>PRG_Machine</code>): hai trạm không gọi nhau, nên mỗi trạm vẫn thử riêng được.<br>2. Theo mức (<code>xEnable</code>): phát hiện sườn cần hai chu kỳ, nên không xử lý được giá trị mới ở mỗi chu kỳ.<br>3. Không: biến vào được lấy mẫu ở sườn lên của <code>xExecute</code>, thay đổi sau đó không ảnh hưởng thao tác đang chạy.<br>4. Không nên: giá trị 1 để dành cho <code>TIME_OUT</code>, lỗi riêng bắt đầu từ 2.<br>5. Trong Library Setting, chọn cả cột Include và cột Publish cho FB đó trước khi tạo file thư viện.
</details>
