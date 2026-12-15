# Ma trận phủ nội dung – T4 Lập trình robot công nghiệp

Nguồn dùng cho khóa (id trong `content/sources.json`), chia theo loại:
- **Sách:** **S1** `craig-intro-robotics`, **S2** `lynch-park-modern-robotics`
- **Manual hãng:** **S3** `abb-rapid-reference`, **S4** `ur-script-manual`, **S5** `abb-s4cplus-spec`, **S6** `abb-irb120-product-manual`, **S7** `robodk-general`, **S8** `robodk-robomath`, **S9** `robodk-collision-avoidance`, **S10** `ur-what-is-singularity`
- **Tiêu chuẩn:** **S11** `iso-9283`
- **Bài viết:** **S12** `bonev-repeatability`, **S13** `wiki-robot-calibration`, **S14** `wiki-industrial-robot`, **S15** `wiki-teach-pendant`, **S16** `controlcom-robot-plc-handshake`, **S17** `wiki-cobot`

Cột "Nguồn" ghi các nguồn em đã mở và đọc phần liên quan khi lập đề cương.

| Chủ đề | Nguồn | Bài trong đề cương |
|---|---|---|
| Bậc tự do; không gian khớp và Descartes; cấu hình; điểm kỳ dị | S2, S1, S4, S10, S8 | `01-co-so/01-bac-tu-do-va-khong-gian-khop` |
| Độ lặp lại (ISO 9283), độ chính xác, hiệu chuẩn | S11, S12, S13, S6 | `01-co-so/02-do-chinh-xac-va-do-lap-lai` |
| Hệ tọa độ world, base, tool, user; tooldata, wobjdata | S3, S7, S1 | `02-he-toa-do/01-he-toa-do-base-tool-user` |
| Định nghĩa TCP (chạm điểm), hệ tọa độ 3 điểm, tải | S7, S3, S6 | `02-he-toa-do/02-dinh-nghia-tcp-va-he-toa-do-phoi` |
| MoveJ/MoveL/MoveC, movej/movel/movec | S3, S4 | `03-chuyen-dong/01-ptp-thang-tron` |
| Điểm dừng, điểm bay (zonedata), bán kính trộn, tốc độ | S3, S4, S7 | `03-chuyen-dong/02-diem-dung-va-diem-bay` |
| Tay dạy, chế độ tay giảm tốc 250 mm/s, nút cho phép 3 vị trí, dạy điểm | S15, S5, S7 | `04-tay-day-va-chuong-trinh/01-tay-day-va-che-do-van-hanh` |
| Chương trình gắp – đặt, WaitDI \MaxTime, SetDO | S3, S4, S16 | `04-tay-day-va-chuong-trinh/02-chuong-trinh-gap-dat` |
| Tín hiệu bắt tay: an toàn, motors on, số chương trình, echo, hoàn tất | S16, S3, S14 | `05-robot-va-plc/01-tin-hieu-bat-tay-robot-plc` |
| Vùng bảo vệ, tránh va chạm, vùng chung, cobot | S5, S9, S16, S17 | `05-robot-va-plc/02-vung-an-toan-va-vung-lam-viec` |

## Ghi chú
- Bản ISO 9283 phải mua; định nghĩa độ lặp lại lấy qua trích dẫn trong bài của Bonev (Robohub).
- Manual cấu hình I/O của ABB (tín hiệu hệ thống) chỉ tìm được mục lục; phần bắt tay dựa trên bài của control.com, tên tín hiệu ở bài là minh họa.
- Toán học động học, quỹ đạo, lập trình offline, hiệu chuẩn chi tiết học ở N3; vision dẫn robot học ở N4; an toàn cell robot học ở N5.
