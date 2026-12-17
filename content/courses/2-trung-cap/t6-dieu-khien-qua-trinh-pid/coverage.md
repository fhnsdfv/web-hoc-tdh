# Ma trận phủ nội dung – T6 Điều khiển quá trình và PID

Nguồn dùng cho khóa (id trong `content/sources.json`), chia theo loại:
- **Sách:** **S1** `kuphaldt-lia-pid`, **S2** `kuphaldt-lia-measurement`, **S3** `kuphaldt-lia`
- **Manual hãng:** **S4** `omron-w483-cp1e-instructions`, **S5** `omron-w479-cp1e-hardware`
- **Bài viết:** **S6** `wiki-pid-controller`

Cột "Nguồn" ghi các nguồn em đã mở và đọc phần liên quan khi lập đề cương.

| Chủ đề | Nguồn | Bài trong đề cương |
|---|---|---|
| PV, SP, MV, phần tử chấp hành cuối, nhiễu tải; vòng hở, vòng kín; đóng/ngắt | S1, S6 | `01-vong-dieu-khien/01-vong-ho-vong-kin` |
| Quá trình tự cân bằng, tích phân, tự tăng; thử vòng hở, thời gian chết | S1, S6 | `01-vong-dieu-khien/02-dac-tinh-qua-trinh` |
| RTD Pt100, α = 0,00385, 2/3/4 dây; cặp nhiệt điện, mối nối tham chiếu | S2, S5 | `02-do-luong-qua-trinh/01-do-nhiet-do` |
| Strain gauge; mức P = ρgh; lưu lượng Q ∝ √(ΔP/ρ) | S2, S3 | `02-do-luong-qua-trinh/02-ap-suat-muc-luu-luong` |
| P: Kp, bias, dải tỉ lệ, sai lệch tĩnh, chiều tác động | S1, S6 | `03-thuat-toan-pid/01-tac-dong-ti-le` |
| I: lặp/phút, windup; D: tốc độ thay đổi, nhiễu, D theo PV; phương trình song song | S1, S6 | `03-thuat-toan-pid/02-tac-dong-tich-phan-vi-phan` |
| Dạng song song, lý tưởng, nối tiếp; tay/tự động, theo dõi đầu ra; lệnh PIDAT | S1, S4 | `03-thuat-toan-pid/03-pid-trong-plc` |
| Tiêu chí điều khiển bền vững; dạng đáp ứng; thử đổi SP, nhiễu tải | S1, S6 | `04-chinh-pid/01-doc-do-thi-dap-ung` |
| Ziegler–Nichols vòng kín; quy trình kinh nghiệm; tự chỉnh định | S1, S6, S4 | `04-chinh-pid/02-phuong-phap-chinh-pid` |

## Ghi chú
- Kuphaldt (CC BY 4.0) là nguồn chính; số liệu Ziegler–Nichols lấy theo bảng của Kuphaldt.
- Điều khiển cascade, feedforward, điều khiển quá trình nhiều vòng nằm ngoài phạm vi khóa trung cấp.
- Bổ sung sau: lưu ý Inovance H5U lấy từ `inovance-h5u-app-guidance` (H5U Application Guidance V1.0, 2021, bản đăng trên trang nhà phân phối).
