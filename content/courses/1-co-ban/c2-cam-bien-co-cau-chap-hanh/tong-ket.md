Khóa C2 đi qua hai đầu của một máy tự động: phía **cảm nhận** (cảm biến ON/OFF, encoder, cảm biến analog) và phía **chuyển động** (khí nén, động cơ, biến tần). Kết nối hai đầu đó với PLC là việc của các khóa sau.

## Mạch kiến thức của khóa
| Chương | Trả lời câu hỏi | Công cụ chính |
|---|---|---|
| 1. Cảm biến ON/OFF | Có vật hay không, đấu vào PLC thế nào? | Trạng thái "thường", tiệm cận điện cảm và điện dung, cảm biến quang, NPN/PNP, sourcing/sinking |
| 2. Encoder | Trục quay bao nhiêu, theo chiều nào, đang ở đâu? | A/B/Z, đếm nhân 4, HTL/TTL, encoder tuyệt đối, mã Gray |
| 3. Cảm biến analog | Đại lượng đo bằng bao nhiêu? | 4–20 mA, điểm 0 sống, quy đổi thang đo, transmitter 2 dây và 4 dây |
| 4. Khí nén và chân không | Xi lanh, giác hút được điều khiển và tính toán thế nào? | F = p·A, van 3/2, 5/2, 5/3, van một và hai cuộn, hệ số an toàn giác hút |
| 5. Động cơ và biến tần | Động cơ quay thế nào, đổi tốc độ ra sao? | n_đb = 120f/p, độ trượt, PWM, V/f, tham số F0, F1 của biến tần |

Mấy mối nối quan trọng giữa các chương:
- **Trạng thái "thường"** (chương 1) dùng cho cả van khí: ô cạnh lò xo trên ký hiệu van là trạng thái thường (chương 4).
- **NPN/PNP và chân chung đầu vào** (chương 1) áp dụng nguyên vẹn cho encoder kiểu open collector (chương 2). Encoder cần đầu vào tốc độ cao như X0–X3 của H5U.
- **Tín hiệu 4–20 mA** (chương 3) cũng là cách đặt tốc độ cho biến tần qua đầu vào AI (chương 5, F0-03 = 2).
- **Chọn van theo tình huống mất điện** (chương 4) và **chọn loại dừng** (khóa C1) là cùng một câu hỏi an toàn: khi mất năng lượng, cơ cấu nên ở đâu?

## Bài tập tổng hợp
Một trạm gắp đặt: băng tải chạy bằng biến tần, cảm biến báo có hộp, xi lanh đẩy, tay gắp chân không, PLC Inovance H5U.
1. **Cảm biến (chương 1):** hộp carton nhiều màu trên băng tải, chọn cảm biến gì? Cảm biến là PNP thì nối chân chung SS1 của H5U vào đâu?
2. **Encoder (chương 2):** cần đo quãng đường băng tải để dừng hộp đúng chỗ. Encoder 500 xung/vòng gắn con lăn chu vi 250 mm. Độ phân giải khi đếm nhân 4?
3. **Analog (chương 3):** cảm biến áp suất khí 0–10 bar, 4–20 mA. PLC đọc 13,6 mA. Áp suất bao nhiêu? Nếu đọc 0 mA thì sao?
4. **Khí nén (chương 4):** xi lanh đẩy D = 40 mm ở 6 bar, lực đẩy lý thuyết? Mất điện thì xi lanh phải về đầu, chọn van gì? Tay gắp nâng hộp 3 kg thẳng đứng, a = 4 m/s², S = 2, lực giữ cần bao nhiêu?
5. **Biến tần (chương 5):** động cơ băng tải 4 cực, nhãn 1450 vòng/phút; độ trượt? Cài MD200 để chạy bằng đầu vào số và đặt tốc độ bằng AI1.

<details><summary>Gợi ý</summary>
1. Cảm biến quang thu phát riêng (không phụ thuộc màu). PNP → SS1 nối 0 V.<br>2. 2000 bước/vòng → 250/2000 = 0,125 mm mỗi bước.<br>3. (13,6 − 4)/16 = 60 % → 6 bar. 0 mA là lỗi (đứt dây, mất nguồn), không phải 0 bar.<br>4. 0,6 × 0,7854 × 40² ≈ 754 N; van 5/2 một cuộn lò xo hồi (nếu xi lanh tác động kép); F_TH = 3 × (9,81 + 4) × 2 ≈ 83 N.<br>5. s = (1500 − 1450)/1500 ≈ 3,3 %; F0-02 = 1, F0-03 = 2, nhập F1-01…F1-05 theo nhãn, đặt F0-17, F0-18 phù hợp.
</details>

## Học tiếp
- **C3 PLC cơ bản:** viết chương trình đọc các cảm biến và điều khiển van, contactor của khóa này.
- **T2 Điều khiển chuyển động:** từ encoder và biến tần sang servo, định vị chính xác.
- **T6 Điều khiển quá trình và PID:** dùng cảm biến analog trong vòng điều khiển kín.
