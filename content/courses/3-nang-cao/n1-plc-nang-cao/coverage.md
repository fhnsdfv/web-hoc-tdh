# Ma trận phủ nội dung – N1 PLC nâng cao

Nguồn dùng cho khóa (id trong `content/sources.json`), chia theo loại:
- **Tài liệu kỹ thuật, tiêu chuẩn:**
  - **S1** `plcopen-oop-guidelines`
  - **S2** `plcopen-compliant-libraries`
  - **S3** `plcopen-coding-guidelines`
  - **S4** `isa-tr88-00-02`
  - **S5** `opc-30050-packml`
- **Manual hãng:**
  - **S6** `codesys-oop-help`
  - **S7** `siemens-lpml-v30`
  - **S8** `beckhoff-tc3-packml-v2`
  - **S9** `omron-w504-sysmac-studio`
  - **S10** `omron-w618-3d-simulation`
  - **S11** `beckhoff-te1111`
  - **S12** `omron-w589-version-control`
  - **S13** `beckhoff-tc3-sourcecontrol`
  - **S20** `beckhoff-tc3-plc-intro`, **S21** `beckhoff-tc3-super`, **S22** `beckhoff-tc3-method`, **S23** `beckhoff-tc3-abstract` (thêm khi viết chương 1)
  - **S24** `codesys-libraries` (thêm khi viết chương 2)
- **Sách:** **S14** `pro-git`
- **Bài viết, bài báo:**
  - **S15** `wiki-isa88`
  - **S16** `wiki-packml`
  - **S17** `raffaeli-vc-2022`
  - **S18** `johansson-vc-2017`
  - **S19** `inovance-codesys`

Cột "Nguồn" ghi các nguồn em đã mở và đọc phần liên quan khi lập đề cương.

| Chủ đề | Nguồn | Bài trong đề cương |
|---|---|---|
| Bản 3 của IEC 61131-3: lớp, method, interface, kế thừa, namespace; so sánh với C++, Java, C# | S1, S6, S9, S19, S20 | `01-lap-trinh-huong-doi-tuong/01-tu-khoi-chuc-nang-den-doi-tuong` |
| Method, property, phạm vi truy cập, con trỏ THIS | S1, S6 | `01-lap-trinh-huong-doi-tuong/02-method-property-va-pham-vi-truy-cap` |
| Interface, biến kiểu interface, liên kết động, đa hình | S1, S6 | `01-lap-trinh-huong-doi-tuong/03-interface-va-da-hinh` |
| Kế thừa (EXTENDS, SUPER, ghi đè), kết hợp, SOLID, chi phí khi chạy | S1, S2, S6, S21, S22, S23 | `01-lap-trinh-huong-doi-tuong/04-ke-thua-ket-hop-va-solid` |
| Mô hình vật lý ISA-88 (unit, equipment module, control module); module và lệnh theo PLCopen | S1, S3, S15 | `02-thiet-ke-thu-vien-fb/01-chia-may-thanh-module` |
| FB kích hoạt theo sườn: Execute, Done, Busy, Error, Abort; bắt tay chuẩn và bắt tay nhanh | S2 | `02-thiet-ke-thu-vien-fb/02-fb-kich-hoat-theo-suon-execute` |
| FB điều khiển theo mức: Enable; hành vi liên tục; giới hạn thời gian; miền lỗi và mã lỗi | S2, S3, S24 | `02-thiet-ke-thu-vien-fb/03-fb-dieu-khien-theo-muc-va-ma-loi` |
| Quy tắc viết code PLCopen; đóng gói, đặt phiên bản và phát hành thư viện | S3, S2, S24, S9 | `02-thiet-ke-thu-vien-fb/04-quy-tac-viet-code-va-phat-hanh-thu-vien` |
| Nguồn gốc PackML; 17 trạng thái; lệnh; trạng thái hành động và trạng thái chờ | S4, S5, S7, S8, S16 | `03-chuan-packml/01-mo-hinh-trang-thai-packml` |
| Chế độ vận hành (Production, Maintenance, Manual, chế độ người dùng); điều kiện đổi chế độ | S4, S5, S7, S8 | `03-chuan-packml/02-che-do-van-hanh` |
| PackTags: Command, Status, Admin; tốc độ chuẩn hóa; dữ liệu cho OEE | S4, S5, S16 | `03-chuan-packml/03-packtags` |
| Triển khai PackML: bộ quản lý trạng thái, FB trạng thái, thư viện của Siemens và Beckhoff | S5, S7, S8 | `03-chuan-packml/04-trien-khai-packml-tren-plc` |
| Chạy thử ảo: định nghĩa, lợi ích, khó khăn; mô phỏng và giả lập | S17, S18, S10 | `04-chay-thu-ao/01-chay-thu-ao-la-gi` |
| Bốn cách kiểm chứng chương trình (thật, HiL, RiL, SiL); mô hình hình học, động học, logic | S17, S18, S10, S11 | `04-chay-thu-ao/02-sil-hil-va-mo-hinh-thiet-bi` |
| Quy trình 5 bước; ánh xạ I/O; kịch bản thử; giới hạn của mô phỏng | S18, S10, S17 | `04-chay-thu-ao/03-quy-trinh-va-kich-ban-thu` |
| Khái niệm quản lý phiên bản; Git: commit, nhánh, gộp; cách lưu dự án PLC thành file | S14, S12, S13 | `05-quan-ly-phien-ban/01-git-cho-du-an-plc` |
| Làm việc nhóm: kho chung, xung đột, giới hạn khi gộp dự án PLC; phát hành và gắn nhãn phiên bản | S14, S12, S13 | `05-quan-ly-phien-ban/02-lam-viec-nhom-va-phat-hanh` |

## Ghi chú
- **ISA-TR88.00.02 (S4):** bản gốc phải mua. Em chỉ đọc được mục lục trong bản xem trước công khai. Định nghĩa trạng thái, lệnh và chế độ lấy từ OPC 30050 (S5) và manual thư viện PackML của Siemens (S7), Beckhoff (S8); các tài liệu này đều trích TR88.00.02.
- **IEC 61131-3:** bản gốc phải mua. Phần định nghĩa lấy qua tài liệu của PLCopen (S1), có trích tiêu chuẩn.
- **Omron và Inovance:**
  - Manual Sysmac Studio (S9, bản W504-E1-48) mô tả namespace và thư viện, nhưng không có mục nào về method, interface hay kế thừa.
  - Bộ điều khiển Inovance AM600, AM400 lập trình bằng InoProShop, dựa trên CODESYS; IPC AC800, AC700 dùng các ngôn ngữ của CODESYS (S19). Em chưa có tài liệu chính hãng về mức hỗ trợ OOP của từng phiên bản phần mềm, nên bài chỉ ghi phần đã kiểm.
