# Ma trận phủ nội dung – T3 Truyền thông công nghiệp và HMI/SCADA

Nguồn dùng cho khóa (id trong `content/sources.json`), chia theo loại:
- **Sách:** **S1** `kuphaldt-lia-networks`, **S2** `kuphaldt-lia-hmi`, **S3** `ad-motion-handbook`
- **Manual hãng:** **S4** `siemens-recipe-sync`, **S5** `maple-ebpro-recipe`
- **Bài viết:**
  - **S6** `wiki-modbus`, **S7** `wiki-rs-485`, **S8** `wiki-ethernet-ip`, **S9** `wiki-profinet`, **S10** `wiki-cc-link`, **S11** `wiki-ethercat`, **S12** `wiki-scada`
  - **S13** `isa-high-performance-hmi` (ISA), **S14** `controlcom-going-gray`

Cột "Nguồn" ghi các nguồn em đã mở và đọc phần liên quan khi lập đề cương.

| Chủ đề | Nguồn | Bài trong đề cương |
|---|---|---|
| Truyền thông nối tiếp không đồng bộ: tốc độ bit, bit start/stop, parity | S1 | `01-truyen-thong-noi-tiep/01-co-ban-truyen-thong-noi-tiep` |
| RS-232 (đơn cực, điểm–điểm), RS-422/485 (vi sai, nhiều trạm, 1200 m), điện trở đầu cuối | S1, S7 | `01-truyen-thong-noi-tiep/02-rs232-va-rs485` |
| Modbus: master/slave, 247 trạm, vùng dữ liệu 0xxxx–4xxxx, địa chỉ tương đối, mã chức năng | S1, S6 | `02-modbus/01-mo-hinh-va-bang-dia-chi` |
| Khung RTU (địa chỉ, mã, dữ liệu, CRC, khoảng lặng 3,5 ký tự), ASCII, Modbus TCP (cổng 502, MBAP) | S1, S6 | `02-modbus/02-khung-rtu-va-tcp` |
| EtherNet/IP (CIP, ODVA), PROFINET (IO-Controller/Device, lớp CC-A…D, IRT), CC-Link IE (CLPA), EtherCAT | S8, S9, S10, S11, S3 | `03-ethernet-cong-nghiep/01-cac-mang-ethernet-cong-nghiep` |
| Chọn mạng theo hãng PLC, thiết bị, yêu cầu đồng bộ | S3, S8, S9, S10, S11 | `03-ethernet-cong-nghiep/02-chon-mang` |
| HMI: tag, phân cấp màn hình mức 1–4, màu sắc, faceplate (ISA-101 qua bài của ISA, control.com) | S2, S13, S14 | `04-thiet-ke-hmi/01-nguyen-tac-thiet-ke-man-hinh` |
| Alarm trên HMI, recipe và bộ dữ liệu | S13, S4, S5 | `04-thiet-ke-hmi/02-alarm-va-recipe` |
| Kiến trúc SCADA: các mức, máy giám sát, RTU, PLC, tag database, historian | S12, S2 | `05-scada/01-kien-truc-scada` |

## Ghi chú
- Đặc tả Modbus trên modbus.org, bản ISA-101 và ISA-18.2 không tải được hoặc phải mua; phần Modbus lấy theo Kuphaldt và Wikipedia, phần HMI lấy theo bài viết của ISA (Hollifield) và control.com.
- Trang recipe của Rockwell và Pro-face chặn tải; phần recipe dùng app note Siemens và tài liệu Maple Systems (EBPro).
- OPC UA, MES, an ninh mạng học ở N5.
