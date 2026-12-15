---
title: "Cấu trúc chương trình chuẩn cho một máy"
sources: [plcopen-coding-guidelines, omron-w501-nj-nx-software, isa-tr88-00-02, wiki-packml]
terms: [io-mapping, machine-state, operating-mode, initialization, shift-register, alarm, tower-light, emergency-stop]
verified: false
---

## Mục tiêu bài học
- Chia chương trình máy thành các phần có nhiệm vụ riêng.
- Hiểu vì sao tách ánh xạ I/O, trạng thái máy, trình tự, alarm.
- Mô tả được hành vi chuẩn: bật nguồn, khởi tạo, chạy, lỗi, dừng khẩn cấp.

## Lý thuyết

### Vì sao cần cấu trúc chuẩn
- Mọi máy cùng một khung: người khác mở chương trình là biết tìm gì ở đâu.
- Sửa phần cứng, đổi PLC chỉ đụng một phần.
- Dễ kiểm tra theo danh mục ở bước 5 của quy trình.

### Sáu phần của chương trình
Cấu trúc dưới đây là một cách tổ chức thường dùng, mỗi phần là một program riêng, không trộn lẫn:

![Sáu phần của chương trình máy và dòng dữ liệu giữa chúng](../images/t1-sau-phan.svg)

| Phần | Nhiệm vụ | Quy tắc liên quan |
|---|---|---|
| **1. IO** | Chép mỗi đầu vào vật lý sang một bit trung gian, chép bit trung gian ra đầu ra vật lý. Phần còn lại chỉ dùng bit trung gian | PLCopen N1 (không dùng địa chỉ vật lý), CP12 (đầu ra ghi một lần mỗi chu kỳ) |
| **2. State** | Trạng thái máy loại trừ nhau: cần khởi tạo, đang khởi tạo, dừng, sẵn sàng, đang chạy, tay, tự động; nút Start, Stop, dừng khẩn cấp; chế độ chạy từng bước | Ý tưởng mô hình trạng thái máy (ISA-TR88, PackML) |
| **3. Units (cụm)** | Trình tự của từng cụm và trình tự chu trình chính; gọi FB thiết bị | Chương 2, 3 |
| **4. Alarm** | Gom lỗi của các FB và lỗi máy; chốt hai tầng; đèn tháp, còi | Chương 4 |
| **5. Data** | Đếm sản phẩm, thời gian chu kỳ, thời gian chạy | – |
| **6. Communication** | Ánh xạ bit, word quan trọng (trạng thái, word alarm, sản lượng, chu kỳ) sang vùng HMI hoặc Modbus | Học ở T3 |

Ánh xạ I/O có thêm một lợi ích: đổi địa chỉ đầu vào (thay mô-đun, đi lại dây) chỉ sửa một dòng ở phần IO. Trên Omron NJ/NX, việc này làm qua **biến thiết bị** gán cho cổng I/O trong I/O Map (W501).

### Trạng thái và chế độ máy
ISA-TR88.00.02 (nền của PackML) định nghĩa mô hình **trạng thái máy** và **chế độ điều khiển máy** để mọi máy hành xử thống nhất (chi tiết ở N1). Ở mức máy đơn, tối thiểu cần:
- trạng thái loại trừ nhau, tại mỗi thời điểm máy ở đúng một trạng thái;
- chế độ tay và tự động tách bạch: tay cho phép điều khiển từng thiết bị có khóa liên động, tự động chạy trình tự.

### Hành vi chuẩn
| Tình huống | Hành vi |
|---|---|
| Bật nguồn | Chưa sẵn sàng, phải khởi tạo |
| Khởi tạo (ví dụ giữ Reset vài giây) | Một trình tự riêng đưa các cụm về gốc theo thứ tự an toàn, mỗi bước có timeout; xong thì **sẵn sàng** |
| Chạy | Chỉ nhận Start khi sẵn sàng và không có lỗi |
| Lỗi | Chặn trình tự, giữ bước hiện tại; đèn đỏ, còi |
| Reset sau khi xử lý | Xóa alarm đã hết điều kiện; nhấn Start chạy tiếp từ bước đang giữ |
| Dừng khẩn cấp | Dừng trình tự, xóa cờ "đã khởi tạo" → phải khởi tạo lại |

Đèn tháp thường quy ước: xanh = đang chạy, vàng = sẵn sàng, đỏ = lỗi, xanh nhấp nháy = chờ chạy tiếp hoặc đang khởi tạo.

### Về dừng khẩn cấp
Phần chương trình chỉ quyết định máy làm gì **sau khi** nhận tín hiệu dừng khẩn cấp (dừng trình tự, giữ hoặc nhả cơ cấu nào). Mạch dừng khẩn cấp phải đáp ứng loại dừng và mức an toàn đã xác định khi đánh giá rủi ro (khóa C1, N5); không coi chương trình PLC thường là chức năng an toàn.

## Ví dụ trên máy thực tế
**Máy ép chốt theo 6 phần:**
- **IO:** `X0 → M_Start`, `X1 → M_Stop`, …; `M_ValveClamp → Y0`.
- **State:** `Ready` chỉ bật khi đã khởi tạo, không lỗi, không dừng khẩn.
- **Units:** thanh ghi dịch 5 bước; một rung xung dịch chứa mọi điều kiện chuyển; lỗi tổng chặn xung dịch. Các xi lanh dùng instance của FB xi lanh.
- **Alarm:** OR `Alarm` của 4 instance xi lanh + quá thời gian từng bước + áp suất khí thấp → lỗi tổng; word alarm cho HMI.
- **Data:** đếm sản phẩm ở bước cuối; đo thời gian chu kỳ.
- **Communication:** chỉ vùng dữ liệu HMI đọc, vì máy không nối thiết bị nào khác.

## Lưu ý theo hãng
- **Omron NJ/NX:** mỗi phần là một program gán vào task (W501). Một cách chia ngôn ngữ hay dùng: phần IO và phép tính viết bằng ST, phần còn lại bằng LD để dễ theo dõi online.
- **Inovance H5U, Omron CP1E:** cách chia chương trình thành nhiều phần tùy phần mềm lập trình của từng hãng; nguyên tắc 6 phần giữ nguyên.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
