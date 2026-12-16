# Ma trận phủ nội dung – N5 Hệ thống và an toàn máy

Nguồn dùng cho khóa (id trong `content/sources.json`), chia theo loại:
- **Manual hãng:** **S1** `pilz-functional-safety-poster`, **S2** `ur-collaborative-safety-functions`, **S3** `abb-s4cplus-spec`, **S4** `lenze-stop-categories`
- **Tiêu chuẩn, hiệp hội:** **S5** `opc-30050-packml`, **S6** `isa-tr88-00-02`
- **Bài viết:**
  - **S7** `wiki-opc-ua`, **S8** `wiki-mes`, **S9** `wiki-isa-95`, **S10** `wiki-iiot`, **S11** `wiki-scada`, **S12** `wiki-iec-62443`
  - **S13** `wiki-iso-13849`, **S14** `wiki-safety-relay`, **S15** `digikey-safety-relay-vs-plc`, **S16** `wiki-iso-10218`, **S17** `wiki-cobot`

Cột "Nguồn" ghi các nguồn em đã mở và đọc phần liên quan khi lập đề cương.

| Chủ đề | Nguồn | Bài trong đề cương |
|---|---|---|
| ISA-95 mức 0–4, chức năng MES, dữ liệu máy cần cung cấp | S9, S8, S11, S6 | `01-ket-noi-he-thong/01-isa-95-va-mes` |
| OPC UA: IEC 62541, mô hình thông tin, đặc tả đồng hành (OPC 30050 PackML), client/server, PubSub, bảo mật | S7, S5 | `01-ket-noi-he-thong/02-opc-ua` |
| IIoT, điện toán biên, kiến trúc lai; thiết kế luồng dữ liệu máy – MES | S10, S8, S7 | `01-ket-noi-he-thong/03-iiot-va-luong-du-lieu` |
| IEC 62443: vai trò, vùng, kênh, SL 1–4 | S12, S7, S10 | `02-an-ninh-mang/01-iec-62443` |
| ISO 12100: các bước đánh giá rủi ro, ba bước giảm thiểu, chức năng an toàn | S1, S13 | `03-danh-gia-rui-ro/01-quy-trinh-iso-12100` |
| Đồ thị S – F – P, bảng PLr a–e, xác định tham số P (bản 2023) | S1, S13 | `03-danh-gia-rui-ro/02-xac-dinh-plr` |
| PL và PFHd, Category B–4, MTTFd, DCavg, CCF, cảm biến – logic – chấp hành | S13, S1 | `04-iso-13849-va-thiet-bi-an-toan/01-category-mttfd-dc-pl` |
| Rơ-le an toàn (tiếp điểm dẫn hướng cưỡng bức, dư), PLC an toàn, so sánh, loại dừng | S14, S15, S4, S1 | `04-iso-13849-va-thiet-bi-an-toan/02-safety-relay-va-safety-plc` |
| ISO 10218 (2011, 2025), chức năng an toàn cell robot, quy trình người tích hợp | S16, S3, S2, S1 | `05-an-toan-robot/01-iso-10218-va-cell-robot` |
| ISO/TS 15066, bốn kiểu vận hành cộng tác, PFL theo ứng dụng | S2, S16, S17 | `05-an-toan-robot/02-cobot-va-iso-ts-15066` |

## Ghi chú
- Bản gốc ISO 12100, ISO 13849-1, ISO 10218, ISO/TS 15066, IEC 62443 phải mua. Bảng PLr lấy từ hình đồ thị rủi ro trên poster của Pilz (em đọc trực tiếp hình trong file PDF); bảng PFHd lấy theo biểu đồ của Pilz và Wikipedia.
- Trang của Pilz (web), Festo, TÜV SÜD, ISO, ISA, automation.com chặn tải khi soạn khóa; bài so sánh rơ-le và PLC an toàn dùng bài của DigiKey.
- Khóa chỉ trình bày nguyên tắc; thiết kế, kiểm chứng mạch an toàn thật phải theo bản tiêu chuẩn đầy đủ và người có thẩm quyền.
