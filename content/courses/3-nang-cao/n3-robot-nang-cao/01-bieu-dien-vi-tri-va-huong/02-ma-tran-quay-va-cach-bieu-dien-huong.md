---
title: "Ma trận quay và các cách biểu diễn hướng"
sources: [lynch-park-modern-robotics, uhh-intro-robotics, abb-rapid-reference, ur-script-manual, robodk-robomath]
terms: [rotation-matrix, euler-angles, roll-pitch-yaw, axis-angle, quaternion, gimbal-lock]
verified: false
---

## Mục tiêu bài học
- Hiểu ma trận quay 3×3 và các tính chất của nó.
- Biết 4 cách ghi hướng hay gặp (ma trận quay, góc Euler/RPY, trục–góc, quaternion) và ưu nhược của từng cách.
- Đọc được hướng hiển thị trên teach pendant của một số hãng.

## Lý thuyết

### Ma trận quay
Hướng của hệ {b} so với hệ {s} được ghi bằng ma trận **R_sb** gồm 3 cột. Mỗi cột là một vector đơn vị x_b, y_b, z_b, viết theo các trục của {s}:

```
R_sb = [ x_b  y_b  z_b ]      (3 cột, mỗi cột 3 số)
```

Các tính chất cần nhớ:
- R có 9 số nhưng chỉ **3 số độc lập**. Ba cột phải dài bằng 1 và vuông góc từng đôi, tạo ra 6 ràng buộc.
- **Rᵀ·R = I**, nên nghịch đảo chỉ là chuyển vị: R⁻¹ = Rᵀ.
- **det R = +1**, vì hệ tọa độ là hệ tay phải.

Ma trận quay có 3 công dụng:
1. Biểu diễn hướng của {b} so với {s}.
2. Đổi tọa độ của vector giữa hai hệ: v_s = R_sb · v_b.
3. Quay một vector hoặc một hệ tọa độ.

Khi ghép hai phép quay: **R_ac = R_ab · R_bc**. Chỉ số ở giữa (b) "triệt tiêu" nhau, giúp kiểm tra nhanh xem viết thứ tự nhân đúng chưa.

Phép quay cơ bản quanh trục z một góc θ:

```
            ⎡ cos θ  −sin θ   0 ⎤
Rot(z, θ) = ⎢ sin θ   cos θ   0 ⎥
            ⎣   0       0     1 ⎦
```

![Quay hệ tọa độ quanh trục z một góc θ](../images/n3-quay-quanh-z.svg)

### Góc Euler và góc roll–pitch–yaw
Góc Euler ghi hướng bằng **3 góc quay lần lượt quanh 3 trục**. Phép quay không giao hoán, nên cùng 3 góc nhưng khác thứ tự trục là ra hướng khác. Có nhiều quy ước: ZYX, ZYZ, XYZ…

Quy ước ZYX (α, β, γ):
1. Quay α quanh trục z của vật.
2. Quay β quanh trục y mới.
3. Quay γ quanh trục x mới.

Ta có R = Rot(z, α) · Rot(y, β) · Rot(x, γ).

Tích này có hai cách hiểu cho cùng một kết quả:
- **Góc Euler ZYX:** quay lần lượt quanh các trục của vật.
- **Roll–pitch–yaw (RPY):** quay γ quanh X cố định, rồi β quanh Y cố định, rồi α quanh Z cố định.

Ưu và nhược:
- **Ưu điểm:** dễ hình dung và dễ gõ tay.
- **Nhược điểm:** khi góc giữa β = ±90°, có vô số cặp (α, γ) cho cùng một hướng. Hiện tượng này gọi là **khóa gimbal**: tính ngược từ ma trận ra góc bị mất ổn định, góc hiển thị có thể nhảy đột ngột.

### Trục–góc (vector quay)
Mọi hướng đều đạt được bằng **một lần quay góc θ quanh một trục đơn vị ω**. Gộp lại thành vector quay **r = ω·θ** gồm 3 số: phương của r là trục quay, độ dài của r là góc quay (radian).
- **Ưu điểm:** gọn và có ý nghĩa vật lý rõ ràng.
- **Nhược điểm:** khi θ rất nhỏ, tính ngược từ ma trận ra trục–góc nhạy với sai số số học. Khi θ = 180°, trục ω và −ω cho cùng một hướng.

### Quaternion đơn vị
Quaternion dùng 4 số: q = (cos(θ/2), ω·sin(θ/2)), với độ dài ‖q‖ = 1.
- **Ưu điểm:** không có điểm kỳ dị như góc Euler, tính toán ổn định.
- **Nhược điểm:** khó hình dung bằng mắt. Ngoài ra **q và −q cho cùng một hướng**, nên hai bộ số trái dấu vẫn là một tư thế.

### So sánh các cách ghi hướng
| Cách ghi | Số tham số | Ưu | Nhược |
|---|---|---|---|
| Ma trận quay | 9 (3 độc lập) | Ghép bằng phép nhân, nghịch đảo dễ | Thừa số, khó đọc |
| Góc Euler / RPY | 3 | Dễ hình dung, dễ gõ | Phải biết đúng thứ tự trục; kỳ dị khi góc giữa bằng ±90° |
| Trục–góc | 3 | Gọn, ý nghĩa vật lý rõ | Nhạy sai số khi góc gần 0° |
| Quaternion | 4 (3 độc lập) | Không kỳ dị, ổn định số | Khó đọc; q và −q như nhau |

## Ví dụ trên máy thực tế
Xét dụng cụ chĩa thẳng xuống: trục z dụng cụ ngược với trục Z của đế, trục x dụng cụ ngược với trục X của đế. Đây là phép quay 180° quanh trục Y của đế. Cùng một hướng này được ghi theo các cách sau:

| Cách ghi | Giá trị |
|---|---|
| Ma trận quay | Đường chéo (−1, 1, −1), các số còn lại bằng 0 |
| Trục–góc | r = (0, π, 0) ≈ (0; 3,1416; 0) rad |
| Quaternion | (cos 90°, 0, sin 90°, 0) = (0, 0, 1, 0) |
| Góc Euler ZYX (α, β, γ) | (180°, 0°, 180°), vì Rot(z, 180°) · Rot(x, 180°) = Rot(y, 180°) |

Bài học rút ra:
- Hai bộ số trông khác nhau **chưa chắc** là hai hướng khác nhau.
- Khi chép tư thế giữa phần mềm mô phỏng và robot, phải đổi đúng quy ước của từng bên.

## Lưu ý theo hãng
- **ABB:** hướng ghi bằng quaternion `[q1, q2, q3, q4]`, trong đó q1 là phần vô hướng. `[1, 0, 0, 0]` nghĩa là không quay (kiểu dữ liệu `orient`). Dụng cụ chĩa xuống như ví dụ trên ghi là `[0, 0, 1, 0]`.
- **Universal Robots:**
  - Tư thế ghi là `p[x, y, z, ax, ay, az]`, hướng dạng trục–góc tính bằng radian. Ví dụ trên ghi là `p[..., 0, 3.1416, 0]`.
  - Hàm `rpy2rotvec()` và `rotvec2rpy()` dùng để đổi qua lại với RPY.
- **KUKA, FANUC:**
  - Theo tài liệu RoboDK, KUKA ghi tư thế dạng X, Y, Z, A, B, C, còn FANUC ghi dạng X, Y, Z, W, P, R. Cả hai đều dùng 3 góc.
  - Thứ tự trục quay của từng hãng phải đối chiếu manual chính hãng trước khi đổi số bằng tay.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
