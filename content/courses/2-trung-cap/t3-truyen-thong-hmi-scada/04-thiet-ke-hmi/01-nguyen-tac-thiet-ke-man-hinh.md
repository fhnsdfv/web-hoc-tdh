---
title: "Nguyên tắc thiết kế màn hình HMI"
sources: [kuphaldt-lia-hmi, isa-high-performance-hmi, controlcom-going-gray]
terms: [hmi, hmi-tag, screen-hierarchy, faceplate]
verified: false
---

## Mục tiêu bài học
- Hiểu HMI làm việc với PLC qua tag.
- Biết phân cấp màn hình theo tinh thần ISA-101.
- Áp dụng nguyên tắc dùng màu và hiển thị giá trị trong ngữ cảnh.

## Lý thuyết

### HMI là "cửa sổ" vào bộ nhớ PLC
Kuphaldt mô tả:
- PLC tự nó không hiển thị được dữ liệu cho người vận hành. HMI cho phép đọc, ghi **một số biến chọn lọc** mà không để người không có chuyên môn sửa chương trình.
- HMI có thể là máy tính chạy phần mềm đồ họa, hoặc màn hình chuyên dụng gắn mặt tủ (thường cảm ứng).
- HMI hiện nay hầu như đều **dựa trên tag**: mỗi đối tượng đồ họa gắn với ít nhất một tag, tag gắn với bit hoặc word trong PLC qua cơ sở dữ liệu tag.
- HMI có thể giới hạn quyền xem, sửa theo người dùng.

### Phân cấp màn hình (ISA-101)
Bài viết của ISA (Hollifield) đề xuất màn hình **phân cấp, đi dần vào chi tiết**, không làm "phẳng" như một chồng bản vẽ P&ID:

| Mức | Màn hình | Nội dung |
|---|---|---|
| 1 | Tổng quan khu vực | Toàn bộ phạm vi người vận hành phụ trách; vài chỉ số chính; nhìn là biết chạy tốt hay không |
| 2 | Cụm thiết bị | Màn hình chính để giám sát, thao tác một cụm (ví dụ trạm cấp phôi) |
| 3 | Chi tiết | Một thiết bị hoặc một vòng điều khiển; dùng để chẩn đoán |

Nhấn vào một giá trị, thiết bị → mở **faceplate** (cửa sổ thao tác thiết bị); faceplate không được che phần chính của màn hình.

![Phân cấp màn hình HMI từ tổng quan tới chi tiết](../images/t3-phan-cap-hmi.svg)

### Dùng màu
Theo ISA (Hollifield) và control.com:
- **Nền xám, màu dịu** cho trạng thái bình thường; **màu sáng chỉ dành cho bất thường** (alarm, chế độ lạ).
- **Màu báo alarm không dùng cho việc khác.** Kiểu "đỏ = tắt, xanh = chạy" bị coi là sai phổ biến nhất, vì đỏ là màu alarm mà "tắt" thường là trạng thái bình thường.
- **Không dùng màu làm cách phân biệt duy nhất**; kết hợp hình dạng, chữ.
- Người vận hành quen màn hình nhiều màu lúc đầu thấy giao diện xám "nhạt nhẽo", nhưng đổi ý sau khi được đào tạo và dùng quen (control.com).

### Giá trị trong ngữ cảnh
HMI hiệu năng cao cho thấy không chỉ con số mà **con số đó so với "mức tốt"**: thanh analog có vùng bình thường, vạch alarm, vạch khóa liên động. Liếc qua vài giây là biết giá trị nào lệch, lệch bao nhiêu.

## Ví dụ trên máy thực tế
**Màn hình máy đóng gói:**
- **Mức 1:** tổng quan máy: trạng thái (chạy, sẵn sàng, lỗi), sản lượng, chu kỳ, alarm đang có.
- **Mức 2:** từng trạm: cấp hộp, dán nhãn, đóng thùng; mỗi xi lanh, động cơ là một biểu tượng xám, đổi hình dạng khi lỗi.
- **Mức 3:** chi tiết trạm dán nhãn: cảm biến, timeout, thông số; faceplate từng xi lanh có nút tay, trạng thái ORG/END.
- Màn hình chẩn đoán I/O, truyền thông dành cho bảo trì, đặt sau mật khẩu.

## Lưu ý theo hãng
- Phần mềm HMI các hãng khác nhau nhưng đều có tag, màn hình, cửa sổ bật lên; áp dụng phân cấp và quy tắc màu ở bài này cho mọi hãng.
- Bản gốc ISA-101 phải mua; mã màu, cỡ chữ chi tiết lấy theo tiêu chuẩn hoặc hướng dẫn nội bộ công ty.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
