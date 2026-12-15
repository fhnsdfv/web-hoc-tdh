## Ý chính
- **Robot nguy hiểm:** mạnh, nhanh, có thể chuyển động bất ngờ; nhả phanh hoặc trọng lực cũng có thể làm tay máy chuyển động. Robot truyền thống làm việc sau hàng rào.
- **Dừng vùng bảo vệ:** cửa an toàn, rèm quang nối vào đầu vào của tủ điều khiển; cửa mở hoặc có người cắt rèm thì robot dừng.
- **Chế độ** chọn bằng công tắc chìa khóa: tự động để sản xuất; chạy tay tốc độ giảm để dạy điểm, lập trình.
  - Chạy tay chỉ điều khiển từ tay dạy, tối đa 250 mm/s cho mọi phần của robot (ABB S4Cplus).
- **Nút cho phép 3 vị trí:** chỉ ở vị trí giữa robot mới chạy; thả ra hoặc nhấn hết thì dừng.
- **Dừng khẩn cấp** có trên tủ, trên tay dạy, và nối thêm được nút ngoài.
- **Người tích hợp:**
  - chịu trách nhiệm về thiết bị an toàn và liên động dừng khẩn cấp;
  - kiểm tra ở chế độ chạy tay tốc độ giảm trước khi chạy tự động.
- **Tiêu chuẩn:** ISO 10218-1 (robot), ISO 10218-2 (tích hợp), dựa trên đánh giá rủi ro ISO 12100; ISO/TS 15066 cho cobot.
- **Cobot:** bỏ hàng rào, dùng chung không gian với người.
  - Bốn mức cộng tác theo IFR: cùng tồn tại, tuần tự, hợp tác, phản hồi; phổ biến nhất là hai mức đầu.
  - Ứng dụng cobot vẫn phải đánh giá rủi ro.

## Công thức cần nhớ
```
Chạy tay tốc độ giảm: ≤ 250 mm/s (ABB S4Cplus), chỉ từ tay dạy
Nút cho phép: thả = dừng | giữa = chạy | nhấn hết = dừng
Trình tự: chạy tay kiểm tra → ra khỏi cell, đóng cửa → tự động
```

## Tự kiểm tra
1. Vì sao nút cho phép có ba vị trí thay vì hai?
2. Ở chế độ chạy tay của ABB S4Cplus, giới hạn 250 mm/s áp dụng cho phần nào của robot?
3. Đồng nghiệp nối tắt công tắc cửa an toàn để chạy thử nhanh. Hậu quả?
4. Robot đã là "cobot" thì có bỏ được đánh giá rủi ro không?

<details><summary>Đáp án</summary>
1. Để robot dừng cả khi người dùng buông nút lẫn khi bóp chặt nút; chỉ vị trí giữa mới cho chạy.<br>2. Cho mọi phần của robot, không chỉ TCP.<br>3. Mất chức năng dừng vùng bảo vệ: người mở cửa vào cell mà robot vẫn chạy.<br>4. Không: ISO 10218 dựa trên đánh giá rủi ro; ứng dụng cobot (dụng cụ, tốc độ, vị trí người) vẫn phải đánh giá.
</details>
