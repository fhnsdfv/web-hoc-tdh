---
title: "Động học thuận robot 6 trục bằng bảng DH"
sources: [lynch-park-modern-robotics, uhh-intro-robotics, ur-dh-parameters, wiki-dh-parameters]
terms: [forward-kinematics, dh-parameters, homogeneous-transformation, home-position]
verified: false
---

## Mục tiêu bài học
- Nắm quy trình 4 bước tính động học thuận từ bảng DH.
- Giải được động học thuận của tay máy phẳng 2 khâu.
- Kiểm tra bảng DH của robot 6 trục bằng vị trí mọi khớp bằng 0.

## Lý thuyết

### Bài toán
**Động học thuận:** biết góc các khớp θ1…θn, tìm tư thế của mặt bích hoặc TCP so với đế. Bài toán này luôn có đúng một đáp án và tính trực tiếp được. Bộ điều khiển giải nó liên tục để hiển thị tọa độ trên teach pendant.

### Quy trình 4 bước
1. **Gắn hệ tọa độ** cho đế và từng khâu theo quy ước DH (bài 2.2).
2. **Lập bảng DH:** mỗi khớp một dòng gồm a, α, d, θ.
3. **Tính ma trận từng khâu** A_i (4×4) từ một dòng của bảng. Với DH chuẩn:

```
        ⎡ cθ   −sθ·cα    sθ·sα   a·cθ ⎤
A_i  =  ⎢ sθ    cθ·cα   −cθ·sα   a·sθ ⎥      (cθ = cos θ_i, sα = sin α_i, …)
        ⎢ 0      sα       cα      d   ⎥
        ⎣ 0      0        0       1   ⎦
```

4. **Nhân chuỗi:** T_06 = A_1 · A_2 · … · A_6 cho tư thế mặt bích. Thêm dụng cụ: T_0,TCP = T_06 · T_6,TCP.

### Ví dụ: tay máy phẳng 2 khâu
![Tay máy phẳng 2 khâu](../images/n3-tay-may-phang-2-khau.svg)

Bảng DH có 2 dòng: (a = L1, α = 0, d = 0, θ1) và (a = L2, α = 0, d = 0, θ2). Nhân hai ma trận và đọc cột cuối được:

```
x = L1·cos θ1 + L2·cos(θ1 + θ2)
y = L1·sin θ1 + L2·sin(θ1 + θ2)
φ = θ1 + θ2          (hướng của khâu cuối)
```

Thay số L1 = 400 mm, L2 = 300 mm, θ1 = 30°, θ2 = 60°:
- x = 400·0,866 + 300·cos 90° = **346,4 mm**
- y = 400·0,5 + 300·sin 90° = **500 mm**
- φ = **90°**: khâu cuối chĩa thẳng lên.

### Robot 6 trục
Làm đúng 4 bước như trên với 6 dòng. Khi nhân ra, mỗi phần tử của T_06 là một biểu thức lượng giác dài. Thực tế không ai khai triển bằng tay mà để máy tính nhân số. Điều cần hiểu là:
- **3 khớp đầu** (thân, vai, khuỷu) quyết định chủ yếu **vị trí**.
- **3 khớp cổ tay** quyết định chủ yếu **hướng**.

Sự tách vai trò này được tận dụng khi giải động học nghịch (bài 3.3).

## Ví dụ trên máy thực tế
Dùng bảng DH chuẩn của UR5e (bài 2.2), tính tư thế mặt bích ở hai vị trí đặc biệt để kiểm tra bảng.

**Mọi khớp bằng 0:** cánh tay duỗi ngang theo trục −X. Mặt bích ở:
- x = a2 + a3 = −0,425 − 0,3922 = **−0,8172 m**
- y = −(d4 + d6) = −(0,1333 + 0,0996) = **−0,2329 m**
- z = d1 − d5 = 0,1625 − 0,0997 = **0,0628 m**

**Khớp 2 = −90°, khớp 4 = −90°, các khớp khác bằng 0:** cánh tay dựng thẳng đứng. Mặt bích ở:
- x = **0**
- y = **−0,2329 m**
- z = d1 + 0,425 + 0,3922 + d5 = **1,0794 m**

Mẹo dùng khi làm thực tế: nhập bảng DH vào bảng tính hoặc phần mềm, cho mọi khớp bằng 0 rồi so với hình vẽ kích thước của hãng. Nếu sai dấu hoặc lệch đúng một chiều dài khâu, thường là do nhầm DH chuẩn với DH cải tiến, hoặc do vị trí 0 của hãng khác vị trí 0 trong bảng DH.

## Lưu ý theo hãng
- Kích thước dùng trong ví dụ là của UR5e; model khác (UR3e, UR10e…) hoặc hãng khác có bảng DH riêng, tra tài liệu hãng.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
