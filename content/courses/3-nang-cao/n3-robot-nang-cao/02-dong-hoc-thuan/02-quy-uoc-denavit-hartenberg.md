---
title: "Quy ước Denavit–Hartenberg (DH chuẩn và DH cải tiến)"
sources: [lynch-park-modern-robotics, wiki-dh-parameters, uhh-intro-robotics, ur-dh-parameters, csdn-dh-zh]
terms: [dh-parameters, standard-dh, modified-dh, common-normal, link-length, link-twist, link-offset, joint-angle]
verified: false
---

## Mục tiêu bài học
- Biết cách gắn hệ tọa độ cho từng khâu theo quy ước DH.
- Hiểu ý nghĩa của 4 tham số a, α, d, θ.
- Phân biệt DH chuẩn và DH cải tiến để đọc đúng bảng DH trong tài liệu.

## Lý thuyết

### Ý tưởng
Quy ước Denavit–Hartenberg (1955) đặt ra luật gắn hệ tọa độ lên từng khâu sao cho phép biến đổi giữa hai khâu kề nhau chỉ cần **4 tham số**, thay vì 6 như một tư thế bất kỳ. Lynch & Park chứng minh 4 là con số tối thiểu cho việc này. Trong 4 tham số, 3 số do kết cấu robot quyết định (không đổi), số còn lại là biến khớp:
- **Khớp quay:** biến khớp là θ.
- **Khớp tịnh tiến:** biến khớp là d.

### Luật gắn hệ tọa độ (DH chuẩn)
- **Trục z** đặt dọc theo trục khớp.
- **Trục x** đặt dọc theo **đường vuông góc chung** của hai trục z liên tiếp.
- **Gốc tọa độ** đặt tại giao điểm của trục x với trục z.
- **Trục y** chọn theo quy tắc bàn tay phải.

Hai trường hợp đặc biệt:
- **Hai trục z song song:** có vô số đường vuông góc chung. Ta chọn đường nào cho d = 0 hoặc cho bảng gọn nhất.
- **Hai trục z cắt nhau:** a = 0, trục x đặt vuông góc với mặt phẳng chứa hai trục z.

![Bốn tham số DH giữa hai trục khớp](../images/n3-tham-so-dh.svg)

### Bốn tham số
| Tham số | Tên | Ý nghĩa (DH chuẩn) |
|---|---|---|
| a_i | Chiều dài khâu | Khoảng cách giữa z_i−1 và z_i, đo dọc x_i |
| α_i | Góc xoắn khâu | Góc từ z_i−1 tới z_i, quay quanh x_i |
| d_i | Độ lệch khâu | Khoảng cách từ x_i−1 tới x_i, đo dọc z_i−1 |
| θ_i | Góc khớp | Góc từ x_i−1 tới x_i, quay quanh z_i−1 |

Ghép 4 phép biến đổi cơ bản ra ma trận giữa hai khâu:

```
DH chuẩn:    A_i = Rot(z, θ_i) · Trans(z, d_i) · Trans(x, a_i) · Rot(x, α_i)
DH cải tiến: T_i = Rot(x, α_i−1) · Trans(x, a_i−1) · Trans(z, d_i) · Rot(z, θ_i)
```

### DH chuẩn và DH cải tiến
| | DH chuẩn (cổ điển, Denavit–Hartenberg) | DH cải tiến (Craig) |
|---|---|---|
| Hệ {i} đặt ở | Cuối khâu i, trên trục khớp i+1 | Đầu khâu i, trên trục khớp i |
| Thứ tự phép biến đổi | Quay z, tịnh tiến z, tịnh tiến x, quay x | Quay x, tịnh tiến x, tịnh tiến z, quay z |
| Chỉ số a, α | a_i, α_i | a_i−1, α_i−1 |
| Ai dùng | Nhiều sách cũ, bảng DH của Universal Robots | Sách Craig, phụ lục C của Lynch & Park |

Cùng một robot, hai quy ước cho **hai bảng số khác nhau**. Lynch & Park nhắc: một bảng DH chỉ có nghĩa khi đi kèm mô tả cách gắn hệ tọa độ. Khi gặp bảng DH trong tài liệu, phải hỏi ngay 3 câu:
- Dùng DH chuẩn hay DH cải tiến?
- Đơn vị là gì (mm hay m, độ hay radian)?
- Vị trí 0 của từng khớp trong bảng có trùng với vị trí 0 trên teach pendant không? Nếu không, phải cộng thêm độ lệch góc.

### Điểm yếu của DH
Khi hai trục khớp gần song song, chỉ cần lệch rất nhỏ là đường vuông góc chung "nhảy" ra rất xa, tham số d biến thiên rất lớn. Universal Robots ghi rõ điều này: DH chuẩn bị kỳ dị khi mô tả các khớp song song, nên số liệu hiệu chỉnh của từng robot có thể rất lớn. Đây là một lý do người ta dùng cách biểu diễn PoE (bài 2.4).

## Ví dụ trên máy thực tế
Bảng DH chuẩn của robot UR5e do Universal Robots công bố (đơn vị m và rad). UR ghi chú: tham số "a" của UR chính là tham số "r" trên Wikipedia.

| Khớp | a (m) | d (m) | α (rad) |
|---|---|---|---|
| 1 | 0 | 0,1625 | π/2 |
| 2 | −0,425 | 0 | 0 |
| 3 | −0,3922 | 0 | 0 |
| 4 | 0 | 0,1333 | π/2 |
| 5 | 0 | 0,0997 | −π/2 |
| 6 | 0 | 0,0996 | 0 |

Cách đọc bảng:
- **Khớp 2 và 3** có a khác 0: đó là chiều dài cánh tay trên và cẳng tay (425 mm và 392,2 mm).
- **Trục 2, 3, 4 song song** với nhau, nên α_2 = α_3 = 0.
- **Các d** là độ lệch ngang giữa các khớp. Riêng d_1 là chiều cao vai.

## Lưu ý theo hãng
- Bảng DH lấy từ tài liệu hãng: UR công bố bảng DH cho từng model (ví dụ UR5e ở trên). Hãng dùng DH chuẩn hay DH cải tiến thì công thức khác nhau; đọc kỹ quy ước trước khi dùng.
- Bộ điều khiển robot tự làm động học; bảng DH cần khi mô phỏng, lập trình offline, kiểm tra tính toán.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
