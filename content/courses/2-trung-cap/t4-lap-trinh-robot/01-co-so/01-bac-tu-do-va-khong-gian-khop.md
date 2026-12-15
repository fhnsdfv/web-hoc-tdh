---
title: "Bậc tự do, không gian khớp và không gian Descartes"
sources: [lynch-park-modern-robotics, craig-intro-robotics, ur-script-manual, ur-what-is-singularity, robodk-robomath]
terms: [degree-of-freedom, joint, joint-space, cartesian-space, robot-configuration, singularity]
verified: false
---

## Mục tiêu bài học
- Nhắc lại bậc tự do và vì sao robot 6 trục phổ biến.
- Phân biệt mô tả vị trí robot bằng góc khớp và bằng tọa độ Descartes.
- Biết khái niệm cấu hình và điểm kỳ dị ở mức người lập trình cần.

## Lý thuyết

### Bậc tự do
Vật rắn trong không gian có **6 bậc tự do**: 3 tịnh tiến (X, Y, Z) và 3 quay. Muốn đặt dụng cụ ở vị trí và hướng bất kỳ trong vùng làm việc, robot cần ít nhất 6 khớp độc lập (khóa C4, sách Lynch & Park). SCARA 4 trục chỉ điều khiển X, Y, Z và một góc quay quanh trục đứng.

### Hai cách mô tả một vị trí
| | Không gian khớp | Không gian Descartes |
|---|---|---|
| Mô tả bằng | Góc (hoặc hành trình) từng khớp | Vị trí X, Y, Z và hướng của TCP trong một hệ tọa độ |
| Ví dụ UR | `q = [0, 1.57, -1.57, 3.14, -1.57, 1.57]` (rad) | `p[x, y, z, rx, ry, rz]` (m, rad) |
| Đổi sang cách kia | Động học thuận (luôn có một kết quả) | Động học nghịch (có thể nhiều nghiệm hoặc không có) |

Tài liệu UR ghi: lệnh `movej` nhận góc khớp; nếu đưa vào một tư thế Descartes thì bộ điều khiển dùng **động học nghịch** để tính góc khớp. Ngược lại `movec` nhận góc khớp thì dùng **động học thuận** để tính tư thế (toán học chi tiết học ở N3).

![Cùng một vị trí TCP mô tả bằng góc khớp và bằng tọa độ Descartes](../images/t4-khop-descartes.svg)

### Cấu hình
Với robot 6 trục, cùng một vị trí và hướng TCP thường có **nhiều bộ góc khớp** (ví dụ khuỷu tay hướng lên hay xuống, cổ tay lật). Mỗi bộ gọi là một **cấu hình**. Điểm dạy trên robot lưu cả thông tin cấu hình để robot về đúng tư thế đã dạy.

### Điểm kỳ dị
Ở một số tư thế (ví dụ hai trục cổ tay thẳng hàng), robot mất một bậc tự do: một số chuyển động thẳng của TCP đòi hỏi khớp quay rất nhanh. Khi chạy chuyển động thẳng qua gần điểm kỳ dị, robot có thể báo lỗi hoặc chạy giật. Cách tránh: dạy điểm lệch khỏi tư thế đó, hoặc dùng chuyển động khớp cho đoạn đó (chương 3; chi tiết ở N3).

## Ví dụ trên máy thực tế
**Robot 6 trục gắp hộp từ băng tải đặt vào thùng:**
- Điểm chờ, điểm gắp, điểm đặt lưu dưới dạng tư thế Descartes trong hệ tọa độ của băng tải, thùng (chương 2).
- Robot về điểm chờ đầu ca bằng chuyển động khớp (`movej`), vì đường đi không quan trọng và an toàn với cấu hình đã biết.

## Lưu ý theo hãng
- Cách biểu diễn hướng của tư thế khác nhau theo hãng (ví dụ ABB RAPID dùng quaternion); thư viện RoboDK có hàm đổi tư thế sang định dạng từng hãng (ABB, FANUC, KUKA, UR…) (khóa N3).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
