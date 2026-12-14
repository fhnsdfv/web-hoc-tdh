Khóa C3 chuyển mạch rơ-le của khóa C1 thành chương trình trong PLC. Chương 1 và 2 giải thích PLC chạy thế nào và nhớ dữ liệu ở đâu; chương 3 và 4 là các lệnh; chương 5 ghép tất cả lại thành chương trình của một máy.

## Mạch kiến thức của khóa
| Chương | Trả lời câu hỏi | Công cụ chính |
|---|---|---|
| 1. PLC là gì | PLC gồm gì, chạy chương trình thế nào? | Năm bộ phận, đầu ra rơ-le và transistor, chu kỳ quét, PROGRAM/MONITOR/RUN |
| 2. Bộ nhớ và địa chỉ | Dữ liệu nằm ở đâu, cái gì được giữ khi mất điện? | CIO, W, H, D, T, C (Omron CP1E); X, Y (Inovance H5U); vùng giữ và không giữ |
| 3. Lệnh bit cơ bản | Viết logic VÀ, HOẶC, ĐẢO, nhớ trạng thái, bắt sườn thế nào? | LD, AND, OR, OUT, SET, RSET, KEEP, DIFU, DIFD, `@`, `%` |
| 4. Timer và counter | Làm sao chờ một khoảng thời gian, đếm một số lần? | TIM, TIMH, TTIM, CNT, CNTR, cờ A200.11 |
| 5. Mạch ladder cơ bản | Chương trình một máy được dựng và đọc thế nào? | Tự giữ, khóa chéo, trễ có điện và mất điện, đếm sản phẩm, đọc và dò lỗi |

Mấy mối nối quan trọng giữa các chương:
- **Chu kỳ quét** (chương 1) giải thích vì sao tiếp điểm tự giữ trễ một chu kỳ, vì sao không ghi một bit hai lần, và vì sao thứ tự nhánh quan trọng (chương 3, 5).
- **Vùng giữ và không giữ** (chương 2) quyết định máy có tự chạy lại sau mất điện hay không, và counter có nhớ số đếm không (chương 4).
- **Trạng thái "thường"** của khóa C1, C2 trở lại ở đây: nút Stop thật thường đóng được viết bằng tiếp điểm thường mở (chương 3).
- **Khóa chéo phần cứng** của khóa C1 vẫn cần, dù đã khóa trong chương trình (chương 5).

## Bài tập tổng hợp
Viết chương trình cho máy khoan đơn giản (Omron CP1E): nhấn Start thì xi lanh kẹp ra, kẹp xong 0,5 s thì motor khoan chạy và xi lanh khoan đi xuống, chạm cảm biến dưới thì đi lên, lên tới trên thì nhả kẹp; đếm số chi tiết đã khoan.
1. **Phần cứng (chương 1):** van 24 VDC và contactor motor 230 VAC nên dùng loại đầu ra nào?
2. **Địa chỉ (chương 2):** lập bảng I/O; tổng chi tiết của ca để ở đâu để không mất khi đổi chế độ?
3. **Lệnh bit (chương 3):** nút Start dùng bắt sườn hay không? Vì sao?
4. **Timer, counter (chương 4):** viết lệnh trễ 0,5 s; counter đếm tới 9 999 có đủ cho một ca không? Nếu không thì làm gì?
5. **Chương trình (chương 5):** khi nhấn Stop giữa chừng, các bit trạng thái (đang kẹp, đang khoan) nên được xử lý ra sao?

<details><summary>Gợi ý</summary>
1. Van 24 VDC: đầu ra transistor đúng kiểu NPN/PNP; contactor 230 VAC: đầu ra rơ-le hoặc qua rơ-le trung gian.<br>2. Ví dụ 0.00 Start, 0.01 Stop (thường đóng), 0.02 cảm biến kẹp xong, 0.03 cảm biến dưới, 0.04 cảm biến trên; 100.00 van kẹp, 100.01 van khoan xuống, 100.02 contactor motor. Tổng ca để ở counter hoặc vùng D (được giữ khi đổi chế độ; cần pin khi mất điện).<br>3. Nên bắt sườn (DIFU hoặc <code>@</code>) để một lần nhấn chỉ khởi động một chu trình, giữ nút lâu không làm chạy lặp.<br>4. <code>TIM 0 #0005</code>. CNT tối đa 9 999; nếu ca nhiều hơn thì dùng CNTX (65 535) hoặc cộng dồn vào word vùng D.<br>5. RSET các bit trạng thái để máy về trạng thái an toàn (nhả khoan đi lên, tắt motor), rồi mới cho chạy lại; xác định thứ tự an toàn trước khi viết.
</details>

## Học tiếp
- **T1 Lập trình PLC trung cấp:** các ngôn ngữ IEC 61131-3, máy trạng thái, khối chức năng dùng lại.
- **T3 Truyền thông công nghiệp và HMI/SCADA:** nối PLC với màn hình và với các thiết bị khác.
- **N1 PLC nâng cao:** lập trình hướng đối tượng, PackML, chạy thử ảo.
