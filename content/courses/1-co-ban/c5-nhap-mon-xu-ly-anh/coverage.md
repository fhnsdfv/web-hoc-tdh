# Ma trận phủ nội dung – C5 Nhập môn xử lý ảnh

Nguồn dùng cho khóa (id trong `content/sources.json`), chia theo loại:
- **Manual hãng:** **S1** `keyence-what-is-mv`, **S2** `ni-mv-lighting`, **S9** `basler-triggered-acquisition`
- **Tiêu chuẩn:** **S3** `emva-1288`
- **Bài viết:**
  - **S4** `wiki-machine-vision`
  - **S5** `wiki-pixel`
  - **S6** `wiki-image-sensor`
  - **S7** `wiki-depth-of-field`
  - **S8** `wiki-image-resolution`
  - **S10** `wiki-grayscale`
  - **S11** `wiki-field-of-view`
  - **S12** `wiki-angle-of-view`
  - **S13** `wiki-thresholding`, **S14** `wiki-blob-detection`, **S15** `wiki-edge-detection`, **S16** `wiki-template-matching`

Cột "Nguồn" ghi các nguồn em đã mở và đọc phần liên quan khi lập đề cương.

| Chủ đề | Nguồn | Bài trong đề cương |
|---|---|---|
| Định nghĩa machine vision; ứng dụng: kiểm tra, đo, dẫn hướng robot, đọc mã; kết quả đạt/không đạt | S4, S1 | `01-he-thong-vision/01-vision-la-gi-va-ung-dung` |
| Bốn thành phần: chiếu sáng, quang học, cảm biến ảnh, thuật toán; camera thông minh và hệ rời; kích chụp; trao đổi với PLC, robot | S1, S4, S9, S3 | `01-he-thong-vision/02-cac-thanh-phan-he-vision` |
| Pixel, độ sâu bit, ảnh xám, ảnh màu RGB; CCD và CMOS; bộ lọc Bayer | S5, S10, S6, S1 | `02-anh-so/01-pixel-anh-xam-anh-mau` |
| Số pixel và độ phân giải không gian; trường nhìn; mm trên pixel | S8, S11, S1 | `02-anh-so/02-do-phan-giai-va-truong-nhin` |
| Chiếu sáng: nền, khuếch tán, trường sáng, trường tối; màu ánh sáng, lọc, phân cực | S2, S1 | `03-chieu-sang-va-ong-kinh/01-cac-kieu-chieu-sang` |
| Tiêu cự, trường nhìn, khoảng cách làm việc; góc nhìn; khẩu độ, số f và độ sâu trường ảnh | S1, S11, S12, S7 | `03-chieu-sang-va-ong-kinh/02-ong-kinh-va-do-sau-truong-anh` |
| Luồng xử lý: chụp, tiền xử lý, định vị, đo hoặc kiểm tra, quyết định, gửi kết quả | S4, S1, S9 | `04-xu-ly-anh-co-ban/01-luong-xu-ly-cua-he-vision` |
| Phân ngưỡng, blob, tìm cạnh, so khớp mẫu, đọc mã, OCR | S4, S13, S14, S15, S16, S1 | `04-xu-ly-anh-co-ban/02-cac-cong-cu-xu-ly-co-ban` |

## Ghi chú
- Trang của Teledyne và Edmund Optics chặn tải tự động khi soạn khóa; sách Szeliski cần đăng ký mới tải được. Khóa này dựa trên tài liệu của Keyence, NI, tiêu chuẩn EMVA 1288 và các bài viết công khai.
- Phần chọn camera, ống kính chi tiết (tính tiêu cự, độ phân giải theo yêu cầu đo) học ở T5; deep learning, 3D vision học ở N4.
