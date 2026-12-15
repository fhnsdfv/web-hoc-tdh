Khóa T6 dạy điều khiển các đại lượng liên tục: hiểu vòng điều khiển và đặc tính quá trình, đo nhiệt độ, áp suất, mức, lưu lượng, nắm tác dụng của P, I, D, dùng lệnh PID trong PLC và chỉnh định bằng cả công thức lẫn kinh nghiệm.

## Mạch kiến thức của khóa
| Chương | Trả lời câu hỏi | Công cụ chính |
|---|---|---|
| 1. Vòng điều khiển | Vòng gồm gì, quá trình phản ứng thế nào? | PV, SP, MV, nhiễu tải; đóng/ngắt; tự cân bằng, tích phân, tự tăng; thử vòng hở |
| 2. Đo lường | Đo đại lượng quá trình bằng gì? | Pt100, cặp nhiệt điện, strain gauge, P = ρgh, Q ∝ √ΔP |
| 3. Thuật toán PID | P, I, D làm gì? | Kp/PB, offset, lặp/phút, windup, D theo PV, dạng phương trình, PIDAT |
| 4. Chỉnh PID | Đặt số thế nào cho tốt? | Đọc đáp ứng, Ziegler–Nichols, quy trình kinh nghiệm, tự chỉnh định |

Mấy mối nối quan trọng giữa các chương:
- **Loại quá trình** (chương 1) quyết định tác động chủ đạo khi chỉnh (chương 4).
- **Nhiễu tín hiệu đo** (chương 2) quyết định có dùng D hay không (chương 3).
- **Tín hiệu 4–20 mA, đổi thang đo** (khóa T1) là cầu nối giữa cảm biến (chương 2) và lệnh PID (chương 3).

## Bài tập tổng hợp
Bể nước nóng 2 m³ cho máy rửa: giữ 65 °C bằng van hơi 4–20 mA; giữ mức 1,2 m bằng van cấp nước.
1. **Vòng (chương 1):** mỗi vòng có PV, SP, MV, nhiễu tải gì? Vòng nào là quá trình tích phân?
2. **Đo (chương 2):** chọn cảm biến nhiệt độ và mức; tính áp suất đáy ở mức 1,2 m.
3. **PID (chương 3):** chiều tác động của từng vòng; vòng nào cần chống windup khi khởi động sáng?
4. **Chỉnh (chương 4):** trình bày trình tự chỉnh cho vòng nhiệt độ.

<details><summary>Gợi ý</summary>
1. Nhiệt độ: PV nhiệt độ, SP 65 °C, MV độ mở van hơi, nhiễu tải: nước cấp lạnh, lượng tiêu thụ. Mức: PV mức, SP 1,2 m, MV van cấp, nhiễu tải: lượng nước lấy ra. Vòng mức là quá trình tích phân.<br>2. Pt100 3 dây; cảm biến áp suất đáy bể: P ≈ 1000 × 9,81 × 1,2 ≈ 11,8 kPa (nước nóng ρ nhỏ hơn 1000 một chút).<br>3. Nhiệt độ: tác động nghịch (nhiệt cao thì đóng bớt van). Mức: tác động nghịch (mức cao thì đóng bớt van cấp). Vòng nhiệt độ khi khởi động sáng: van mở 100 % lâu → cần chống windup.<br>4. Thử vòng hở → bỏ D nếu tín hiệu nhiễu → PI, bắt đầu nhỏ → tự chỉnh định (nếu có) → thử đổi SP, gây nhiễu tải → tinh chỉnh tới khi vọt lố chấp nhận được.
</details>

## Học tiếp
- **T1 Lập trình PLC trung cấp:** analog, alarm cho các vòng điều khiển.
- **T3 Truyền thông và HMI:** xu hướng, alarm, chế độ tay/tự động trên HMI.
- **N2 Chuyển động nâng cao:** chỉnh gain servo dùng cùng tư duy vòng kín.
