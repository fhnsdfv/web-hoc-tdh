Khóa C1 đi từ các đại lượng điện cơ bản đến cách đọc, hiểu và làm việc an toàn với tủ điện của một máy. Mỗi chương dùng kết quả của chương trước.

## Mạch kiến thức của khóa
| Chương | Trả lời câu hỏi | Công cụ chính |
|---|---|---|
| 1. Điện cơ bản | Dòng, áp, công suất trong mạch tính thế nào? Điện ba pha khác một pha ra sao? | Định luật Ohm, Kirchhoff, giá trị hiệu dụng, U_dây = √3·U_pha, P = √3·U·I·cos φ |
| 2. Khí cụ đóng cắt và bảo vệ | Thiết bị nào đóng cắt, thiết bị nào bảo vệ, chọn theo gì? | Đường cong B/C/D, loại sử dụng AC-3, rơ-le nhiệt, CB bảo vệ động cơ, rơ-le thời gian |
| 3. Đọc bản vẽ điện | Ký hiệu và mã trên bản vẽ nghĩa là gì, dò mạch thế nào? | IEC 60617, mã tham chiếu IEC 81346, đánh số đầu nối, sơ đồ thang, số dây |
| 4. Mạch điều khiển bằng rơ-le | Động cơ được khởi động, dừng, đảo chiều, giảm dòng khởi động ra sao? | Tự giữ, khóa chéo, sao – tam giác |
| 5. An toàn điện | Làm sao không bị điện giật và dừng máy an toàn? | Mốc 50 V, sơ đồ TT/TN/IT, RCD, ba loại dừng, nút dừng khẩn cấp, LOTO |

Mấy mối nối quan trọng giữa các chương:
- **Nam châm điện** (chương 1) là nguyên lý của contactor và rơ-le (chương 2). Quá áp khi ngắt cuộn dây giải thích vì sao cuộn hút cần bộ dập.
- **Tiếp điểm nối tiếp là VÀ, song song là HOẶC** (chương 1) là nền để đọc sơ đồ thang (chương 3) và hiểu mạch tự giữ, khóa chéo (chương 4).
- **Quan hệ √3 của điện ba pha** (chương 1) giải thích vì sao sao – tam giác giảm dòng còn một phần ba, và vì sao rơ-le nhiệt ở mạch này chỉnh ở 0,58 lần dòng định mức (chương 4).
- **Rơ-le nhiệt 95-96, 97-98** (chương 2) xuất hiện trong mạch tự giữ (chương 4) và trên bản vẽ (chương 3).
- **Dừng loại 0** chính là contactor nhả (chương 4). Nút dừng khẩn cấp dùng tiếp điểm thường đóng (chương 5) theo cùng lý do với nút Stop: hở mạch thì máy dừng.

## Bài tập tổng hợp
Một băng tải 7,5 kW, 400 V (nhãn ghi 15,5 A) chạy hai chiều, cần đèn báo và nối với PLC.
1. **Điện cơ bản (chương 1):** tính công suất biểu kiến của động cơ. Nếu bộ nguồn 24 VDC cấp cho 8 cuộn van 0,2 A và PLC 1,5 A, chọn nguồn bao nhiêu ampe?
2. **Khí cụ (chương 2):** chọn contactor theo loại sử dụng nào? Rơ-le nhiệt chỉnh bao nhiêu? Cầu dao cho biến áp điều khiển dùng đường cong nào?
3. **Bản vẽ (chương 3):** trên bản vẽ có `-K2 21-22` nối tiếp trước cuộn `-K1`. Đây là gì, để làm gì?
4. **Mạch (chương 4):** vẽ (hoặc mô tả) mạch điều khiển hai chiều có tự giữ, khóa chéo và rơ-le nhiệt. Nếu băng tải hay phải đảo chiều khi đang chạy, phải lưu ý gì khi chọn contactor?
5. **An toàn (chương 5):** nút dừng khẩn cấp mắc thế nào? Trước khi thay dây băng tải phải làm những bước gì?

<details><summary>Gợi ý</summary>
1. S = √3 × 400 × 15,5 ≈ 10,7 kVA. Dòng nguồn 24 V: 8 × 0,2 + 1,5 = 3,1 A, chọn bộ nguồn 5 A.<br>2. AC-3 ≥ 15,5 A (ví dụ Siemens 3RT2018: 16 A); rơ-le nhiệt chỉnh 15,5 A; biến áp điều khiển dùng đường cong K hoặc D.<br>3. Tiếp điểm phụ thường đóng thứ hai của contactor chiều ngược: khóa chéo, không cho <code>-K1</code> hút khi <code>-K2</code> đang hút.<br>4. Mỗi chiều: Start ∥ tự giữ, nối tiếp tiếp điểm thường đóng của contactor kia; chung: rơ-le nhiệt 95-96 và Stop. Đảo chiều khi đang chạy là AC-4: chọn contactor theo định mức AC-4; nên dùng bộ đảo chiều có khóa cơ khí và thời gian chuyển.<br>5. Dùng tiếp điểm thường đóng, mắc nối tiếp các nút, nối vào thiết bị an toàn; nhả nút không tự chạy lại. LOTO: cắt CB tổng, gắn khóa và thẻ, xả và khóa khí nén, đo kiểm không điện.
</details>

## Học tiếp
- **C2 Cảm biến và cơ cấu chấp hành:** cảm biến, van điện từ, xi lanh và biến tần là những thứ được nối vào mạch điều khiển của khóa này.
- **C3 PLC cơ bản:** mạch tự giữ, khóa chéo, rơ-le thời gian được viết lại bằng ladder trong PLC.
- **N5 Hệ thống và an toàn máy:** đánh giá rủi ro, rơ-le an toàn và PLC an toàn, mở rộng phần dừng khẩn cấp của chương 5.
