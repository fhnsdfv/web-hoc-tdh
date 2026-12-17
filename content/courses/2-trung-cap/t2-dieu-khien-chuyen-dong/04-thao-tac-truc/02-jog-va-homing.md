---
title: "JOG và về gốc (homing)"
sources: [ad-motion-handbook, omron-w507-nj-nx-motion, inovance-h5u-app-guidance]
terms: [jog, homing, home-proximity-sensor, z-phase, limit-switch, incremental-encoder, absolute-encoder, home-position]
verified: false
---

## Mục tiêu bài học
- Biết cách chạy nhắp (JOG) và khi nào dùng.
- Hiểu vì sao phải về gốc và các kiểu về gốc thường gặp.
- Đọc được các thông số homing chính.

## Lý thuyết

### JOG
JOG là chạy trục liên tục **khi còn giữ nút**: nhấn thì chạy, nhả thì dừng. Dùng để chỉnh máy, dạy điểm, kéo trục ra khỏi vị trí kẹt.
- Omron: MC_MoveJog có hai đầu vào `PositiveEnable` (chạy chiều dương) và `NegativeEnable` (chiều âm), kèm Velocity, Acceleration, Deceleration.
- JOG thường chạy tốc độ thấp và chỉ cho phép ở chế độ tay (khóa T1, chế độ vận hành).

### Vì sao phải về gốc
Motion Handbook: phần lớn hệ servo, step chỉ định vị chính xác được **sau khi bộ điều khiển biết vị trí gốc** qua thủ tục về gốc.
- Encoder tương đối: thường về gốc **một lần khi bật nguồn** hoặc khi bắt đầu chạy máy.
- Encoder tuyệt đối: có thể không cần, hoặc chỉ cần khi thay encoder hoặc pin.
- Hệ step vòng hở: ngoài về gốc, nên kiểm vị trí định kỳ.

Gốc thường đặt ở (hoặc rất gần) **một đầu hành trình**.

### Các kiểu về gốc thường gặp (Motion Handbook)
1. **Đơn giản:** chạy với tốc độ đặt tới khi gặp cảm biến gốc, dừng, lấy chỗ đó làm gốc.
2. **Hai tốc độ:** chạy nhanh tới cảm biến gần gốc (thường bị vượt quá do tốc độ cao), rồi **đảo chiều chạy chậm** quay lại tìm cảm biến để lấy gốc chính xác.
3. **Cảm biến rồi xung Z:** chạy tới cảm biến gần gốc, rồi chạy tiếp tới **xung Z** của encoder. Xung Z rất chính xác, lặp lại; cách này nhanh, chính xác, và ít phụ thuộc vị trí lắp cảm biến (thay cảm biến không làm lệch gốc nhiều).

![Về gốc hai tốc độ: nhanh tới cảm biến gần gốc, chậm tìm xung Z](../images/t2-homing.svg)

Cảm biến giới hạn ở một đầu hành trình cũng có thể dùng làm cảm biến gốc.

### Thông số homing trên Omron NJ/NX (W507)
| Thông số | Ý nghĩa |
|---|---|
| Homing Method | Kiểu về gốc, ví dụ: 0 = Proximity reverse turn/home proximity input OFF (có đảo chiều theo cảm biến gần gốc); 11 = Limit inputs only (chỉ dùng cảm biến giới hạn); 14 = Zero position preset (đặt vị trí hiện tại làm gốc) |
| Home Input Signal | Tín hiệu gốc: 0 = pha Z, 1 = đầu vào gốc ngoài |
| Homing Start Direction | Chiều bắt đầu chạy |
| Homing Velocity / Approach Velocity | Tốc độ nhanh / tốc độ chậm sau khi cảm biến gần gốc ON |
| Home Offset | Độ lệch cộng thêm sau khi tìm được gốc |

Lệnh: **MC_Home** (dùng thông số trục) hoặc MC_HomeWithParameter.

W507 lưu ý gốc đã xác định bị **mất** khi:
- chạy MC_SetPosition;
- tràn số đếm ở chế độ tuyến tính;
- bắt đầu một lần về gốc mới;
- EtherCAT không ở trạng thái Operational.

## Ví dụ trên máy thực tế
**Trục Z máy gắp đặt, servo encoder tương đối, gốc ở đầu trên:**
- Homing Method kiểu có đảo chiều theo cảm biến gần gốc, tín hiệu gốc là pha Z.
- Chiều bắt đầu: đi lên (về phía cảm biến gốc), để trục không đi xuống va vào phôi.
- Trong trình tự khởi tạo (khóa T1): về gốc trục Z **trước**, rồi mới tới X, Y, để đầu gắp được nâng lên trước khi di chuyển ngang.

## Lưu ý theo hãng
- Số hiệu, tên kiểu homing khác nhau theo hãng và theo driver; tra manual (W507 mục 5-2-9, chương 8 cho Omron).
- Servo tuyệt đối Omron 1S: gốc xác định lại khi MC_Power bật, sau lần về gốc đầu tiên (W507 mục 8-4).
- **Inovance H5U:** MC_Home chỉ chạy khi trục Standstill, biến `Position` là offset gốc; kiểu về gốc đặt trong cấu hình trục (trục ảo dùng kiểu CiA 402 số 35). MC_Jog có `JogForward`, `JogBackward`; bật cả hai cùng lúc thì FB báo lỗi nhưng trục không vào ErrorStop (H5U Application Guidance).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
