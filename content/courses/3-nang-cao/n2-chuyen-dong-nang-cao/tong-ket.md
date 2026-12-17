Khóa N2 đi tiếp từ điều khiển một trục (khóa T2) sang phối hợp nhiều trục: nối lệnh liền mạch bằng Buffer Mode, giảm giật bằng jerk, chạy đường thẳng và cung bằng nhóm trục, thay hộp số và cam cơ khí bằng gear, cam điện tử, giữ đúng pha khi đồng bộ, và cuối cùng chỉnh gain servo để máy chạy nhanh mà không rung.

## Mạch kiến thức của khóa
| Chương | Trả lời câu hỏi | Công cụ chính |
|---|---|---|
| 1. Nối lệnh chuyển động | Đổi, nối chuyển động khi trục đang chạy thế nào? | Buffer Mode, chạy lại lệnh, jerk, override |
| 2. Nhóm trục và nội suy | Cho đầu công cụ đi đúng đường thẳng, cung? | Nhóm trục, MC_MoveLinear, MC_MoveCircular2D, Transition Mode |
| 3. Gear điện tử | Cho trục tớ chạy theo tỉ số trục chủ? | MC_GearIn, MC_GearInPos, trục ảo |
| 4. Cam và đồng bộ | Quan hệ vị trí phi tuyến, giữ đúng pha? | Bảng cam, quy luật chuyển động, MC_CamIn, MC_Phasing |
| 5. Chỉnh gain servo | Chạy nhanh, bám sát mà không rung? | KPP, KVP, feed-forward, notch filter, auto tuning |

Mấy mối nối quan trọng giữa các chương:
- **Buffer Mode** (chương 1) dùng lại cho nhóm trục (chương 2) và để đổi bảng cam không dừng (chương 4).
- **Jerk** (chương 1) và **quy luật chuyển động RR** (chương 4) cùng một ý: tránh nhảy bậc gia tốc để giảm rung.
- **Cam, gear tạo gia tốc đỉnh** theo tốc độ máy (chương 4); servo có theo được không là do gain, quán tính, độ cứng (chương 5).

## Bài tập tổng hợp
Máy đóng gói dạng dòng: băng cấp sản phẩm, cơ cấu đẩy vào khay, dao quay cắt màng bọc theo vạch in, và một bàn XY dán nhãn bo góc trên hộp.
1. **Trục chủ (chương 3):** chọn gì làm nhịp chung cho cả máy?
2. **Cơ cấu đẩy (chương 4):** lập biểu đồ dịch chuyển, chọn quy luật chuyển động cho đoạn đẩy ra.
3. **Dao cắt (chương 4):** giữ đúng vị trí cắt so với vạch in thế nào?
4. **Bàn XY (chương 1, 2):** đường dán nhãn gồm đoạn thẳng và cung; nối lệnh ra sao để tốc độ đều?
5. **Tăng năng suất 30 % (chương 4, 5):** kiểm gì trước khi tăng?

<details><summary>Gợi ý</summary>
1. Một trục servo ảo làm trục chủ chung; tăng giảm năng suất chỉ đổi tốc độ trục ảo.<br>2. Đi lên, đứng yên, đi về; đoạn nối hai lần đứng yên dùng hàm RR (ví dụ đa thức bậc 5), kiểm tốc độ và gia tốc đỉnh.<br>3. Cảm biến vạch in chụp vị trí (latch, registration), tính sai lệch pha, sửa bằng MC_Phasing.<br>4. Nhóm trục, MC_MoveLinearAbsolute và MC_MoveCircular2D nối bằng Blending; góc gấp thì xem Transition Mode.<br>5. Gia tốc đỉnh tăng 1,3² ≈ 1,7 lần: kiểm giới hạn servo, mô-men; nếu rung thì xem gain, notch filter, độ cứng cơ khí.
</details>

## Học tiếp
- **N3 Robot nâng cao:** quy hoạch quỹ đạo và động học cho tay máy nhiều trục.
- **N1 PLC nâng cao:** đóng gói các trình tự chuyển động thành FB, thư viện dùng chung.
