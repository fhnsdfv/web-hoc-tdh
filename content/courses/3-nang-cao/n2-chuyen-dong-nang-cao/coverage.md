# Ma trận phủ nội dung – N2 Chuyển động nâng cao

Nguồn dùng cho khóa (id trong `content/sources.json`), chia theo loại:
- **Sách:** **S1** `ad-motion-handbook`
- **Manual hãng:**
  - Omron: **S2** `omron-w507-nj-nx-motion`, **S3** `omron-w508-nj-nx-motion-instructions`, **S4** `omron-i586-1s-servo`
  - CODESYS SoftMotion: **S5** `codesys-sm3-moveabsolute`, **S6** `codesys-sm3-gearin`, **S7** `codesys-sm3-camin`, **S8** `codesys-sm3-phasing`
  - Inovance: **S13** `inovance-h5u-app-guidance`, **S14** `inovance-sv660n-flyer`
  - Hãng khác: **S9** `beckhoff-nc-camming`, **S10** `ad-sureservo2-tuning`
- **Bài viết:** **S11** `wiki-cam-mechanism`, **S12** `wiki-feed-forward`

Cột "Nguồn" ghi các nguồn em đã mở và đọc phần liên quan khi lập đề cương.

| Chủ đề | Nguồn | Bài trong đề cương |
|---|---|---|
| Buffer Mode (Aborting, Buffered, Blending Low/Previous/Next/High), chạy lại lệnh | S2, S3, S5, S1, S13 | `01-noi-lenh-chuyen-dong/01-buffer-mode-va-chay-lai-lenh` |
| Jerk, S-curve, công thức Jerk, override 0–500 % | S2, S1, S5, S13 | `01-noi-lenh-chuyen-dong/02-jerk-va-override` |
| Nhóm trục, trạng thái, nội suy thẳng, tốc độ nội suy | S2, S1, S13 | `02-noi-suy-nhieu-truc/01-nhom-truc-va-noi-suy-duong-thang` |
| Nội suy cung (CircMode), nối đường 7 lệnh đệm, Transition Mode | S2, S3, S1, S13 | `02-noi-suy-nhieu-truc/02-noi-suy-cung-tron-va-noi-duong` |
| Gear điện tử, MC_GearIn, MC_GearInPos, MC_GearOut, trục ảo | S2, S3, S6, S1, S13 | `03-gear-dien-tu/01-gear-dien-tu-chu-to` |
| Bảng cam, MC_CamIn, chế độ vào đồng bộ | S2, S7, S1, S13 | `04-cam-va-dong-bo/01-bang-cam-va-mc-camin` |
| Biểu đồ dịch chuyển, quy luật chuyển động (VDI 2143), điều kiện biên R/V/T/M | S9, S11, S2 | `04-cam-va-dong-bo/02-thiet-ke-bien-dang-cam` |
| MC_MoveLink, MC_CombineAxes, MC_Phasing, bù vị trí trục tớ, registration | S2, S8, S1, S13 | `04-cam-va-dong-bo/03-dong-bo-vi-tri-va-bu-pha` |
| Gain vòng vị trí, tốc độ, băng thông, quán tính, feed-forward | S10, S4, S12, S1 | `05-chinh-gain-servo/01-gain-cac-vong-va-feedforward` |
| Độ cứng cơ khí, Easy/Advanced/Manual Tuning, notch filter, damping | S4, S10, S1, S14 | `05-chinh-gain-servo/02-quy-trinh-chinh-gain-va-chong-rung` |

## Ghi chú
- Bản chuẩn PLCopen Motion Control (Part 1, Part 4) trên plcopen.org không tải được; khóa dùng W507, W508 của Omron (theo PLCopen) và thư viện CODESYS SoftMotion để đối chiếu.
- Công thức băng thông, tỉ lệ 4–6 lần giữa vòng tốc độ và vòng vị trí là khuyến nghị của SureServo2; hãng khác có đơn vị gain riêng, đã ghi rõ trong bài.
- Công thức tốc độ đỉnh và gia tốc đỉnh của đa thức bậc 5 em tự tính từ đạo hàm, bài có ghi công thức để tự kiểm.
- Lưu ý Inovance H5U (nội suy, gear, cam, phasing, MC_MoveBuffer) lấy từ H5U Application Guidance V1.0 (2021) của Inovance, bản đăng trên trang nhà phân phối; manual lập trình H5U trên trang hãng cần đăng nhập.
- Manual chi tiết SV660N cần đăng nhập trang hãng; phần chỉnh gain chỉ có STune, ETune theo brochure SV660N.
