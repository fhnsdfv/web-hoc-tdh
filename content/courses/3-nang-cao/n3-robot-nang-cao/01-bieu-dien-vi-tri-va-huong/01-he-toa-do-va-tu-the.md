---
title: "Hệ tọa độ và tư thế (vị trí và hướng)"
sources: [lynch-park-modern-robotics, robodk-general, abb-rapid-reference, ur-script-manual]
terms: [coordinate-frame, pose, base-frame, flange, tool-frame, tool-center-point, work-object-frame]
verified: false
---

## Mục tiêu bài học
- Hiểu cách gắn hệ tọa độ lên vật và ý nghĩa của vector vị trí.
- Phân biệt vị trí, hướng và tư thế; biết vì sao tư thế cần 6 thông số.
- Nắm chuỗi hệ tọa độ trong một cell robot: đế, mặt bích, dụng cụ, phôi.

## Lý thuyết

### Hệ tọa độ gắn với vật
Muốn mô tả một vật trong không gian, ta gắn lên vật một **hệ tọa độ** gồm một gốc và 3 trục x, y, z vuông góc với nhau. Mọi hệ tọa độ trong robot đều là **hệ tay phải**: ngón cái chỉ x, ngón trỏ chỉ y thì ngón giữa chỉ z.

Sách Lynch & Park dùng hai loại hệ:
- **Hệ cố định {s}:** đứng yên, thường đặt ở đế robot hoặc trên sàn.
- **Hệ gắn vật {b}:** gắn chặt lên vật và chuyển động cùng vật.

Vị trí gốc của {b} nhìn từ {s} là vector **p = (px, py, pz)**.

### Vị trí, hướng và tư thế
- **Vị trí:** gốc của {b} nằm ở đâu. Cần 3 số.
- **Hướng:** các trục của {b} xoay thế nào so với {s}. Cũng chỉ có 3 số độc lập, dù có cách ghi dùng 4 hoặc 9 số (xem bài sau).
- **Tư thế (pose):** gồm cả vị trí và hướng, tổng cộng **6 thông số**.

Con số 6 này chính là số bậc tự do của một vật rắn trong không gian: 3 tịnh tiến và 3 quay. Vì vậy robot muốn đặt dụng cụ ở tư thế bất kỳ thì cần ít nhất 6 khớp, đó là lý do robot công nghiệp phổ biến có 6 trục (bài 2.1). Nhiều việc gắp–đặt chỉ cần x, y, z và một góc xoay quanh trục đứng, nên robot SCARA 4 trục là đủ.

**Một tư thế luôn phải đi kèm câu hỏi "so với hệ nào?".** Cùng một điểm sẽ có tọa độ khác nhau khi nhìn từ đế robot và khi nhìn từ đồ gá.

### Chuỗi hệ tọa độ trong cell robot
![Các hệ tọa độ đế, mặt bích, dụng cụ và phôi trong một cell robot](../images/n3-he-toa-do-trong-cell.svg)

| Hệ tọa độ | Gắn ở đâu | Ai xác định |
|---|---|---|
| Đế {B} | Chân robot | Nhà sản xuất robot |
| Mặt bích {F} | Mặt bích cổ tay | Bộ điều khiển tính từ góc khớp bằng động học thuận (chương 2) |
| Dụng cụ {T} | Đầu dụng cụ (TCP) | Người dùng khai báo, tính từ mặt bích |
| Phôi {W} | Đồ gá, bàn, băng tải, khay | Người dùng dạy bằng 3 điểm (bài 7.2) |

Hai điều quan trọng:
- **TCP là một phép biến đổi tính từ mặt bích.** Khai báo đúng TCP thì robot di chuyển và xoay quanh đúng đầu dụng cụ.
- **Nên dạy điểm theo hệ phôi.** Khi đồ gá bị dời, chỉ cần dạy lại hệ phôi, các điểm đã dạy theo hệ đó vẫn dùng được.

## Ví dụ trên máy thực tế
Robot gắp chi tiết từ một khay đặt trên bàn:
- Đặt hệ phôi {W} ở góc khay. 12 vị trí gắp được dạy theo {W}.
- Thay đồ gá làm khay lệch 5 mm: chỉ dạy lại 3 điểm để xác định lại {W}, 12 điểm gắp giữ nguyên.
- Thay mỏ kẹp dài hơn 20 mm: chỉ sửa dữ liệu dụng cụ {T}, robot tự tính lại để đầu kẹp vẫn tới đúng điểm.
- Trên teach pendant, cùng một tư thế robot nhưng chọn hệ đế hay hệ phôi thì 6 con số hiển thị sẽ khác nhau.

## Lưu ý theo hãng
- **ABB:**
  - Mỗi điểm `robtarget` gồm vị trí `trans` (mm), hướng `rot` dạng quaternion và dữ liệu cấu hình.
  - TCP khai báo trong `tooldata` (trường `tframe`, tính theo hệ mặt bích `tool0`).
  - Hệ phôi khai báo trong `wobjdata`, gồm 2 lớp: `uframe` (bàn, đồ gá) và `oframe` (phôi đặt trên đồ gá).
- **Universal Robots:** tư thế ghi là `p[x, y, z, ax, ay, az]`. Vị trí tính bằng mét, 3 số sau là hướng dạng trục–góc (radian). TCP khai báo bằng `set_tcp(pose)`.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
