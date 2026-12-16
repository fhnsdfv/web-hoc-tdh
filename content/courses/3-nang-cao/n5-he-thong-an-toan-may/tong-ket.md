Khóa N5 khép lại lộ trình ở hai hướng: đưa máy vào hệ thống của nhà máy (ISA-95, MES, OPC UA, IIoT) một cách an ninh (IEC 62443), và bảo đảm máy an toàn cho người theo tiêu chuẩn (ISO 12100, ISO 13849, rơ-le và PLC an toàn, ISO 10218, ISO/TS 15066). Khóa trình bày nguyên tắc; dự án thật phải dùng bản tiêu chuẩn đầy đủ và người có thẩm quyền.

## Mạch kiến thức của khóa
| Chương | Trả lời câu hỏi | Công cụ chính |
|---|---|---|
| 1. Kết nối hệ thống | Máy đưa dữ liệu lên nhà máy thế nào? | ISA-95, MES, OEE, OPC UA, đặc tả đồng hành, IIoT, luồng dữ liệu |
| 2. An ninh mạng | Kết nối mà không mở cửa cho tấn công? | IEC 62443, vùng, kênh, SL 1–4 |
| 3. Đánh giá rủi ro | Cần giảm rủi ro tới đâu? | ISO 12100, ba bước giảm thiểu, đồ thị S – F – P, PLr |
| 4. ISO 13849, thiết bị | Mạch an toàn đạt mức nào? | PL, PFHd, Category, MTTFd, DC, CCF, rơ-le và PLC an toàn |
| 5. An toàn robot | Cell robot và cobot cần gì? | ISO 10218:2025, chức năng an toàn cell, 4 kiểu cộng tác |

Mấy mối nối quan trọng giữa các chương:
- **Trạng thái máy theo PackML** (khóa N1) là dữ liệu chính cho MES qua OPC UA (chương 1).
- **Kết nối** (chương 1) đòi hỏi **chia vùng an ninh** (chương 2).
- **PLr** (chương 3) là mục tiêu mà **PL đạt được** (chương 4) phải đạt; cell robot (chương 5) áp dụng cả hai.

## Bài tập tổng hợp
Cell robot gắp phôi vào máy ép, nối MES.
1. **Kết nối (chương 1):** lập bảng dữ liệu cell ↔ MES (5 dòng).
2. **An ninh (chương 2):** vẽ vùng, kênh cho cell, máy ép, MES.
3. **Rủi ro (chương 3):** liệt kê ba nguy hiểm, xác định PLr cho chức năng "mở cửa cell → robot và máy ép dừng".
4. **Thiết bị (chương 4):** đề xuất kiến trúc cảm biến – logic – chấp hành cho chức năng đó.
5. **Robot (chương 5):** khi nào có thể dùng cobot thay robot có rào?

<details><summary>Gợi ý</summary>
1. Trạng thái cell (PackML), sản lượng tốt/lỗi, alarm, số lô (MES → cell), mã sản phẩm/recipe (MES → cell).<br>2. Vùng cell (PLC, robot, HMI), vùng máy ép, vùng dây chuyền, vùng MES; kênh có kiểm soát giữa chúng, chỉ mở OPC UA cần thiết.<br>3. Robot va người khi vào cell; kẹp tay ở máy ép; vật rơi từ tay gắp. Mở cửa: S2, F theo tần suất vào cell, P2 (robot, máy ép nhanh) → PLr d hoặc e.<br>4. Công tắc cửa hai kênh → rơ-le an toàn hoặc PLC an toàn → dừng vùng bảo vệ của robot + hai contactor/van an toàn của máy ép có phản hồi; Category 3 hoặc 4, kiểm PL đạt được ≥ PLr.<br>5. Khi đánh giá rủi ro cho ứng dụng (lực, tốc độ, dụng cụ, phôi) cho phép một trong bốn kiểu cộng tác; với máy ép và phôi nặng, thường vẫn cần rào.
</details>

## Học tiếp
- Ôn lại **N1** (PackML, quản lý phiên bản), **T3** (truyền thông, HMI), **T4** (robot) để ghép thành một dự án máy hoàn chỉnh.
- Khi làm dự án thật: mua bản tiêu chuẩn áp dụng, dùng công cụ tính PL của hãng thiết bị an toàn, làm việc với người có thẩm quyền về an toàn máy.
