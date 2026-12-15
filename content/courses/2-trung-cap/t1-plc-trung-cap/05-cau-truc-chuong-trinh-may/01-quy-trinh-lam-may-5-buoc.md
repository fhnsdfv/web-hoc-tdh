---
title: "Quy trình làm máy 5 bước"
sources: [omron-w501-nj-nx-software, plcopen-coding-guidelines, wiki-iec-81346]
terms: [commissioning, reference-designation, step-timeout, cycle-time, io-mapping]
verified: false
---

## Mục tiêu bài học
- Nắm năm bước làm phần điều khiển của một máy, từ yêu cầu tới nghiệm thu.
- Biết đầu vào, đầu ra của từng bước.
- Hiểu vì sao phải thiết kế trước khi lập trình.

## Lý thuyết

### Thiết kế trước, lập trình sau
Quy tắc CP5 của PLCopen: ứng dụng phải được **thiết kế tốt, tốt nhất là trước khi bắt đầu lập trình**, theo nguyên tắc chia module và đóng gói. Hướng dẫn kèm theo:
- dùng mảng gom các biến cùng kiểu;
- dùng cấu trúc gom các biến liên quan khác kiểu;
- dùng function, FB để chia phần lớn thành phần nhỏ và dùng lại mã chung.

Omron W501 cũng đặt **thiết kế phần mềm** (I/O và xử lý, task, program) là bước đầu tiên trong quy trình tổng thể. Sau đó mới đến cài đặt, lập trình, chạy thử offline, lắp phần cứng, đi dây và chạy thử trên máy thật.

### Năm bước
![Quy trình 5 bước làm máy: yêu cầu, phần cứng, bản vẽ điện, lập trình, chạy thử](../images/t1-quy-trinh-5-buoc.svg)

| Bước | Làm gì | Kết quả bàn giao |
|---|---|---|
| **1. Yêu cầu và lưu trình** | Phân tích yêu cầu công nghệ: máy làm gì, năng suất, các cụm; lập lưu trình chạy | Bảng bước (bước, hành động, điều kiện chuyển, thời gian chờ), danh sách alarm |
| **2. Phần cứng** | Đếm I/O, chọn PLC, drive, cảm biến, van, nguồn, thiết bị tủ | Danh sách thiết bị, bảng I/O sơ bộ |
| **3. Bản vẽ điện** | Vẽ sơ đồ nguồn, động lực, điều khiển, I/O; ký hiệu và mã tham chiếu theo IEC (khóa C1) | Bộ bản vẽ, bảng I/O có địa chỉ thật |
| **4. Lập trình** | PLC, HMI, truyền thông theo cấu trúc chuẩn (bài 5.2); chạy thử offline trên phần mềm mô phỏng nếu có | Chương trình PLC, màn hình HMI |
| **5. Chạy thử và tối ưu** | Kiểm I/O, khởi tạo, chu trình, lỗi, dừng khẩn cấp; tối ưu thời gian chu kỳ | Biên bản chạy thử, máy bàn giao |

Mỗi bước dùng kết quả của bước trước:
- lưu trình (bước 1) quyết định số cảm biến, van (bước 2);
- bảng I/O (bước 2, 3) là đầu vào của phần ánh xạ I/O trong chương trình (bước 4);
- bảng bước và danh sách alarm (bước 1) thành trình tự và phần alarm (bước 4), rồi thành danh mục kiểm tra (bước 5).

### Chạy thử offline
Omron W501 có bước **gỡ lỗi offline** (offline debugging) ngay sau lập trình, trước khi lắp phần cứng: chạy chương trình trên bộ mô phỏng của Sysmac Studio. Nhờ vậy lỗi logic được tìm và sửa trước khi có máy thật (học kỹ ở N1: chạy thử ảo).

### Kiểm tra ở bước 5
Danh mục tối thiểu:
1. **Kiểm I/O:** từng cảm biến báo đúng địa chỉ, từng van, động cơ chạy đúng chiều.
2. **Khởi tạo:** từ trạng thái bất kỳ, máy về gốc đúng thứ tự.
3. **Chu trình:** chạy từng bước rồi chạy liên tục.
4. **Lỗi:** rút từng cảm biến, chặn từng xi lanh → đúng alarm, máy dừng đúng bước, reset rồi chạy tiếp được.
5. **Dừng khẩn cấp:** máy dừng an toàn theo yêu cầu đã đánh giá (khóa C1: loại dừng; N5: an toàn máy).
6. **Thời gian chu kỳ:** đo, tìm bước chờ lâu nhất để tối ưu.

## Ví dụ trên máy thực tế
**Máy ép chốt 4 xi lanh, đi theo 5 bước:**
1. Lưu trình: 5 bước (chờ, kẹp, ép, nhả ép, nhả kẹp), timeout 2 s mỗi bước; 6 alarm.
2. Phần cứng: 8 cảm biến xi lanh + start, stop, dừng khẩn, reset, cảm biến phôi → khoảng 14 đầu vào; 4 van + đèn tháp, còi → khoảng 8 đầu ra; chọn PLC dư khoảng 20 % I/O cho sửa đổi sau.
3. Bản vẽ: mỗi trang một nhóm (nguồn, đầu vào, đầu ra), ghi mã thiết bị.
4. Lập trình theo 6 phần (bài 5.2); thử offline chu trình và các lỗi.
5. Chạy thử theo danh mục trên, ghi biên bản.

Số I/O và mức dư 20 % là số minh họa; mức dư thực tế theo yêu cầu của dự án.

## Lưu ý theo hãng
- **Omron NJ/NX:** quy trình tổng thể trong W501 mục 1-3 (thiết kế → cài đặt và lập trình → gỡ lỗi offline → lắp đặt → đi dây → chạy thử). Gán biến thiết bị cho cổng I/O trong I/O Map của Sysmac Studio.
- Hãng khác có bộ mô phỏng riêng hoặc không có; kiểm tra trước để lên kế hoạch chạy thử offline.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
