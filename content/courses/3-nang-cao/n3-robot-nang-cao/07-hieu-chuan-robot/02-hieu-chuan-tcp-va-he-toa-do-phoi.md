---
title: "Toán học của hiệu chuẩn TCP và hệ tọa độ phôi"
sources: [robodk-general, abb-rapid-reference, robodk-robot-calibration, controlcom-rev-counters, ur-script-manual]
terms: [tool-center-point, tcp-calibration, flange, least-squares, three-point-method, work-object-frame]
verified: false
---

## Mục tiêu bài học
- Hiểu nguyên lý tìm TCP bằng cách cho đầu dụng cụ chạm một điểm cố định theo nhiều hướng.
- Giải được bài toán TCP đơn giản, và hiểu vai trò của phương pháp bình phương tối thiểu.
- Dựng được hệ tọa độ phôi từ 3 điểm.

## Lý thuyết

### Nhắc lại: TCP
TCP là phép biến đổi từ mặt bích đến đầu dụng cụ (chương 1). Bài này tìm phần vị trí của phép biến đổi đó, ký hiệu `t`: vector từ gốc mặt bích đến đầu dụng cụ, ghi trong hệ tọa độ mặt bích.

### Chạm một điểm cố định theo nhiều hướng
Phương pháp này có sẵn trên teach pendant của hầu hết bộ điều khiển. Các bước:
1. Đặt một mũi nhọn cố định trong vùng làm việc.
2. Lái robot cho đầu dụng cụ chạm đúng mũi nhọn, mỗi lần với một hướng khác nhau.
3. Mỗi lần chạm, ghi lại giá trị các khớp. Từ đó, động học thuận cho tư thế mặt bích: ma trận quay `R_i` và vị trí `p_i`.

Vì lần nào đầu dụng cụ cũng nằm ở cùng một điểm `P_tip`:

```
R_i · t + p_i = P_tip          (i = 1 … N)
```

Bài toán có 6 ẩn (3 thành phần của `t`, 3 thành phần của `P_tip`), mỗi lần chạm cho 3 phương trình. Lấy hiệu hai phương trình bất kỳ thì khử được `P_tip`:

```
(R_i − R_j) · t = p_j − p_i
```

Từ đây rút ra mấy hệ quả thực tế:
- **Hướng phải khác nhau nhiều.** Nếu `R_i` gần bằng `R_j` thì `R_i − R_j` gần bằng 0, và `t` không xác định được chính xác. ABB khuyên đổi hướng giữa các vị trí càng nhiều càng tốt, và cho robot ở các cấu hình khác nhau.
- **Đo nhiều hơn số ẩn.** Mỗi lần chạm đều có sai số, vì người vận hành căn bằng mắt. Vì vậy nên lấy nhiều lần chạm hơn mức tối thiểu, rồi giải bằng **bình phương tối thiểu**, tức tìm `t` và `P_tip` sao cho tổng bình phương sai lệch của mọi phương trình là nhỏ nhất.
  - ABB dùng 4 vị trí.
  - RoboDK khuyên dùng từ 8 điểm trở lên nếu cần chính xác, và 3 điểm nếu không cần chính xác lắm.
- **Sai lệch còn lại cho biết chất lượng.** Sau khi giải, sai lệch của từng lần chạm cho thấy kết quả tốt đến đâu.
  - Lệnh `MToolTCPCalib` của ABB trả về sai số lớn nhất và sai số trung bình (mm).
  - RoboDK hiện sai số trung bình, độ lệch chuẩn và sai số lớn nhất, và cho phép bỏ lần chạm có sai số lớn bất thường.
- **Chỉ tìm được vị trí.** Phương pháp này cho vị trí TCP, không cho hướng dụng cụ. Hướng phải hiệu chuẩn riêng; ví dụ ABB có lệnh `MToolRotCalib`.
- **Dùng mặt phẳng thay cho mũi nhọn.** Với đầu dò hình cầu hoặc trục chính, RoboDK khuyên cho dụng cụ chạm một mặt phẳng theo nhiều hướng. Cách này ít bị ảnh hưởng bởi lỗi thao tác của người vận hành.

**Kiểm tra TCP sau khi hiệu chuẩn:** đặt đầu dụng cụ vào mũi nhọn, rồi lái robot xoay dụng cụ quanh TCP (chế độ reorient). Nếu TCP đúng, đầu dụng cụ đứng yên tại mũi nhọn. Nếu đầu dụng cụ trượt đi, TCP vẫn còn sai.

![Tìm TCP bằng mũi nhọn cố định và dựng hệ tọa độ phôi từ 3 điểm](../images/n3-hieu-chuan-tcp.svg)

### Dựng hệ tọa độ phôi từ 3 điểm
Dùng TCP đã hiệu chuẩn để chạm 3 điểm trên phôi hoặc đồ gá.

Phải hiệu chuẩn TCP trước. Hệ tọa độ phôi được tính qua động học của robot, nên sai số của TCP truyền thẳng sang hệ tọa độ phôi.

Cách phổ biến, cũng là cách hàm `DefFrame` của ABB dùng, gán vai trò cho 3 điểm như sau:
- **P1** là gốc tọa độ.
- **P2** xác định hướng trục x.
- **P3** nằm trong mặt phẳng xy, về phía y dương.

Tính toán:

```
x̂ = (P2 − P1) / |P2 − P1|
ẑ = x̂ × (P3 − P1), rồi chia cho độ dài để thành vector đơn vị
ŷ = ẑ × x̂

T_BW = | x̂  ŷ  ẑ  P1 |
       | 0  0  0  1  |
```

Bước cuối `ŷ = ẑ × x̂` bảo đảm ba trục vuông góc với nhau. Nhờ vậy P3 không cần nằm đúng trên trục y, chỉ cần nằm về phía y dương trong mặt phẳng.

RoboDK có thêm một biến thể, trong đó điểm thứ 3 nằm trên trục y dương. Các bộ điều khiển thường cho dựng hệ tọa độ từ teach pendant theo một trong các cách 3 điểm này.

## Ví dụ trên máy thực tế

### TCP trong mặt phẳng, chỉ với 2 lần chạm
Để tính tay được, xét bài toán phẳng không có sai số đo. Dụng cụ có TCP thật là `t = (150, 20)` mm trong hệ mặt bích (chưa biết, cần tìm). Mũi nhọn đặt cố định.
- **Lần 1:** mặt bích quay 0°, động học thuận cho `p₁ = (450, 380)`.
- **Lần 2:** mặt bích quay 90°, động học thuận cho `p₂ = (620, 250)`.

```
R(0°) = | 1  0 |      R(90°) = | 0  −1 |
        | 0  1 |               | 1   0 |

R₁ − R₂ = |  1  1 |      p₂ − p₁ = (170, −130)
          | −1  1 |

 t_x + t_y = 170
−t_x + t_y = −130   →   t_y = 20,  t_x = 150
```

Kiểm tra: `R₁·t + p₁ = (600, 400)` và `R₂·t + p₂ = (−20 + 620, 150 + 250) = (600, 400)`. Hai lần chạm cùng rơi vào mũi nhọn tại (600, 400).

Trong 3D, với nhiều lần chạm có sai số, phần mềm giải hệ phương trình tương tự bằng bình phương tối thiểu.

### Hệ tọa độ phôi từ 3 điểm
Chạm ba điểm trên đồ gá, đọc được tọa độ theo hệ đế (mm):
- P1 = (800, 0, 100)
- P2 = (1000, 200, 100)
- P3 = (700, 100, 100)

```
x̂ = (200, 200, 0) / 282,84 = (0,7071; 0,7071; 0)
x̂ × (P3 − P1) = x̂ × (−100, 100, 0) = (0; 0; 141,42)  →  ẑ = (0, 0, 1)
ŷ = ẑ × x̂ = (−0,7071; 0,7071; 0)
```

Kết quả: hệ tọa độ phôi có gốc tại P1 và quay 45° quanh trục z so với hệ đế.

Một điểm có tọa độ (100, 50, 0) theo hệ phôi sẽ nằm ở vị trí sau theo hệ đế:

```
P1 + 100·x̂ + 50·ŷ = (835,36; 106,07; 100) mm
```

Khi đồ gá bị dời, chỉ cần chạm lại 3 điểm này là mọi điểm trong chương trình dời theo (chương 6).

## Lưu ý theo hãng
- **ABB:**
  - `MToolTCPCalib p1, p2, p3, p4, tool1, max_err, mean_err;` tính lại TCP (`tframe.trans`) của `tool1` từ 4 `jointtarget` chạm cùng một mũi nhọn cố định, đồng thời trả về sai số lớn nhất và sai số trung bình (mm).
  - Trước khi chạy lệnh này, cần thỏa các điều kiện: dụng cụ đã lắp lên robot; khi lái robot thì kích hoạt `tool0` và `wobj0`; nếu robot dùng tùy chọn absolute accuracy thì phải khai báo tải và trọng tâm dụng cụ trước.
  - Với dụng cụ đặt cố định (robot cầm phôi đưa đến dụng cụ), dùng `SToolTCPCalib`.
  - `DefFrame(p1, p2, p3)` trả về một `pose`, tính theo hệ tọa độ phôi đang kích hoạt: p1 là gốc, p2 xác định hướng trục x, p3 xác định mặt phẳng xy.
- **Universal Robots:** TCP được đặt trong chương trình bằng `set_tcp(pose)`, với pose là phép biến đổi từ mặt bích đến TCP. Ví dụ `set_tcp(p[0, 0, 0.15, 0, 0, 0])` khai báo đầu dụng cụ nằm cách mặt bích 150 mm dọc theo trục z của mặt bích.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
