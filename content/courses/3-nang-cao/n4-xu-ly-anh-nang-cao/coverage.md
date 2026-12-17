# Ma trận phủ nội dung – N4 Xử lý ảnh nâng cao

Nguồn dùng cho khóa (id trong `content/sources.json`), chia theo loại:
- **Manual hãng:** **S1** `robodk-general`, **S2** `basler-blaze-101`, **S3** `basler-acquisition-line-rate`, **S4** `basler-frequency-converter`, **S5** `basler-triggered-acquisition`, **S6** `ni-mv-lighting`
- **Tiêu chuẩn:** **S7** `emva-1288`
- **Bài viết:**
  - **S8** `wiki-hand-eye-calibration`, **S9** `wiki-camera-resectioning`, **S10** `wiki-machine-vision`
  - **S11** `wiki-3d-scanning`, **S12** `wiki-structured-light-scanner`, **S13** `wiki-computer-stereo-vision`, **S14** `wiki-tof-camera`
  - **S15** `wiki-telecentric-lens`, **S16** `wiki-line-scan-camera`, **S17** `wiki-anomaly-detection`, **S18** `wiki-cnn`

Cột "Nguồn" ghi các nguồn em đã mở và đọc phần liên quan khi lập đề cương.

| Chủ đề | Nguồn | Bài trong đề cương |
|---|---|---|
| Vision dẫn robot, camera cố định và trên robot, chuỗi pixel → mm → robot | S10, S9, S1 | `01-vision-dan-robot/01-camera-va-he-toa-do-robot` |
| Hiệu chuẩn tay – mắt AX = ZB, AX = XB, quy trình, sai số | S8, S9, S1 | `01-vision-dan-robot/02-hieu-chuan-tay-mat` |
| Tam giác laser, vạch laser, đồng bộ encoder | S11, S12, S4 | `02-3d-vision/01-tam-giac-laser` |
| Ánh sáng cấu trúc, stereo, độ lệch, đám mây điểm | S12, S13, S11 | `02-3d-vision/02-anh-sang-cau-truc-va-stereo` |
| Camera ToF (pha, xung + màn trập), ví dụ blaze-101, chọn công nghệ 3D | S14, S2, S11 | `02-3d-vision/03-tof-va-chon-cong-nghe-3d` |
| Telecentric: bi-telecentric, thông số, FOV, ghép đèn nền | S15, S6, S9 | `03-ong-kinh-telecentric/01-do-luong-voi-telecentric` |
| Line-scan, tần số dòng, Acquisition Line Rate, Frequency Converter | S16, S3, S4, S5, S7 | `04-camera-line-scan/01-line-scan-va-dong-bo-encoder` |
| Deep learning so với truyền thống, CNN, chi phí | S10, S18, S17 | `05-deep-learning/01-khi-nao-dung-deep-learning` |
| Có giám sát, bán giám sát, không giám sát; quy trình triển khai | S17, S10, S18 | `05-deep-learning/02-du-lieu-va-trien-khai` |

## Ghi chú
- Tài liệu MVTec HALCON, Cognex, Keyence về 3D và deep learning chặn tải hoặc cần đăng nhập; khóa dùng Basler, RoboDK, NI và Wikipedia.
- Bảng chọn công nghệ 3D và chọn deep learning là định hướng suy ra từ nguyên lý trong nguồn, đã ghi rõ trong bài.
