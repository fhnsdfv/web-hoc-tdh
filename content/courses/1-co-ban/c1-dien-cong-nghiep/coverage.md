# Ma trận phủ nội dung – C1 Điện công nghiệp cơ bản

Nguồn dùng cho khóa (id trong `content/sources.json`), chia theo loại:
- **Sách:** **S1** `kuphaldt-lia` (CC BY 4.0, được chuyển thể)
- **Bài giảng:** **S2** `caothang-khi-cu-dien`
- **Manual hãng:**
  - **S3** `siemens-3rt2-manual`
  - **S4** `abb-starting-combinations`
  - **S5** `abb-thermal-overload`
  - **S6** `abb-mcb-trip-curves`
  - **S7** `abb-tap3-earthing`
  - **S8** `abb-pilot-devices`
  - **S9** `lenze-stop-categories`
- **Bài viết:**
  - **S10** `wenglor-stop-category`
  - **S11** `myelectrical-refdes`
  - **S12** `wiki-iec-81346`
- **Sách (bổ sung khi viết bài):** **S13** `kuphaldt-liec`
- **Manual (bổ sung khi viết bài):** **S15** `siemens-ic10-protection`, **S16** `abb-mcb-catalogue`
- **Tiêu chuẩn:** **S14** `tcvn-7995-2009` (trang gốc chặn tải tự động, em mới đọc phần trích)

Cột "Nguồn" ghi các nguồn em đã mở và đọc phần liên quan khi lập đề cương.

| Chủ đề | Nguồn | Bài trong đề cương |
|---|---|---|
| Điện áp, dòng điện, điện trở, định luật Ohm, công suất, nguồn và tải | S1, S13 | `01-dien-co-ban/01-dien-ap-dong-dien-va-dinh-luat-ohm` |
| Mạch nối tiếp, song song; định luật Kirchhoff; phân tích hỏng mạch | S1, S13 | `01-dien-co-ban/02-mach-noi-tiep-song-song-va-kirchhoff` |
| Điện xoay chiều, giá trị hiệu dụng; điện ba pha, điện áp pha và điện áp dây | S1, S13, S7, S4, S14 | `01-dien-co-ban/03-dien-xoay-chieu-va-dien-ba-pha` |
| Nam châm điện, cuộn cảm, máy biến áp; nguồn điều khiển | S1, S3 | `01-dien-co-ban/04-nam-cham-dien-va-may-bien-ap` |
| Phân loại khí cụ điện; CB nhiệt–từ, đường cong B, C, D, K, Z; cầu chì | S2, S6, S16, S13, S4 | `02-khi-cu-dong-cat-va-bao-ve/01-cb-va-cau-chi` |
| Contactor: tiếp điểm chính, tiếp điểm phụ, cuộn hút; loại sử dụng AC-1, AC-3, AC-15, DC-13; tiếp điểm gương | S3, S13, S1, S4 | `02-khi-cu-dong-cat-va-bao-ve/02-contactor` |
| Rơ-le nhiệt: dòng chỉnh định, cấp ngắt, mất pha, tiếp điểm 95-96, 97-98; chọn theo dòng động cơ | S5, S15, S4 | `02-khi-cu-dong-cat-va-bao-ve/03-ro-le-nhiet-va-bao-ve-dong-co` |
| Rơ-le điều khiển, tiếp điểm dẫn hướng cưỡng bức; rơ-le thời gian; màu nút nhấn và đèn báo | S13, S1, S3, S8 | `02-khi-cu-dong-cat-va-bao-ve/04-ro-le-trung-gian-ro-le-thoi-gian-va-nut-nhan` |
| Ký hiệu IEC 60617; mã tham chiếu IEC 81346; ký hiệu đầu nối thiết bị | S11, S12, S3, S5, S1 | `03-doc-ban-ve-dien/01-ky-hieu-va-ma-thiet-bi` |
| Mạch động lực và mạch điều khiển; đánh số dây, tham chiếu chéo; sơ đồ thang | S1, S11, S4, S3 | `03-doc-ban-ve-dien/02-mach-dong-luc-va-mach-dieu-khien` |
| Khởi động trực tiếp; mạch khởi động – dừng có tự giữ | S1, S4, S5 | `04-mach-dieu-khien-bang-ro-le/01-mach-khoi-dong-dung-co-tu-giu` |
| Khóa chéo điện và cơ; đảo chiều động cơ; thời gian chuyển | S3, S1 | `04-mach-dieu-khien-bang-ro-le/02-khoa-cheo-va-dao-chieu-dong-co` |
| Khởi động sao – tam giác: dòng, mômen, trình tự, chọn contactor | S4, S3 | `04-mach-dieu-khien-bang-ro-le/03-khoi-dong-sao-tam-giac` |
| Tác hại dòng điện qua người (IEC 60479-1); sơ đồ nối đất TT, TN, IT; RCD | S7, S13 | `05-an-toan-dien/01-dien-giat-noi-dat-va-rcd` |
| Loại dừng 0, 1, 2; nút dừng khẩn cấp; khóa và treo thẻ | S9, S10, S8, S13 | `05-an-toan-dien/02-dung-may-va-dung-khan-cap` |

## Ghi chú
- **Tiêu chuẩn IEC** (60204-1, 60617, 60898-1, 60947-4-1, 60364, 60479-1, 81346) phải mua bản gốc. Em chỉ dùng các nội dung được manual hãng hoặc bài viết công khai trích lại, và ghi rõ trong bài.
- **Mã tham chiếu:** quy ước chữ cái khác nhau giữa các bản tiêu chuẩn và giữa các công ty (ví dụ contactor ghi `-K` hay `-Q`). Bài nêu cả hai cách và nhắc đọc bảng quy ước của từng bộ bản vẽ.
- **Omron, Inovance:** khóa này về điện công nghiệp chung. Trang tài liệu Omron chặn tải tự động khi soạn bài, nên ví dụ thiết bị lấy từ manual Siemens và ABB; nguyên lý giống nhau cho mọi hãng.
