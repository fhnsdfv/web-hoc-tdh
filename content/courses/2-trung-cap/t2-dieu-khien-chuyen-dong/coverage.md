# Ma trận phủ nội dung – T2 Điều khiển chuyển động

Nguồn dùng cho khóa (id trong `content/sources.json`), chia theo loại:
- **Sách:** **S1** `ad-motion-handbook`
- **Manual hãng:** **S2** `omron-w507-nj-nx-motion`, **S3** `abb-e530-pti-guide`, **S4** `inovance-h5u-guide`, **S5** `posital-incremental-interface`
- **Bài viết:**
  - **S6** `wiki-stepper-motor`, **S7** `wiki-servomotor`, **S8** `wiki-servo-drive`, **S9** `wiki-ethercat`
  - **S10** `wiki-rotary-encoder`, **S11** `wiki-incremental-encoder`

Cột "Nguồn" ghi các nguồn em đã mở và đọc phần liên quan khi lập đề cương.

| Chủ đề | Nguồn | Bài trong đề cương |
|---|---|---|
| Động cơ bước: bước 1,8°, vi bước, vòng hở, mất bước; servo: vòng kín, ba vòng điều khiển; tỉ số quán tính | S1, S6, S7, S8 | `01-dong-co-va-encoder/01-dong-co-buoc-va-servo` |
| Encoder tương đối, tuyệt đối, tín hiệu A/B/Z, độ phân giải | S1, S10, S11, S5, S2 | `01-dong-co-va-encoder/02-encoder-va-phan-hoi` |
| Điều khiển bằng xung: xung và hướng, CW/CCW, tần số → tốc độ, giới hạn | S1, S3, S4 | `02-giao-tiep-voi-driver/01-dieu-khien-bang-xung` |
| EtherCAT: xử lý khi khung đi qua, chu kỳ ngắn, đồng bộ; trục trong PLC | S9, S1, S2 | `02-giao-tiep-voi-driver/02-dieu-khien-qua-ethercat` |
| Tỉ số bánh răng điện tử, số xung lệnh mỗi vòng, đơn vị lệnh | S3, S2 | `03-don-vi-va-ti-so-truyen/01-ti-so-banh-rang-dien-tu` |
| Tính cho vít me, puly đai, hộp số | S2, S1 | `03-don-vi-va-ti-so-truyen/02-tinh-cho-co-cau-thuc-te` |
| Trạng thái trục, servo ON, Execute/Busy/Done/CommandAborted/Error | S2 | `04-thao-tac-truc/01-trang-thai-truc-va-lenh-chuyen-dong` |
| JOG; homing: các kiểu, cảm biến gần gốc, pha Z, encoder tuyệt đối | S1, S2 | `04-thao-tac-truc/02-jog-va-homing` |
| Định vị tuyệt đối, tương đối; biên dạng hình thang, chữ S | S1, S2 | `04-thao-tac-truc/03-dinh-vi-tuyet-doi-tuong-doi` |
| Giới hạn cứng (overtravel), giới hạn mềm, sai lệch bám | S1, S2 | `05-gioi-han-va-chuong-trinh-truc/01-gioi-han-hanh-trinh` |
| Cấu trúc chương trình trục: power, reset, home, jog, move, alarm | S2, S1 | `05-gioi-han-va-chuong-trinh-truc/02-doc-chuong-trinh-dieu-khien-truc` |

## Ghi chú
- Tài liệu PLCopen Motion Control Part 1 trên trang PLCopen không tải được khi soạn khóa. Các lệnh MC_ trong khóa lấy theo manual Omron W507; W501 ghi tập lệnh chuyển động của Omron dựa trên chuẩn PLCopen.
- Manual tham số servo Inovance không tải được; ví dụ tỉ số bánh răng điện tử dùng app note driver xung ABB e530.
- Nội suy, cam, gear điện tử nhiều trục, chỉnh gain học ở N2.
- Bổ sung sau: lưu ý Inovance H5U lấy từ `inovance-h5u-app-guidance` (H5U Application Guidance V1.0, 2021, bản đăng trên trang nhà phân phối).
