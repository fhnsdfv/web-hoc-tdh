---
title: "Mô hình ISA-95 và MES"
sources: [wiki-isa-95, wiki-mes, wiki-scada, isa-tr88-00-02]
terms: [isa-95, mes, erp, oee, scada]
verified: false
---

## Mục tiêu bài học
- Biết các mức của mô hình ISA-95 và máy nằm ở đâu.
- Hiểu MES làm gì, khác ERP và SCADA thế nào.
- Biết máy cần cung cấp dữ liệu gì cho MES.

## Lý thuyết

### Phân cấp ISA-95
Theo Wikipedia, chuẩn ANSI/ISA-95 đặt MES ở **mức 3**, giữa **ERP ở mức 4** và **điều khiển quá trình ở mức 0, 1, 2** (nội dung mức 0–2 như mô hình SCADA ở khóa T3):

| Mức | Thành phần | Ví dụ |
|---|---|---|
| 4 | ERP: kế hoạch kinh doanh, đơn hàng, vật tư | Phần mềm quản trị doanh nghiệp |
| 3 | MES: quản lý vận hành sản xuất | Lệnh sản xuất, truy xuất, OEE |
| 2 | Giám sát, điều khiển: SCADA, HMI | Máy tính giám sát (khóa T3) |
| 1 | Điều khiển: PLC, bộ điều khiển | PLC của máy |
| 0 | Thiết bị quá trình | Cảm biến, cơ cấu chấp hành |

Phần 3 của ISA-95 (2005) mô tả các chức năng, hoạt động ở mức 3.

![Phân cấp ISA-95: ERP, MES, SCADA, PLC, thiết bị](../images/n5-isa95.svg)

### MES làm gì
MES là hệ thống máy tính **theo dõi và ghi lại** quá trình biến nguyên liệu thành thành phẩm, giúp người ra quyết định hiểu tình trạng sản xuất hiện tại. Các chức năng (Wikipedia):
- quản lý định nghĩa sản phẩm, lập lịch tài nguyên;
- thực hiện và phát lệnh sản xuất;
- phân tích sản xuất, quản lý thời gian dừng để tính **OEE**;
- chất lượng sản phẩm, **truy xuất nguồn gốc** vật tư;
- tạo hồ sơ "as-built": dữ liệu, quy trình, kết quả của từng sản phẩm.

### Máy cung cấp gì cho MES
Từ phía máy (PLC), MES thường cần:
- **trạng thái máy** (đang chạy, dừng, lỗi) để tính thời gian dừng, OEE;
- **sản lượng**, sản phẩm đạt và lỗi;
- **mã lỗi, alarm** kèm thời gian;
- **dữ liệu sản phẩm** (số lô, thông số đo) để truy xuất;
- nhận **lệnh sản xuất, recipe** từ MES.

Trạng thái máy theo một mô hình chuẩn (ISA-TR88, PackML; khóa N1) giúp MES đọc được nhiều máy khác hãng theo cùng một cách.

## Ví dụ trên máy thực tế
**Dây chuyền đóng gói nối MES:**
- MES gửi lệnh: mã sản phẩm, số lượng, số lô → PLC chọn recipe.
- PLC báo: trạng thái PackML, sản lượng tốt/lỗi, mã alarm.
- MES tính OEE theo ca, lưu hồ sơ lô; ERP nhận số lượng hoàn thành.

## Lưu ý theo hãng
- Giao diện giữa máy và MES thường qua OPC UA (bài 1.2) hoặc giao thức mà MES hỗ trợ; thống nhất danh sách dữ liệu (tag, ý nghĩa, đơn vị) với đội MES ngay từ đầu dự án.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
