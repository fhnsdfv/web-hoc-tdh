Khóa T5 biến kiến thức nhập môn (C5) thành thiết kế một trạm vision chạy ổn định: tính số pixel và chọn camera, chọn ống kính theo khoảng cách và FOV, chọn chiếu sáng theo bề mặt vật, ghép thuật toán, đọc mã và hiệu chuẩn pixel sang mm. Vision dẫn robot, 3D và deep learning học ở N4.

## Mạch kiến thức của khóa
| Chương | Trả lời câu hỏi | Công cụ chính |
|---|---|---|
| 1. Chọn camera | Cần bao nhiêu pixel, màn trập gì, phơi sáng bao lâu? | mm/pixel, số pixel, subpixel, toàn cục/cuốn, nhòe, đèn chớp |
| 2. Chọn ống kính | Tiêu cự nào, đo có bị méo không? | f ≈ d·WD/FOV, méo thùng/gối, phối cảnh, telecentric |
| 3. Chiếu sáng | Đèn nào cho bề mặt này? | Phản xạ × độ phẳng, màu, kính lọc, ánh sáng môi trường |
| 4. Thuật toán và hiệu chuẩn | Ghép công cụ, đọc mã, đổi ra mm thế nào? | Định vị + dời ROI, Data Matrix, OCR, hệ số tỉ lệ, thông số nội/ngoại |

Mấy mối nối quan trọng giữa các chương:
- **mm/pixel** (chương 1) quyết định cả tiêu cự (chương 2) và độ chính xác đo (chương 4).
- **Đèn chớp** (chương 3) vừa chống ánh sáng môi trường vừa chống nhòe (chương 1).
- **Méo ống kính** (chương 2) được sửa bằng **hiệu chuẩn** (chương 4); ống telecentric giảm lỗi phối cảnh.

## Bài tập tổng hợp
Trạm đo chiều dài thanh nhựa 80 ± 0,1 mm và đọc Data Matrix trên thanh, băng tải 400 mm/s, chỗ lắp camera cách băng tải tối đa 350 mm.
1. **Camera (chương 1):** FOV bao nhiêu? Bao nhiêu pixel nếu muốn dung sai phủ 5 pixel? Phơi sáng tối đa để nhòe ≤ 1 pixel?
2. **Ống kính (chương 2):** cảm biến rộng 14 mm, tính tiêu cự. Thanh nhựa cong vênh vài mm thì cần lưu ý gì?
3. **Chiếu sáng (chương 3):** chọn kỹ thuật cho đo chiều dài và cho đọc mã in trên nhựa bóng.
4. **Thuật toán (chương 4):** chuỗi công cụ; hiệu chuẩn thế nào?

<details><summary>Gợi ý</summary>
1. FOV khoảng 100 mm; 0,1/5 = 0,02 mm/pixel → ≥ 5000 pixel ngang (hoặc giảm yêu cầu, đo hai đầu bằng hai camera). Phơi sáng ≤ 0,02/400 = 50 µs → màn trập toàn cục, đèn chớp.<br>2. f ≈ 14 × 350 / 100 = 49 mm → chọn 50 mm. Cong vênh làm thay đổi khoảng cách → lỗi phối cảnh; cân nhắc telecentric hoặc giữ thanh phẳng.<br>3. Đo chiều dài: chiếu nền đơn sắc. Đọc mã trên nhựa bóng: khuếch tán hoặc dời đèn lệch trục để tránh chói (thử mẫu).<br>4. Định vị thanh → dời ROI → tìm hai cạnh đầu (dưới pixel) → đổi mm → so dung sai; ROI mã → đọc Data Matrix → so giá trị đích. Hiệu chuẩn bằng tấm mẫu (mức 2), kiểm lại bằng thanh chuẩn 80,00 mm.
</details>

## Học tiếp
- **N4 Xử lý ảnh nâng cao:** vision dẫn robot, hiệu chuẩn tay – mắt, 3D vision, camera line-scan, deep learning.
- **T3 Truyền thông công nghiệp:** gửi kết quả đo, mã đọc được về PLC.
