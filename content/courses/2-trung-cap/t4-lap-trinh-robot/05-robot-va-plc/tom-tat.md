## Ý chính
- **Robot và PLC phối hợp bằng tín hiệu bắt tay** qua I/O hoặc mạng.
- **Nhóm tín hiệu (control.com):**
  - an toàn (dừng khẩn OK, cửa đóng);
  - bật động cơ và kiểm đã bật;
  - chọn, chạy chương trình (số nhị phân PNS/PGNO hoặc số lệnh qua mạng, có echo);
  - trạng thái đang chạy; hoàn tất việc.
- **Nguyên tắc:** mỗi lệnh gửi đi có trạng thái xác nhận trả về; PLC báo lỗi nếu robot không xong việc trong thời gian quy định.
- **Vùng chung:** máy khác chỉ chạy khi robot báo đã ra khỏi vùng.
- **An toàn cell:** rào, cửa an toàn, chế độ tay giảm tốc; mô phỏng va chạm trước; một số nơi chỉ cho một robot ở chế độ dạy mỗi lúc.

## Công thức cần nhớ
```
PLC: lệnh → Robot: echo/trạng thái → PLC: bước tiếp theo
Số lệnh + chạy → echo khớp → chờ xong (có timeout)
```

## Tự kiểm tra
1. PLC gửi số lệnh 20 nhưng robot echo 10. PLC nên làm gì?
2. Vì sao PLC phải kiểm "động cơ đã bật" chứ không chỉ gửi lệnh bật?
3. Máy ép và robot cùng vào khuôn. Thiết kế hai tín hiệu khóa liên động.

<details><summary>Đáp án</summary>
1. Không cho chạy; đợi echo khớp, quá thời gian thì báo lỗi.<br>2. Lệnh có thể không thực hiện được (chưa đủ điều kiện an toàn, lỗi); phải xác nhận trạng thái thật.<br>3. Robot → PLC: "đã ra khỏi khuôn"; máy ép → robot (qua PLC): "khuôn mở, sẵn sàng". Máy ép chỉ ép khi có tín hiệu thứ nhất; robot chỉ vào khi có tín hiệu thứ hai.
</details>
