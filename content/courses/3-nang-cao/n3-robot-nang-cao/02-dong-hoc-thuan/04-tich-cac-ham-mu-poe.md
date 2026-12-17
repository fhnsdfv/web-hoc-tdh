---
title: "Tích các hàm mũ (PoE): cách biểu diễn hiện đại"
sources: [lynch-park-modern-robotics, ur-dh-parameters]
terms: [product-of-exponentials, screw-axis, forward-kinematics, home-position]
verified: false
---

## Mục tiêu bài học
- Hiểu ý tưởng trục vít (screw axis) của từng khớp.
- Viết được công thức PoE và áp dụng cho tay máy phẳng 2 khâu.
- So sánh PoE với DH, biết khi nào gặp PoE.

## Lý thuyết

### Ý tưởng
DH gắn một hệ tọa độ lên mỗi khâu. PoE (product of exponentials) chỉ cần **2 hệ tọa độ**: hệ cố định {s} ở đế và hệ đầu công tác {b}. Phần còn lại được mô tả bằng hai thứ:
- **M:** tư thế của {b} khi robot ở **vị trí không** (mọi khớp bằng 0).
- **Trục vít S_i của từng khớp:** khớp nằm ở đâu, quay quanh phương nào, viết trong {s} tại vị trí không.

### Trục vít của một khớp
Trục vít gồm 6 số: S = (ω, v).
- **Khớp quay:**
  - ω là vector đơn vị theo trục khớp.
  - v = −ω × q, trong đó q là một điểm bất kỳ nằm trên trục khớp.
- **Khớp tịnh tiến:**
  - ω = 0.
  - v là vector đơn vị theo phương trượt.

### Công thức PoE
```
T(θ) = e^[S1]θ1 · e^[S2]θ2 · … · e^[Sn]θn · M
```

Có thể hiểu công thức theo trình tự sau:
1. Bắt đầu từ vị trí không, đầu công tác ở M.
2. Quay khớp cuối một góc θn quanh trục vít của nó.
3. Quay tiếp khớp n−1, và cứ thế lùi dần về khớp 1.

Mỗi thừa số e^[S]θ là một ma trận 4×4 mô tả chuyển động "quay quanh trục vít một góc θ". Lynch & Park cũng đưa ra dạng thứ hai, viết trục vít theo hệ {b}: T(θ) = M · e^[B1]θ1 · … · e^[Bn]θn.

### Ví dụ: tay máy phẳng 2 khâu
![Tay máy phẳng 2 khâu ở vị trí không, dùng cho PoE](../images/n3-poe-tay-may-phang.svg)

- **Vị trí không:** duỗi thẳng theo trục x. M là ma trận có R = I và p = (L1 + L2, 0, 0).
- **Khớp 1:** ω1 = (0, 0, 1), q1 = (0, 0, 0), nên S1 = (0, 0, 1, 0, 0, 0).
- **Khớp 2:** ω2 = (0, 0, 1), q2 = (L1, 0, 0), nên v2 = −ω2 × q2 = (0, −L1, 0). Vậy S2 = (0, 0, 1, 0, −L1, 0).

Nhân e^[S1]θ1 · e^[S2]θ2 · M ra đúng công thức của bài 2.3:
- x = L1·cos θ1 + L2·cos(θ1 + θ2)
- y = L1·sin θ1 + L2·sin(θ1 + θ2)

Hai cách biểu diễn khác nhau nhưng mô tả cùng một robot.

### So sánh PoE và DH
| | DH | PoE |
|---|---|---|
| Hệ tọa độ cần gắn | Mỗi khâu một hệ, theo luật chặt | Chỉ {s} và {b} |
| Tham số mỗi khớp | 4 (tối thiểu) | 6 (trục vít) |
| Khớp song song | Tham số nhảy lớn khi trục gần song song | Không có vấn đề này |
| Đọc ý nghĩa hình học | Phải nhớ luật gắn hệ | Trục khớp nằm đâu, quay quanh đâu: đọc thẳng từ bản vẽ |
| Đo, nhận dạng tham số (hiệu chuẩn) | Khó, vì tham số nhạy khi trục gần song song | Thuận lợi hơn |
| Hay gặp ở | Bảng DH của hãng robot, sách cũ | Sách Lynch & Park, khóa Modern Robotics |

Lynch & Park kết luận: nhược điểm duy nhất của PoE là dùng nhiều tham số hơn (6 thay vì 4), và nhược điểm này nhỏ so với các ưu điểm. Lynch & Park cung cấp kèm thư viện mã nguồn để tính động học thuận theo PoE.

## Ví dụ trên máy thực tế
Với robot 6 trục như UR5e, viết PoE chỉ cần bản vẽ kích thước ở vị trí không:
- Mỗi khớp quay ghi một phương ω (một trong các trục x, y, z của đế) và một điểm q trên trục khớp.
- Ghi tư thế M của mặt bích khi mọi khớp bằng 0. Với UR5e, theo kết quả bài 2.3, mặt bích ở (−0,8172; −0,2329; 0,0628) m.

Nhờ vậy, khi robot được hiệu chuẩn và trục khớp lệch đi một chút, chỉ cần sửa ω và q của khớp đó. Bộ tham số thay đổi rất nhỏ, không "nhảy" như d trong bảng DH.

## Lưu ý theo hãng
- Hãng robot thường công bố kích thước theo bảng DH; muốn dùng PoE thì tự lập ω, q, M từ bản vẽ kích thước ở vị trí không.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
