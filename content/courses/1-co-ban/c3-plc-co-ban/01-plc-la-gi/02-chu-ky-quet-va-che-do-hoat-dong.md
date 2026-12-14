---
title: "Chu kỳ quét và chế độ hoạt động"
sources: [omron-w480-cp1e-software, kuphaldt-lia, hnue-plc]
terms: [scan-cycle, io-refresh, cycle-time, cpu-unit, force-set, online-editing]
verified: false
---

## Mục tiêu bài học
- Giải thích được chu kỳ quét: PLC làm những việc gì, theo thứ tự nào.
- Hiểu hệ quả của chu kỳ quét: tín hiệu vào ngắn hơn một chu kỳ có thể bị bỏ sót, đầu ra chỉ đổi sau khi làm tươi I/O.
- Phân biệt ba chế độ PROGRAM, MONITOR, RUN của Omron.

## Lý thuyết

### PLC chạy chương trình thế nào
Manual phần mềm CP1E (W480) mô tả: CPU đọc và ghi dữ liệu trong **vùng nhớ I/O** trong khi chạy chương trình ladder, bằng cách thực hiện **từng lệnh một, theo thứ tự từ đầu đến cuối**. Xong lệnh cuối, nó làm tiếp các việc khác rồi quay lại từ đầu. Một vòng như vậy là một **chu kỳ quét**.

Một chu kỳ của CP1E gồm:

| Bước | Việc làm |
|---|---|
| 1. Xử lý chung | Tự chẩn đoán, ví dụ kiểm tra bus I/O |
| 2. Chạy chương trình | Thực hiện các lệnh từ đầu chương trình |
| 3. **Làm tươi I/O** | Trao đổi dữ liệu giữa vùng nhớ I/O và các đầu nối vào ra thật (cảm biến, công tắc, van…) |
| 4. Phục vụ ngoại vi | Truyền thông qua cổng, trao đổi với phần mềm CX-Programmer |

Giáo trình ĐH Sư phạm Hà Nội mô tả cùng ý: nhập dữ liệu từ thiết bị ngoại vi vào bộ đệm → thực hiện chương trình → truyền thông và kiểm tra lỗi → chuyển dữ liệu từ bộ đệm ra thiết bị ngoại vi. Chương trình được quét từ trái sang phải, từ trên xuống dưới.

![Chu kỳ quét của PLC: xử lý chung, chạy chương trình, làm tươi I/O, phục vụ ngoại vi](../images/c3-chu-ky-quet.svg)

### Thời gian chu kỳ
Theo W480, **thời gian chu kỳ** là khoảng thời gian giữa hai lần làm tươi I/O. CX-Programmer hiển thị thời gian chu kỳ trung bình ở thanh trạng thái dưới cùng của cửa sổ chương trình ladder. Giáo trình ĐH Sư phạm Hà Nội lưu ý thời gian quét phụ thuộc vào độ lớn chương trình và tốc độ CPU.

### Hệ quả của chu kỳ quét
Kuphaldt nhấn mạnh: PLC thường **không** cập nhật đầu vào, đầu ra số **trong lúc** đang quét chương trình. Việc đó làm trước hoặc sau mỗi lần quét. Từ đó:
- **Đầu vào được "chụp" một lần mỗi chu kỳ.** Tín hiệu ngắn hơn một chu kỳ (cộng thời gian lọc đầu vào) có thể bị bỏ sót. Muốn bắt xung rất nhanh phải dùng đầu vào tốc độ cao hoặc ngắt.
- **Đầu ra chỉ đổi ở lần làm tươi I/O.** Nếu một nhánh bật Y rồi nhánh sau lại tắt Y trong cùng một chu kỳ, thiết bị thật chỉ thấy trạng thái cuối cùng.
- **Thứ tự các nhánh quan trọng.** Nhánh phía trên dùng một bit do nhánh phía dưới tạo ra thì phải đợi tới chu kỳ sau mới thấy giá trị mới.

### Chế độ hoạt động (Omron CP1E)
| Chế độ | Chương trình | Dùng để |
|---|---|---|
| **PROGRAM** | Không chạy | Cài PLC Setup, nạp và kiểm tra chương trình, chuẩn bị (ép bit…) |
| **MONITOR** | Chạy | Sửa chương trình khi đang chạy, ép bit ON/OFF, đổi giá trị hiện tại; chỉnh khi chạy thử |
| **RUN** | Chạy | Vận hành thật; một số thao tác bị khóa |

Mặc định CP1E khởi động ở **RUN**. Muốn khởi động ở PROGRAM hoặc MONITOR thì đặt trong mục Startup Setting của PLC Setup bằng CX-Programmer.

## Ví dụ trên máy thực tế
**Cảm biến đếm sản phẩm bỏ sót hộp khi băng tải chạy nhanh:**
- Hộp che cảm biến trong khoảng 5 ms, nhưng chu kỳ quét 10 ms và bộ lọc đầu vào 8 ms.
- PLC có thể không bao giờ thấy tín hiệu, hoặc lúc thấy lúc không.
- Cách sửa: giảm thời gian lọc của đầu vào đó, dùng đầu vào tốc độ cao (bộ đếm tốc độ cao), hoặc dời cảm biến sao cho tín hiệu dài hơn.

**Chạy thử máy mới:** để PLC ở MONITOR để vừa chạy vừa ép bit thử van, sửa nhỏ chương trình. Chạy xong chuyển sang RUN và đặt chế độ khởi động là RUN.

## Lưu ý theo hãng
- **Omron CP1E:** chu kỳ trung bình xem trên thanh trạng thái CX-Programmer; ba chế độ PROGRAM, MONITOR, RUN chọn bằng phần mềm hoặc PLC Setup.
- **Inovance H5U:** đầu vào X0–X3 là đầu vào tốc độ cao, dùng cho tín hiệu quá nhanh so với chu kỳ quét (khóa C2). Cách đặt chế độ và xem chu kỳ quét xem trong manual phần mềm của Inovance.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
