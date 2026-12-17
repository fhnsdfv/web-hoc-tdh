---
title: "Ma trận biến đổi thuần nhất"
sources: [lynch-park-modern-robotics, uhh-intro-robotics, ur-script-manual, abb-rapid-reference]
terms: [homogeneous-transformation, rotation-matrix, tool-frame, work-object-frame]
verified: false
---

## Mục tiêu bài học
- Viết được ma trận 4×4 gộp cả hướng và vị trí.
- Ghép chuỗi biến đổi và tính được nghịch đảo.
- Áp dụng vào chuỗi đế → mặt bích → dụng cụ → phôi.

## Lý thuyết

### Ma trận 4×4
Ma trận biến đổi thuần nhất gộp hướng và vị trí của {b} so với {s} vào một ma trận 4×4:

```
        ⎡ R   p ⎤      R: ma trận quay 3×3, hướng của {b} trong {s}
T_sb =  ⎣ 0   1 ⎦      p: vector 3×1, vị trí gốc của {b} trong {s}
```

Hàng cuối luôn là `[0 0 0 1]`.

T cũng có 3 công dụng như ma trận quay:
1. **Biểu diễn tư thế** của {b} so với {s}.
2. **Đổi tọa độ một điểm** sang hệ khác. Viết điểm thành vector 4 số, thêm số 1 ở cuối: [p_s; 1] = T_sb · [p_b; 1]. Khai triển ra là **p_s = R · p_b + p**.
3. **Dịch chuyển** một vật hoặc một hệ tọa độ: quay và tịnh tiến cùng lúc.

### Ghép chuỗi biến đổi
Ghép hai phép biến đổi: **T_ac = T_ab · T_bc**. Thứ tự nhân rất quan trọng:
- **Nhân vào bên phải:** dịch chuyển theo trục của hệ đang xét (hệ vật).
- **Nhân vào bên trái:** dịch chuyển theo trục của hệ cố định.

### Nghịch đảo
Không cần nghịch đảo ma trận 4×4 tổng quát. Chỉ cần dùng tính chất R⁻¹ = Rᵀ:

```
T⁻¹ = ⎡ Rᵀ   −Rᵀ·p ⎤
      ⎣ 0      1   ⎦
```

Nghịch đảo dùng để "đi ngược" chuỗi: T_ba = (T_ab)⁻¹.

### Chuỗi biến đổi trong cell robot
![Chuỗi biến đổi đế, mặt bích, dụng cụ, phôi và điểm gắp](../images/n3-chuoi-bien-doi.svg)

- Tư thế TCP so với đế: **T_BT = T_BF · T_FT**.
- Tư thế điểm cần gắp so với đế: **T_BP = T_BW · T_WP**.
- Muốn TCP trùng điểm gắp thì phải có T_BF · T_FT = T_BW · T_WP, suy ra:

```
T_BF = T_BW · T_WP · (T_FT)⁻¹
```

Mỗi lần chạy lệnh tới một điểm theo dụng cụ và hệ phôi, bộ điều khiển tính ra tư thế mặt bích T_BF theo công thức này. Sau đó nó dùng động học nghịch (chương 3) để đổi T_BF ra góc các khớp.

## Ví dụ trên máy thực tế

### Ví dụ 1: tính vị trí TCP
- Mặt bích ở p = (500, 0, 400) mm so với đế, chĩa thẳng xuống. Hướng của mặt bích là R = Rot(y, 180°), đường chéo (−1, 1, −1).
- Mỏ kẹp dài 150 mm dọc trục z của mặt bích, nên T_FT có R = I và p = (0, 0, 150).
- Tính: p_TCP = p + R · (0, 0, 150) = (500, 0, 400) + (0, 0, −150) = **(500, 0, 250) mm**.

TCP thấp hơn mặt bích 150 mm, đúng với trực giác vì dụng cụ chĩa xuống.

### Ví dụ 2: đổi điểm từ hệ phôi sang hệ đế
- Hệ phôi {W} đặt ở (800, −200, 0) mm và xoay 90° quanh trục Z: R_BW = Rot(z, 90°).
- Một lỗ trên phôi có tọa độ (100, 50, 0) trong {W}.
- R_BW · (100, 50, 0) = (−50, 100, 0).
- Cộng với vị trí gốc {W}: p_B = (−50, 100, 0) + (800, −200, 0) = **(750, −100, 0) mm**.

Robot dùng đúng phép tính này để biết lỗ đó nằm ở đâu so với đế.

## Lưu ý theo hãng
- **Universal Robots:**
  - `pose_trans(p_from, p_from_to)` chính là phép ghép T_world→to = T_world→from · T_from→to.
  - `pose_inv(p)` tính nghịch đảo của một tư thế.
- **ABB:**
  - `tooldata` chứa T_FT: vị trí TCP (mm) và hướng của dụng cụ, tính theo hệ mặt bích `tool0`.
  - `wobjdata` là chuỗi 2 bước: `uframe` (bàn, đồ gá) rồi đến `oframe` (phôi).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
