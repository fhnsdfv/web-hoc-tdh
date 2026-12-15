# Ma trận phủ nội dung – T1 Lập trình PLC trung cấp

Nguồn dùng cho khóa (id trong `content/sources.json`), chia theo loại:
- **Sách:** **S1** `kuphaldt-lia`
- **Manual hãng:**
  - **S2** `codesys-pou-help`, **S3** `codesys-sfc-help`
  - **S4** `omron-w501-nj-nx-software`, **S5** `inovance-h5u-guide`
  - **S6** `omron-w479-cp1e-hardware`, **S7** `omron-w483-cp1e-instructions`
- **Tiêu chuẩn, hướng dẫn của hiệp hội:** **S8** `plcopen-coding-guidelines`, **S9** `isa-tr88-00-02`
- **Bài giảng:** **S10** `vlabs-alarm-annunciator`
- **Bài viết:**
  - **S11** `wiki-iec-61131-3`, **S12** `wiki-sfc`, **S13** `wiki-structured-text`, **S14** `wiki-function-block-diagram`
  - **S15** `wiki-finite-state-machine`, **S16** `wiki-alarm-management`
  - **S17** `wiki-iec-81346`, **S18** `wiki-packml`

Cột "Nguồn" ghi các nguồn em đã mở và đọc phần liên quan khi lập đề cương.

| Chủ đề | Nguồn | Bài trong đề cương |
|---|---|---|
| IEC 61131-3: lịch sử phiên bản, POU (program, function, FB), cấu hình, tác vụ | S11, S1, S2, S4 | `01-ngon-ngu-iec-61131-3/01-tieu-chuan-va-pou` |
| Bốn ngôn ngữ LD, FBD, ST, SFC; IL bị bỏ; hãng hỗ trợ ngôn ngữ nào | S11, S1, S13, S14, S4, S5 | `01-ngon-ngu-iec-61131-3/02-bon-ngon-ngu-lap-trinh` |
| Trình tự máy: bước, điều kiện chuyển, quá thời gian chờ | S12, S1, S9 | `02-lap-trinh-tuan-tu/01-trinh-tu-may` |
| Máy trạng thái bằng ST (CASE); thanh ghi dịch (SFT) | S15, S13, S7 | `02-lap-trinh-tuan-tu/02-may-trang-thai-va-thanh-ghi-dich` |
| SFC: bước, chuyển tiếp, action, qualifier N/S/R/L/D/P, nhánh song song | S12, S3, S5 | `02-lap-trinh-tuan-tu/03-sfc` |
| Function và function block: instance, bộ nhớ, cách gọi | S2, S4, S11 | `03-khoi-ham/01-function-va-function-block` |
| Thiết kế FB dùng lại: giao diện lệnh/trạng thái/alarm, không dùng biến ngoài | S8, S2, S4 | `03-khoi-ham/02-thiet-ke-fb-xi-lanh-motor` |
| Tín hiệu 4–20 mA, y = mx + b, dải số của mô-đun analog, phát hiện đứt dây, lệnh SCL | S1, S6, S7 | `04-analog-va-alarm/01-tin-hieu-analog-va-scaling` |
| Alarm và cảnh báo: chốt, xác nhận, reset, mức lỗi, alarm flood | S10, S16, S4 | `04-analog-va-alarm/02-xu-ly-alarm` |
| Quy trình làm máy 5 bước: yêu cầu, phần cứng, bản vẽ điện, lập trình, chạy thử | S8, S4, S17 | `05-cau-truc-chuong-trinh-may/01-quy-trinh-lam-may-5-buoc` |
| Cấu trúc chương trình: ánh xạ I/O, trạng thái, cụm, alarm, dữ liệu, truyền thông; quy tắc PLCopen | S8, S4, S9, S18 | `05-cau-truc-chuong-trinh-may/02-cau-truc-chuong-trinh-chuan` |

## Ghi chú
- Bản gốc IEC 61131-3 và ISA-18.1/18.2 phải mua. Phần tiêu chuẩn lấy qua Wikipedia, PLCopen, manual hãng; phần chuỗi xác nhận báo động lấy qua bài giảng Virtual Labs có trích ISA-18.1.
- Ví dụ cấu trúc chương trình ở chương 5 theo quy ước làm máy của anh (6 phần, lưu trình bằng thanh ghi dịch, alarm chốt hai tầng), đối chiếu với quy tắc PLCopen.
- Lập trình hướng đối tượng, PackML, thư viện FB chi tiết học ở N1; điều khiển trục học ở T2; PID học ở T6.
