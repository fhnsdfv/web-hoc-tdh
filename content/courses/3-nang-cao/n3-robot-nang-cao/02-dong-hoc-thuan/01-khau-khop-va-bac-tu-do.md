---
title: "Khâu, khớp, bậc tự do và không gian làm việc"
sources: [lynch-park-modern-robotics, uhh-intro-robotics, ur-what-is-singularity]
terms: [link, joint, revolute-joint, prismatic-joint, degree-of-freedom, redundancy, workspace, reach]
verified: false
---

## Mục tiêu bài học
- Phân biệt khâu, khớp và các loại khớp.
- Tính được bậc tự do của robot; hiểu vì sao robot công nghiệp thường có 6 trục.
- Hiểu không gian làm việc với hai giới hạn: giới hạn ngoài và giới hạn trong.

## Lý thuyết

### Khâu và khớp
- **Khâu (link):** một thân cứng. Tay máy gồm đế, các khâu nối tiếp nhau và mặt bích ở cuối.
- **Khớp (joint):** chỗ nối hai khâu, cho phép chúng chuyển động tương đối với nhau.

Các loại khớp theo sách Lynch & Park:

| Khớp | Ký hiệu | Bậc tự do |
|---|---|---|
| Khớp quay (revolute) | R | 1 |
| Khớp tịnh tiến (prismatic) | P | 1 |
| Khớp vít (helical) | H | 1 |
| Khớp trụ (cylindrical) | C | 2 |
| Khớp cardan (universal) | U | 2 |
| Khớp cầu (spherical) | S | 3 |

Trên robot công nghiệp, mỗi trục có động cơ là một khớp R hoặc P, tức là 1 bậc tự do. Robot 6 trục và trục xoay của SCARA dùng khớp R. Trục Z của SCARA và robot Đề-các dùng khớp P. Các khớp U và S thường gặp ở cơ cấu song song như robot delta.

### Bậc tự do
**Robot chuỗi hở** là robot có các khâu nối tiếp thành một chuỗi, như robot 6 trục hay SCARA. Bậc tự do của nó bằng tổng bậc tự do của các khớp. Mỗi khớp có 1 bậc tự do, nên bậc tự do bằng đúng số trục.

**Cơ cấu có vòng kín** (như robot delta) phải tính bằng **công thức Grübler**:

```
dof = m·(N − 1 − J) + Σ fi
```

Trong đó:
- **m:** bằng 6 với cơ cấu trong không gian, bằng 3 với cơ cấu phẳng.
- **N:** số khâu, kể cả đế.
- **J:** số khớp.
- **fi:** bậc tự do của khớp thứ i.

Kiểm tra với robot 6 trục: N = 7, J = 6, mỗi khớp 1 bậc. Ta có dof = 6·(7 − 1 − 6) + 6 = 6, khớp với số trục.

Robot nên có bao nhiêu trục?
- **6 trục:** đủ để đặt dụng cụ ở tư thế bất kỳ trong vùng làm việc, vì tư thế có 6 thông số (bài 1.1).
- **Ít hơn 6 trục:** chỉ đạt được một số tư thế. Ví dụ SCARA 4 trục chỉ xoay được dụng cụ quanh trục đứng.
- **Nhiều hơn 6 trục** (như robot 7 trục): robot **thừa bậc tự do**. Có vô số cách đặt các khớp cho cùng một tư thế dụng cụ, có thể tận dụng để né vật cản hoặc tránh giới hạn khớp.

### Không gian làm việc
Theo Lynch & Park, không gian làm việc là tập các tư thế mà đầu công tác của robot đạt được. Nó do cấu trúc robot quyết định, không phụ thuộc vào công việc. Bài giảng của ĐH Hamburg chia làm hai mức:
- **Vùng với tới được (reachable):** dụng cụ tới được vị trí đó với ít nhất một hướng.
- **Vùng khéo léo (dexterous):** dụng cụ tới được vị trí đó với mọi hướng. Vùng này luôn nhỏ hơn vùng với tới được.

Ví dụ: tay máy phẳng 2 khâu dài L1 và L2 (L1 ≠ L2) có vùng với tới được là một hình vành khuyên. Bán kính ngoài là L1 + L2, bán kính trong là |L1 − L2|.

![Vùng làm việc của robot 6 trục nhìn từ trên xuống](../images/n3-vung-lam-viec.svg)

Với robot 6 trục, Universal Robots mô tả hai giới hạn:
- **Giới hạn ngoài:**
  - Trong vùng "tầm với khuyến nghị", dụng cụ đạt gần như mọi hướng.
  - Ra gần mép "vùng làm việc tối đa", robot vẫn tới được vị trí nhưng hướng dụng cụ bị hạn chế.
- **Giới hạn trong:**
  - Trong cột thẳng đứng ngay phía trên và phía dưới đế, nhiều tư thế không tới được do cách bố trí các khớp.
  - Ngay sát ngoài cột này, chỉ cần dụng cụ đi thẳng chậm cũng bắt trục 1 phải quay rất nhanh. Một số chuyển động không thực hiện được hoặc không an toàn.

Ngoài ra, giới hạn góc của từng khớp và việc robot tự va vào thân mình cũng làm vùng làm việc nhỏ lại.

## Ví dụ trên máy thực tế
Bố trí một cell gắp–đặt dùng cobot:
- Đặt băng tải và khay trong vùng tầm với khuyến nghị, không đặt sát mép vùng làm việc tối đa.
- Không đặt điểm gắp ngay phía trên đế robot.
- Nếu buộc phải làm việc gần cột giữa, dùng chuyển động khớp (MoveJ theo góc khớp) thay cho đường thẳng. Chuyển động khớp không phải đổi tọa độ qua động học nghịch nên không bị ảnh hưởng bởi điểm kỳ dị.
- UR còn gợi ý đổi cách lắp robot để cột giữa nằm ngang, ra xa vùng làm việc.

## Lưu ý theo hãng
- Tầm với, vùng làm việc và vùng nên tránh (gần cột giữa) lấy theo tài liệu của từng model robot; UR có hướng dẫn riêng về vùng gần đế (nguồn UR ở trên).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
