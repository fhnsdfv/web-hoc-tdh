# Ma trận phủ nội dung – C2 Cảm biến và cơ cấu chấp hành

Nguồn dùng cho khóa (id trong `content/sources.json`), chia theo loại:
- **Sách:** **S1** `kuphaldt-lia` (CC BY 4.0), **S2** `kuphaldt-liec`
- **Bài giảng:** **S3** `nwtc-pneumatics` (CC BY 4.0)
- **Manual hãng:**
  - **S4** `keyence-sensor-basics`
  - **S5** `posital-incremental-interface`
  - **S6** `inovance-h5u-guide`
  - **S7** `inovance-md200-guide`
  - **S8** `schmalz-vacuum-knowledge`
- **Bài viết:**
  - **S9** `wiki-photoelectric-sensor`
  - **S10** `wiki-rotary-encoder`
  - **S11** `wiki-incremental-encoder`
  - **S12** `controlcom-dcv`, **S13** `tameson-52-valve` (thêm khi viết chương 4)

Cột "Nguồn" ghi các nguồn em đã mở và đọc phần liên quan khi lập đề cương.

| Chủ đề | Nguồn | Bài trong đề cương |
|---|---|---|
| Trạng thái "thường" của công tắc; công tắc hành trình | S1, S2 | `01-cam-bien-on-off/01-cong-tac-hanh-trinh-va-trang-thai-thuong` |
| Cảm biến tiệm cận điện cảm, điện dung; loại có che chắn và không che chắn; 2 dây, 3 dây | S1, S4 | `01-cam-bien-on-off/02-cam-bien-tiem-can` |
| Cảm biến quang: thu phát riêng, phản xạ gương, phản xạ khuếch tán; light-on, dark-on | S9, S4, S1 | `01-cam-bien-on-off/03-cam-bien-quang` |
| Sourcing, sinking; NPN, PNP; màu dây; đấu vào đầu vào PLC H5U | S1, S6 | `01-cam-bien-on-off/04-dau-cam-bien-npn-pnp-vao-plc` |
| Encoder tương đối: A, B, Z, độ phân giải, nhân 4, HTL, TTL, tín hiệu vi sai | S5, S11, S6 | `02-encoder/01-encoder-tuong-doi` |
| Encoder tuyệt đối: một vòng, nhiều vòng, mã Gray | S10, S5 | `02-encoder/02-encoder-tuyet-doi` |
| 4–20 mA, 0–10 V; vì sao dùng 4 mA làm điểm 0; quy đổi thang đo | S1, S2 | `03-cam-bien-analog/01-tin-hieu-4-20-ma-va-0-10-v` |
| Transmitter 2 dây, 4 dây; dò lỗi vòng dòng | S1, S2 | `03-cam-bien-analog/02-dau-day-va-quy-doi-thang-do` |
| Hệ thống khí nén, đơn vị áp suất, an toàn khí nén | S3, S1 | `04-khi-nen/01-he-thong-khi-nen-va-ap-suat` |
| Xi lanh tác động đơn, kép; lực đẩy F = p·A; điều chỉnh tốc độ | S3, S1 | `04-khi-nen/02-xi-lanh-va-luc-day` |
| Van đảo chiều 3/2, 5/2, 5/3; van điện từ; ký hiệu | S1, S3, S12, S13 | `04-khi-nen/03-van-dao-chieu-va-van-dien-tu` |
| Giác hút, bộ tạo chân không, lực giữ và hệ số an toàn | S8, S3 | `04-khi-nen/04-giac-hut-va-chan-khong` |
| Động cơ không đồng bộ: từ trường quay, tốc độ đồng bộ, hệ số trượt, nhãn động cơ | S1, S2, S7 | `05-dong-co-va-bien-tan/01-dong-co-khong-dong-bo` |
| Động cơ một chiều và điều khiển tốc độ | S1, S2, S11 | `05-dong-co-va-bien-tan/02-dong-co-mot-chieu` |
| Biến tần: nguyên lý, V/f và vector; nguồn lệnh, nguồn tần số, thời gian tăng giảm tốc, thông số động cơ | S1, S7 | `05-dong-co-va-bien-tan/03-bien-tan-va-tham-so-co-ban` |

## Ghi chú
- **Omron:** trang tài liệu kỹ thuật của Omron (ia.omron.com) chặn mọi cách tải tự động khi soạn khóa, nên ví dụ cảm biến lấy từ Keyence, Kuphaldt; ví dụ PLC và biến tần lấy từ manual Inovance (H5U, MD200). Nguyên lý cảm biến giống nhau giữa các hãng.
- **Giáo trình tiếng Việt về khí nén** (Trường ĐH Kỹ thuật Công nghiệp Thái Nguyên, ĐH Bà Rịa – Vũng Tàu) không tải được khi soạn bài (máy chủ không phản hồi), nên phần khí nén dùng giáo trình mở của NWTC và sách Kuphaldt.
