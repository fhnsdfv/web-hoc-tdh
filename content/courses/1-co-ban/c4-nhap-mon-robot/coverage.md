# Ma trận phủ nội dung – C4 Nhập môn robot công nghiệp

Nguồn dùng cho khóa (id trong `content/sources.json`), chia theo loại:
- **Tiêu chuẩn, hiệp hội:** **S1** `ifr-industrial-robots` (IFR, trích ISO 8373:2021), **S2** `iso-9283`
- **Manual hãng:** **S3** `abb-s4cplus-spec`, **S4** `abb-irb120-product-manual`, **S5** `schmalz-vacuum-knowledge`
- **Sách:** **S6** `lynch-park-modern-robotics`
- **Bài viết:**
  - **S7** `wiki-industrial-robot`
  - **S8** `wiki-scara`
  - **S9** `wiki-delta-robot`
  - **S10** `wiki-cobot`
  - **S11** `wiki-end-effector`

Cột "Nguồn" ghi các nguồn em đã mở và đọc phần liên quan khi lập đề cương.

| Chủ đề | Nguồn | Bài trong đề cương |
|---|---|---|
| Định nghĩa robot công nghiệp theo ISO 8373; lịch sử (Devol, Unimation, SCARA, delta) | S1, S7 | `01-robot-cong-nghiep-la-gi/01-dinh-nghia-va-lich-su` |
| Tay máy, tủ điều khiển, tay dạy, dụng cụ cuối tay; trục và bậc tự do | S3, S4, S6, S7 | `01-robot-cong-nghiep-la-gi/02-cau-tao-he-thong-robot` |
| Robot khớp nối (từ 3 khớp quay trở lên), robot 6 trục | S1, S7, S4 | `02-cac-loai-robot/01-robot-khop-noi-6-truc` |
| SCARA (độ mềm chọn lọc), delta (song song, hình bình hành) | S1, S8, S9 | `02-cac-loai-robot/02-scara-va-delta` |
| Robot Descartes, trụ, cầu | S1, S7 | `02-cac-loai-robot/03-robot-toa-do-va-cac-loai-khac` |
| Tay kẹp cơ khí, giác hút, kẹp từ và các loại khác | S11, S5 | `03-dung-cu-va-ung-dung/01-dung-cu-cuoi-tay` |
| Ứng dụng (hàn, gắp đặt, đóng gói, xếp pallet, lắp ráp); thông số chọn robot | S1, S7, S2 | `03-dung-cu-va-ung-dung/02-ung-dung-va-chon-robot` |
| Chế độ tự động, chạy tay tốc độ giảm (250 mm/s), nút cho phép 3 vị trí, dừng khẩn cấp, dừng vùng bảo vệ; ISO 10218 | S3, S4, S10 | `04-an-toan-va-cobot/01-an-toan-khi-lam-viec-voi-robot` |
| Cobot: bốn mức cộng tác của IFR; ISO 10218, ISO/TS 15066 | S10, S1 | `04-an-toan-va-cobot/02-robot-cong-tac` |

## Ghi chú
- **ISO 8373, ISO 10218, ISO/TS 15066** phải mua bản gốc. Định nghĩa và phân loại lấy qua trang của IFR; nội dung an toàn lấy qua manual ABB và bài viết công khai.
- **Số liệu tốc độ 250 mm/s** lấy từ đặc tả bộ điều khiển ABB S4Cplus. Robot và bộ điều khiển đời mới của từng hãng cần đối chiếu manual an toàn tương ứng.
- Khóa này là nhập môn; toán học (động học, quỹ đạo, hiệu chuẩn) học ở N3, lập trình robot học ở T4.
