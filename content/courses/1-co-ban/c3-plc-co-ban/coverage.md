# Ma trận phủ nội dung – C3 PLC cơ bản

Nguồn dùng cho khóa (id trong `content/sources.json`), chia theo loại:
- **Sách:** **S1** `kuphaldt-lia` (CC BY 4.0)
- **Bài giảng:** **S2** `hnue-plc` (Giáo trình Lập trình PLC, ĐH Sư phạm Hà Nội; có chương PLC Omron CPM1A)
- **Manual hãng:**
  - **S3** `omron-w480-cp1e-software`
  - **S4** `omron-w483-cp1e-instructions`
  - **S5** `omron-w479-cp1e-hardware`
  - **S6** `inovance-h5u-guide`

Cột "Nguồn" ghi các nguồn em đã mở và đọc phần liên quan khi lập đề cương.

| Chủ đề | Nguồn | Bài trong đề cương |
|---|---|---|
| PLC là gì; PLC liền khối và PLC module; đầu vào, đầu ra rơ-le và transistor | S1, S5, S6, S2 | `01-plc-la-gi/01-plc-va-phan-cung` |
| Chu kỳ quét: xử lý chung, chạy chương trình, làm tươi I/O, phục vụ ngoại vi; thời gian chu kỳ; chế độ PROGRAM, MONITOR, RUN | S3, S1 | `01-plc-la-gi/02-chu-ky-quet-va-che-do-hoat-dong` |
| Vùng nhớ CIO, W, H, D, T, C (Omron CP1E); X, Y (Inovance H5U); vùng giữ khi mất điện | S3, S6, S1 | `02-bo-nho-va-dia-chi/01-vung-nho-va-dia-chi-io` |
| LD, AND, OR, NOT, OUT; mạch nối tiếp, song song; tiếp điểm ảo; nút Stop thường đóng | S4, S1 | `03-lenh-bit-co-ban/01-tiep-diem-va-cuon-day` |
| SET, RSET, KEEP, DIFU, DIFD; lệnh có tiền tố @, % | S4, S1 | `03-lenh-bit-co-ban/02-set-reset-keep-va-bat-suon` |
| TIM, TIMH, TTIM: giá trị đặt, giá trị hiện tại, cờ hoàn thành | S4, S1 | `04-timer-va-counter/01-timer` |
| CNT, CNTR: đầu vào đếm, đầu vào reset; giữ giá trị khi mất điện; cờ chu kỳ đầu | S4, S3 | `04-timer-va-counter/02-counter` |
| Tự giữ, khóa chéo trong ladder | S1, S4 | `05-mach-ladder-co-ban/01-tu-giu-va-khoa-cheo-tren-plc` |
| Trễ thời gian, đếm sản phẩm | S4, S1 | `05-mach-ladder-co-ban/02-mach-tre-va-dem-san-pham` |
| Đọc chương trình một máy hoàn chỉnh | S1, S3, S4 | `05-mach-ladder-co-ban/03-doc-chuong-trinh-mot-may` |

## Ghi chú
- **Omron:** trang ia.omron.com chặn tải tự động, nhưng manual CP1E (W479, W480, W483) tải được từ files.omron.eu. CP1E cùng họ CP với CP1H anh dùng; lệnh cơ bản giống nhau, khác ở dung lượng bộ nhớ và chức năng đặc biệt. Khi làm với CP1H, tra manual W450/W451 của CP1H.
- **Inovance H5U:** em có manual phần cứng (H5U User Guide) nhưng chưa tải được tài liệu tập lệnh (Instruction Guide). Vì vậy các bài chỉ nêu phần đã kiểm (địa chỉ X, Y, kiểu đầu vào, đầu ra); tên lệnh và vùng nhớ khác của H5U chưa đưa vào.
