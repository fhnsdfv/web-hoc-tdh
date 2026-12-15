Khóa C4 giới thiệu robot công nghiệp từ góc nhìn của người làm máy: robot là gì, gồm những gì, có những loại nào, dùng vào việc gì, và làm việc cạnh nó thế nào cho an toàn. Toán học và lập trình robot học ở T4 và N3.

## Mạch kiến thức của khóa
| Chương | Trả lời câu hỏi | Công cụ chính |
|---|---|---|
| 1. Robot công nghiệp là gì | Thế nào là robot công nghiệp, một hệ robot gồm gì? | Định nghĩa ISO 8373 (qua IFR), tay máy, tủ điều khiển, tay dạy, dụng cụ cuối tay, 6 bậc tự do |
| 2. Các loại robot | Có những cấu trúc robot nào, mỗi loại mạnh ở đâu? | Khớp nối 6 trục, SCARA, delta, Descartes (gantry), trụ, cầu |
| 3. Dụng cụ và ứng dụng | Robot cầm vật bằng gì, chọn robot cho việc nào? | Bốn nhóm tay kẹp, tải trọng, tầm với, độ lặp lại (ISO 9283), chu kỳ |
| 4. An toàn và cobot | Làm việc với robot thế nào cho an toàn? | Vùng bảo vệ, chế độ tự động và chạy tay ≤ 250 mm/s, nút cho phép 3 vị trí, ISO 10218, bốn mức cộng tác |

Mấy mối nối quan trọng giữa các chương:
- **6 bậc tự do** (chương 1) giải thích vì sao robot 6 trục cần cho hàn, sơn (chương 2, 3), và vì sao SCARA, delta đủ cho gắp đặt từ trên xuống.
- **Tay kẹp và tải trọng** (chương 3) phải khai báo đúng trong phần mềm robot; khai báo sai có thể làm robot dừng hoặc hư hỏng (manual ABB).
- **Dừng khẩn cấp, cửa an toàn** (chương 4) dùng lại kiến thức nút dừng khẩn cấp, tiếp điểm thường đóng của khóa C1.
- **Robot và PLC** (chương 1) trao đổi tín hiệu bắt tay; PLC của máy (khóa C3) quản lý băng tải, kẹp phôi quanh robot.

## Bài tập tổng hợp
Thiết kế sơ bộ một cell robot gắp chi tiết từ băng tải đặt vào máy ép, chi tiết 3 kg, có lúc phải xoay chi tiết nghiêng 30° khi đặt.
1. **Định nghĩa, cấu tạo (chương 1):** liệt kê các thành phần của hệ robot trong cell và tín hiệu robot cần trao đổi với PLC của máy ép.
2. **Loại robot (chương 2):** chọn SCARA, delta hay 6 trục? Vì sao?
3. **Dụng cụ (chương 3):** chi tiết là tấm thép phẳng 3 kg. Chọn tay kẹp gì? Tay kẹp nặng 1,5 kg thì robot cần tải tối thiểu bao nhiêu?
4. **An toàn (chương 4):** người vận hành cần vào cell để lấy chi tiết lỗi. Cần những thiết bị an toàn nào và trình tự vào cell thế nào?

<details><summary>Gợi ý</summary>
1. Tay máy, tủ điều khiển, tay dạy, tay kẹp; tín hiệu: "máy ép sẵn sàng", "robot đã đặt xong và ra khỏi vùng máy ép", "robot ở vị trí an toàn"…<br>2. 6 trục: cần đặt chi tiết nghiêng 30°, SCARA và delta không điều khiển được hướng nghiêng.<br>3. Giác hút hoặc kẹp từ (tấm thép phẳng); tải tối thiểu 4,5 kg cộng dự phòng và kiểm tra trọng tâm trên biểu đồ tải.<br>4. Hàng rào, cửa an toàn có công tắc nối vào dừng vùng bảo vệ, nút dừng khẩn cấp; chuyển chạy tay, mang chìa khóa theo, dùng nút cho phép; ra khỏi cell rồi mới chạy tự động.
</details>

## Học tiếp
- **T4 Lập trình robot công nghiệp:** hệ tọa độ, TCP, kiểu chuyển động, bắt tay robot – PLC.
- **N3 Robot nâng cao:** động học, điểm kỳ dị, quỹ đạo, lập trình offline, hiệu chuẩn.
- **N5 Hệ thống và an toàn máy:** đánh giá rủi ro, ISO 10218, ISO/TS 15066 chi tiết hơn.
