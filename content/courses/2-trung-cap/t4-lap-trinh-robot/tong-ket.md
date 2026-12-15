Khóa T4 dạy cách đưa robot vào làm việc trong cell: hiểu bậc tự do, độ lặp lại và độ chính xác; thiết lập hệ tọa độ và TCP; chọn kiểu chuyển động, điểm dừng, điểm bay; dạy điểm, đọc chương trình gắp – đặt; và bắt tay với PLC an toàn. Toán học robot học ở N3, vision dẫn robot ở N4, an toàn cell ở N5.

## Mạch kiến thức của khóa
| Chương | Trả lời câu hỏi | Công cụ chính |
|---|---|---|
| 1. Cơ sở | Robot mô tả vị trí thế nào, chính xác tới đâu? | 6 bậc tự do, khớp/Descartes, cấu hình, độ lặp lại ISO 9283, độ chính xác |
| 2. Hệ tọa độ và TCP | Điểm dạy so với cái gì? | Base, tool, user; tooldata, wobjdata; chạm điểm định nghĩa TCP; 3 điểm |
| 3. Kiểu chuyển động | Robot đi từ điểm này sang điểm kia thế nào? | MoveJ/L/C, movej/l/c; fine và vùng bay; bán kính trộn |
| 4. Tay dạy và chương trình | Dạy điểm và viết chương trình thế nào? | Chế độ tay 250 mm/s, nút cho phép, WaitDI \MaxTime, SetDO |
| 5. Robot và PLC | Phối hợp với máy trong cell ra sao? | Bắt tay, motors on, số lệnh + echo, vùng chung, an toàn cell |

Mấy mối nối quan trọng giữa các chương:
- **Độ lặp lại** (chương 1) là lý do dạy điểm trực tiếp đủ chính xác; **hệ tọa độ phôi** (chương 2) giúp sửa nhanh khi dời đồ gá.
- **Điểm dừng** (chương 3) là chỗ đặt lệnh I/O (chương 4); I/O đó là tín hiệu **bắt tay** với PLC (chương 5).
- **Timeout** ở lệnh chờ của robot (chương 4) và ở trình tự PLC (khóa T1) cùng chống treo máy.

## Bài tập tổng hợp
Cell: robot 6 trục gắp chi tiết từ đồ gá (PLC kẹp đồ gá), đặt lên băng tải ra.
1. **Cơ sở (chương 1):** chi tiết cần đặt chính xác ±0,2 mm, robot độ lặp lại 0,03 mm. Dạy điểm trực tiếp có đủ không?
2. **Hệ tọa độ (chương 2):** cần những hệ tọa độ nào, định nghĩa theo thứ tự nào?
3. **Chuyển động (chương 3):** viết chuỗi lệnh từ điểm chờ tới gắp rồi đặt (kiểu chuyển động, fine hay vùng bay).
4. **Chương trình (chương 4):** ở đâu cần `WaitDI \MaxTime`?
5. **Bắt tay (chương 5):** lập bảng tín hiệu PLC ↔ robot.

<details><summary>Gợi ý</summary>
1. Đủ nếu đồ gá và băng tải đặt chi tiết lặp lại tốt; dạy trực tiếp dựa vào độ lặp lại.<br>2. TCP tay gắp trước; rồi hệ đồ gá và hệ băng tải (3 điểm).<br>3. MoveJ tới tiếp cận gắp (vùng bay) → MoveL xuống gắp (fine) → đóng tay → MoveL lên → MoveJ tới tiếp cận đặt → MoveL xuống (fine) → mở tay → MoveL lên.<br>4. Chờ PLC báo có chi tiết, chờ tay gắp đóng, chờ tay gắp mở, chờ băng tải sẵn sàng.<br>5. PLC → robot: an toàn OK, bật động cơ, số lệnh + chạy, có chi tiết, băng tải sẵn sàng, reset lỗi. Robot → PLC: động cơ đã bật, đang chạy, echo, đã gắp xong (PLC nhả kẹp), đã đặt xong và ra khỏi vùng, lỗi.
</details>

## Học tiếp
- **N3 Robot nâng cao:** động học, quỹ đạo, lập trình offline, hiệu chuẩn.
- **N4 Xử lý ảnh nâng cao:** vision dẫn robot, hiệu chuẩn tay – mắt.
- **N5 Hệ thống và an toàn máy:** đánh giá rủi ro, ISO 10218, cobot.
