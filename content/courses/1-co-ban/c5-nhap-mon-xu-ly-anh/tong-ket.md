Khóa C5 giới thiệu machine vision từ góc nhìn của người làm máy: hệ vision dùng vào việc gì, gồm những gì, ảnh số là gì, chiếu sáng và ống kính tạo ra ảnh tốt thế nào, và phần mềm biến ảnh thành kết quả cho PLC ra sao. Chọn thiết bị và cài đặt chi tiết học ở T5; 3D vision, deep learning, vision dẫn robot học ở N4.

## Mạch kiến thức của khóa
| Chương | Trả lời câu hỏi | Công cụ chính |
|---|---|---|
| 1. Hệ thống vision | Vision làm được gì, gồm những gì, nói chuyện với PLC thế nào? | Bốn nhóm ứng dụng, bốn thành phần, camera thông minh, kích chụp, EMVA 1288 |
| 2. Ảnh số | Camera "thấy" gì? Một pixel ứng với bao nhiêu mm? | Pixel, số bit, ảnh xám 0–255, Bayer, CCD/CMOS, FOV / số pixel |
| 3. Chiếu sáng và ống kính | Làm sao để có ảnh đủ tương phản và đủ nét? | Bốn kỹ thuật chiếu sáng, màu, kính lọc, tiêu cự, số f, độ sâu trường ảnh |
| 4. Xử lý ảnh cơ bản | Phần mềm biến ảnh thành kết quả thế nào? | Luồng 6 bước, ngưỡng, đếm pixel, blob, cạnh, so khớp mẫu, đọc mã, OCR |

Mấy mối nối quan trọng giữa các chương:
- **Độ tương phản** (chương 2) là con số chênh giữa vật và nền; **chiếu sáng** (chương 3) tạo ra nó; **phân ngưỡng, blob** (chương 4) dùng nó. Ảnh kém tương phản thì công cụ nào cũng chạy không ổn định.
- **mm/pixel** (chương 2) quyết định phép **đo** (chương 4) chính xác tới đâu; muốn nhỏ hơn thì đổi FOV qua **tiêu cự, khoảng cách** (chương 3) hoặc đổi camera.
- **Kích chụp và kết quả OK/NG** (chương 1) nối hệ vision với PLC (khóa C3): PLC kích chụp, nhận kết quả, điều khiển xi lanh gạt hàng lỗi (khóa C2).
- **Vị trí và góc** từ so khớp mẫu (chương 4) là dữ liệu dẫn hướng robot (khóa C4, sau này T4, N4).

## Bài tập tổng hợp
Thiết kế sơ bộ trạm kiểm tra vòng đệm kim loại phẳng, đường kính ngoài 20 mm, dung sai ±0,1 mm, băng tải chạy liên tục; cần đo đường kính và phát hiện vòng đệm bị thiếu lỗ giữa.
1. **Hệ thống (chương 1):** vẽ sơ đồ thiết bị và tín hiệu giữa cảm biến, camera, PLC, xi lanh gạt.
2. **Ảnh số (chương 2):** chọn FOV 30 × 25 mm. Camera 1280 × 1024 thì một pixel ứng với bao nhiêu mm? Có đủ cho dung sai ±0,1 mm không?
3. **Chiếu sáng, ống kính (chương 3):** chọn kỹ thuật chiếu sáng. Vòng đệm có lúc dày, lúc mỏng khác nhau vài mm thì cần chú ý gì?
4. **Xử lý (chương 4):** liệt kê công cụ cho hai yêu cầu đo đường kính và kiểm lỗ giữa.

<details><summary>Gợi ý</summary>
1. Cảm biến quang → PLC → kích chụp camera (phần cứng) → camera trả OK/NG → PLC bật xi lanh gạt khi vòng đệm NG tới vị trí gạt; khoảng cách giữa hai vòng đệm phải đủ cho camera xong một lần chụp.<br>2. 30 / 1280 ≈ 0,023 mm/pixel. Dung sai ±0,1 mm ứng với khoảng 4 pixel mỗi phía, nên về mặt số pixel là đủ; độ chính xác thực tế còn phụ thuộc ống kính và chiếu sáng (học ở T5).<br>3. Chiếu nền: vòng đệm thành bóng đen, lỗ giữa sáng, cạnh rõ để đo. Độ dày khác nhau → mặt trên lệch độ cao; tăng số f để DOF đủ phủ, bù sáng bằng đèn mạnh hơn.<br>4. Đo: tìm cạnh ngoài + đo đường kính, so dung sai. Kiểm lỗ: phân ngưỡng + blob sáng ở giữa (hoặc đếm pixel sáng trong vùng giữa).
</details>

## Học tiếp
- **T5 Xử lý ảnh ứng dụng:** chọn camera, ống kính theo yêu cầu đo; kỹ thuật chiếu sáng chi tiết; hiệu chuẩn pixel ra mm.
- **N4 Xử lý ảnh nâng cao:** vision dẫn robot, hiệu chuẩn tay – mắt, 3D vision, deep learning.
- **T3 Truyền thông công nghiệp:** gửi dữ liệu đo, mã đọc được từ camera về PLC qua mạng.
