## Ý chính
- **Tự giữ trên PLC:**
  - Start song song với chính đầu ra, rồi nối tiếp Stop và OL;
  - Stop và 95-96 thật là thường đóng, nên trong chương trình dùng tiếp điểm thường mở;
  - tiếp điểm tự giữ đọc giá trị đầu ra của chu kỳ trước.
- **Khóa chéo trong chương trình:** nhánh này có tiếp điểm thường đóng của đầu ra kia. Vẫn phải khóa chéo bằng phần cứng, vì đầu ra có thể hỏng, có thể bị ép bit, và PLC không biết tiếp điểm chính có bị dính.
- **Trễ khi có điện:** TIM với cờ hoàn thành, ví dụ còi kêu 3 s rồi băng tải chạy.
- **Trễ khi mất điện:** TIM với đầu vào là NOT tín hiệu; đầu ra là tín hiệu OR NOT cờ timer. Lưu ý quạt cũng chạy trong lần đếm đầu tiên khi PLC vừa chạy.
- **Đếm sản phẩm:**
  - CNT với đầu vào đếm (sườn lên) và đầu vào reset;
  - cờ `C` dùng để dừng máy hoặc báo đủ;
  - cờ A200.11 cho đếm lại từ đầu mỗi lần chạy PLC.
- **Đọc chương trình:** bảng I/O → các đầu ra → đọc ngược từng nhánh → lần theo bit nội, timer, counter → nhớ thứ tự quét. Dùng MONITOR và bảng tham chiếu chéo khi dò lỗi.

## Công thức cần nhớ
```
Tự giữ:   (START ∥ OUT) · STOP · OL → OUT
Khóa chéo: FWD = … · NOT REV;   REV = … · NOT FWD     (+ khóa phần cứng)
Trễ có điện: RUN → TIM;  OUT = RUN · T
Trễ mất điện: NOT RUN → TIM;  OUT = RUN + NOT T
```

## Tự kiểm tra
1. Trong mạch tự giữ, vì sao Stop phải nối tiếp sau cụm Start ∥ tự giữ, không được nằm trong nhánh song song với tự giữ?
2. Đã có khóa chéo trong chương trình thì có bỏ được tiếp điểm phụ khóa chéo giữa hai contactor không?
3. Ở trạm loại hộp, nếu bỏ tiếp điểm `NOT T0` khỏi nhánh băng tải thì khi xi lanh kẹt chuyện gì xảy ra?
4. Muốn đèn "đủ thùng" nhấp nháy thay vì sáng đứng, có thể dùng gì?

<details><summary>Đáp án</summary>
1. Nếu Stop nằm trong nhánh song song thì dòng ảo vẫn đi qua nhánh kia, nhấn Stop không dừng được.<br>2. Không: đầu ra PLC có thể hỏng ở trạng thái ON, bị ép bit, và tiếp điểm chính có thể dính; khóa phần cứng vẫn cần.<br>3. Băng tải vẫn dừng vì REJECT đang ON, nhưng không có cảnh báo kẹt, và chỉ dựa vào REJECT; T0 dùng để báo lỗi và chặn chạy lại khi kẹt.<br>4. Nối tiếp C0 với một bit xung nhịp (ví dụ xung 1 s có sẵn của PLC) ở nhánh đèn.
</details>
