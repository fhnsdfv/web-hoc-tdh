# Ma trận phủ nội dung – T5 Xử lý ảnh ứng dụng

Nguồn dùng cho khóa (id trong `content/sources.json`), chia theo loại:
- **Manual hãng:** **S1** `ni-mv-lighting`, **S2** `keyence-what-is-mv`, **S3** `basler-shutter-types`, **S4** `basler-exposure-time`, **S5** `basler-triggered-acquisition`
- **Tiêu chuẩn:** **S6** `emva-1288`
- **Bài viết:**
  - **S7** `wiki-angle-of-view`, **S8** `wiki-depth-of-field`, **S9** `wiki-distortion-optics`, **S10** `wiki-telecentric-lens`, **S11** `wiki-camera-resectioning`
  - **S12** `wiki-machine-vision`, **S13** `wiki-thresholding`, **S14** `wiki-blob-detection`, **S15** `wiki-edge-detection`, **S16** `wiki-template-matching`
  - **S17** `wiki-data-matrix`, **S18** `wiki-ocr`, **S19** `wiki-barcode-reader`

Cột "Nguồn" ghi các nguồn em đã mở và đọc phần liên quan khi lập đề cương.

| Chủ đề | Nguồn | Bài trong đề cương |
|---|---|---|
| Từ yêu cầu tới số pixel; dưới pixel; ROI; so sánh thông số camera | S12, S2, S1, S6 | `01-chon-camera/01-do-phan-giai-theo-yeu-cau` |
| Màn trập toàn cục, cuốn, GRR; phơi sáng; nhòe; đèn chớp; kích chụp | S3, S4, S5, S1 | `01-chon-camera/02-man-trap-va-phoi-sang` |
| Tính tiêu cự f ≈ d·WD/FOV; đánh đổi; DOF | S7, S8, S2 | `02-chon-ong-kinh/01-tinh-tieu-cu` |
| Méo hình thùng, hình gối; phối cảnh; ống kính telecentric | S9, S10, S11 | `02-chon-ong-kinh/02-meo-anh-va-telecentric` |
| Chọn kỹ thuật chiếu sáng theo độ phản xạ và độ phẳng; quy trình phân tích | S1, S2 | `03-chieu-sang-theo-be-mat/01-chon-ky-thuat-theo-be-mat` |
| Màu ánh sáng, hồng ngoại, kính lọc, phân cực, ánh sáng môi trường | S1, S3 | `03-chieu-sang-theo-be-mat/02-mau-loc-va-anh-sang-moi-truong` |
| Chuỗi xử lý, định vị trước, chọn công cụ theo bài toán | S12, S13, S14, S15, S16 | `04-thuat-toan-va-hieu-chuan/01-chon-thuat-toan` |
| Đọc mã bằng camera, Data Matrix ECC 200, OCR | S17, S19, S18, S12, S1 | `04-thuat-toan-va-hieu-chuan/02-doc-ma-va-ocr` |
| Hệ số tỉ lệ, hiệu chuẩn camera (thông số nội, ngoại), kiểm tra lại | S11, S9, S10 | `04-thuat-toan-va-hieu-chuan/03-hieu-chuan-pixel-mm` |

## Ghi chú
- Trang của Edmund Optics, Teledyne, OpenCV và sách Szeliski không tải được khi soạn khóa; phần ống kính dựa trên công thức góc nhìn (Wikipedia) và tài liệu Basler.
- Số pixel phủ lên chi tiết nhỏ nhất là lựa chọn thiết kế; khóa không đưa một con số "chuẩn" vì không tìm được nguồn công khai đáng tin.
- Hiệu chuẩn tay – mắt, 3D vision, deep learning học ở N4.
