Khóa T1 đưa lập trình PLC từ các rung rời rạc (C3) lên mức lập trình máy có cấu trúc: viết theo tiêu chuẩn IEC 61131-3, tổ chức trình tự rõ ràng, đóng gói thiết bị vào function block, xử lý analog và alarm đúng cách, và dựng chương trình theo một khung chuẩn. Lập trình hướng đối tượng, PackML, thư viện FB học ở N1.

## Mạch kiến thức của khóa
| Chương | Trả lời câu hỏi | Công cụ chính |
|---|---|---|
| 1. IEC 61131-3 và các ngôn ngữ | Chương trình PLC được tổ chức thế nào, viết bằng ngôn ngữ gì? | POU (program, FB, function), task, LD, FBD, ST, SFC |
| 2. Lập trình tuần tự | Viết trình tự máy sao cho rõ và không treo? | Bảng bước, máy trạng thái CASE, thanh ghi dịch, SFC, timeout bước |
| 3. Function và function block | Viết một lần, dùng cho nhiều thiết bị thế nào? | Instance, biến vào/ra, quy tắc PLCopen N1, CP6, CP20, FB xi lanh, động cơ |
| 4. Analog và alarm | Đổi tín hiệu analog và báo lỗi thế nào cho đúng? | y = mx + b, dải số mô-đun, đứt dây, chốt alarm hai tầng, chuỗi xác nhận |
| 5. Quy trình và cấu trúc | Làm một máy từ đầu đến cuối theo khung nào? | Quy trình 5 bước, chương trình 6 phần, hành vi chuẩn |

Mấy mối nối quan trọng giữa các chương:
- **Bảng bước** (chương 2) lập ở bước 1 của quy trình (chương 5) và trở thành phần Units; timeout từng bước sinh alarm (chương 4).
- **FB thiết bị** (chương 3) có biến `Alarm` được gom ở phần Alarm (chương 4, 5); trình tự chỉ ra lệnh và chờ trạng thái của FB.
- **Function quy đổi** (chương 4) là ví dụ điển hình của function không trạng thái (chương 1, 3).
- **Không dùng địa chỉ vật lý** (PLCopen N1) chính là lý do có phần IO (chương 5).

## Bài tập tổng hợp
Máy dán nhãn hộp: băng tải đưa hộp tới, xi lanh chặn giữ hộp, xi lanh dán ép nhãn xuống rồi lên, xi lanh chặn nhả, đếm hộp. Có cảm biến áp suất khí 0–10 bar, 4–20 mA.
1. **Lưu trình (chương 2):** lập bảng bước có điều kiện chuyển và timeout.
2. **Ngôn ngữ (chương 1):** PLC là Omron NJ. Trình tự viết bằng gì? Phần đổi áp suất viết bằng gì?
3. **FB (chương 3):** cần những instance nào? Giao diện FB xi lanh gồm những biến gì?
4. **Analog, alarm (chương 4):** công thức đổi áp suất với mô-đun 0–6000; liệt kê alarm và cảnh báo.
5. **Cấu trúc (chương 5):** phân chia các phần trên vào 6 phần chương trình.

<details><summary>Gợi ý</summary>
1. 0 Chờ (sẵn sàng, Start, có hộp) → 10 Chặn ra (END) → 20 Dán xuống (END) → 30 Dán lên (ORG) → 40 Chặn về (ORG), đếm +1 → 0; mỗi bước timeout khoảng 2 s.<br>2. NJ không có SFC: trình tự bằng CASE trong ST hoặc LD; đổi áp suất bằng function viết ST.<br>3. Hai instance FB xi lanh (chặn, dán), một FB động cơ băng tải; giao diện: CmdGo, CmdBack, SensOrg, SensEnd, TimeOut, Reset → ValveGo, ValveBack, InOrg, InEnd, Alarm.<br>4. P = Raw · 10 / 6000. Alarm: timeout từng bước, xi lanh lỗi, động cơ quá tải, áp suất thấp, đứt dây cảm biến. Cảnh báo: sắp hết nhãn.<br>5. IO: ánh xạ cảm biến, van; State: sẵn sàng, tay/tự động, dừng khẩn; Units: trình tự + FB; Alarm: chốt, lỗi tổng, đèn tháp; Data: đếm hộp, chu kỳ; Comm: vùng dữ liệu HMI.
</details>

## Học tiếp
- **T2 Điều khiển chuyển động:** FB điều khiển trục servo, homing, định vị.
- **T3 Truyền thông công nghiệp và HMI:** phần Communication, màn hình alarm, lịch sử lỗi.
- **N1 PLC nâng cao:** lập trình hướng đối tượng, PackML, thư viện FB, chạy thử ảo.
