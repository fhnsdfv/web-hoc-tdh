---
title: "Ma trận Jacobian: vận tốc và lực"
sources: [lynch-park-modern-robotics, uhh-intro-robotics]
terms: [jacobian, joint-velocity, joint-torque, manipulability, singularity]
verified: false
---

## Mục tiêu bài học
- Hiểu Jacobian liên hệ vận tốc khớp với vận tốc đầu công tác.
- Dùng Jacobian chuyển vị để tính mô-men khớp từ lực ở đầu công tác.
- Đọc được elip độ linh hoạt và biết dấu hiệu gần điểm kỳ dị.

## Lý thuyết

### Vận tốc
Động học thuận cho biết **vị trí**. Jacobian cho biết **vận tốc**. Đó là ma trận J(θ) nối vận tốc các khớp θ̇ với vận tốc đầu công tác V:

```
V = J(θ) · θ̇
```

- **Robot 6 trục:** V có 6 thành phần (3 vận tốc góc, 3 vận tốc dài), θ̇ có 6 thành phần, nên J là ma trận 6×6.
- **Cột thứ i của J:** vận tốc đầu công tác khi chỉ khớp i quay với tốc độ 1 rad/s, các khớp khác đứng yên.
- **J phụ thuộc vào θ:** ở tư thế khác nhau, cùng một vận tốc khớp cho ra vận tốc đầu tay khác nhau.

Muốn TCP chạy theo đường thẳng với vận tốc V cho trước, bộ điều khiển phải tính ngược: **θ̇ = J⁻¹(θ) · V**. Phép tính này chỉ làm được khi J khả nghịch. Bài giảng của ĐH Hamburg nêu 3 trường hợp:
- **Robot đủ 6 trục:** J vuông 6×6, khả nghịch (khi không ở điểm kỳ dị).
- **Robot ít hơn 6 trục:** bỏ bớt các bậc tự do không điều khiển được để J thành ma trận vuông.
- **Robot nhiều hơn 6 trục:** dùng ma trận giả nghịch đảo J⁺.

### Lực
Lynch & Park suy ra từ bảo toàn công suất: muốn đầu công tác ép một lực f (và mô-men) lên vật thì các khớp phải sinh mô-men:

```
τ = Jᵀ(θ) · f
```

Công thức này dùng để đổi qua lại giữa lực ở đầu dụng cụ và mô-men ở các khớp, ví dụ để kiểm tra robot có đủ mô-men cho một lực ép cho trước hay không.

### Elip độ linh hoạt
Cho vận tốc khớp có "độ lớn" bằng 1 theo mọi tổ hợp. Tập các vận tốc đầu tay thu được là một hình elip (trong không gian là elipxoit), gọi là **elip độ linh hoạt (manipulability)**.
- **Elip tròn đều:** robot đi được mọi hướng dễ như nhau.
- **Elip dẹt:** có hướng đi rất khó, phải quay khớp rất nhanh mới đạt.
- **Tại điểm kỳ dị:** elip dẹt hẳn thành một đoạn thẳng. Robot **mất khả năng di chuyển** theo một hướng.

Elip lực thì ngược lại: hướng nào khó đi nhanh thì lại dễ chịu lực. Lynch & Park lấy ví dụ xách vali nặng: duỗi thẳng tay (đúng điểm kỳ dị) thì lực truyền thẳng qua khớp, cơ không phải sinh mô-men.

![Elip độ linh hoạt ở tư thế thường và khi duỗi thẳng](../images/n3-elip-linh-hoat.svg)

## Ví dụ trên máy thực tế
Tay máy phẳng 2 khâu L1 = 400 mm, L2 = 300 mm, ở tư thế θ1 = 30°, θ2 = 60° (khâu 2 chĩa thẳng lên). Jacobian là:

```
J = ⎡ −L1·sin θ1 − L2·sin(θ1+θ2)   −L2·sin(θ1+θ2) ⎤  =  ⎡ −500   −300 ⎤
    ⎣  L1·cos θ1 + L2·cos(θ1+θ2)    L2·cos(θ1+θ2) ⎦     ⎣ 346,4    0  ⎦
```

**Tính vận tốc:** cho θ̇ = (0,1; 0,2) rad/s, vận tốc đầu tay là V = J·θ̇ = (−110; 34,6) mm/s.

**Tính lực:** muốn đầu tay đẩy lên trên một lực f = (0; 50) N:
- τ = Jᵀ·f = (346,4·50; 0) = (17 320; 0) N·mm, tức khoảng **17,3 N·m ở khớp 1** và **0 ở khớp 2**.
- Khớp 2 không phải gánh mô-men vì khâu 2 chĩa đúng phương của lực: lực đi thẳng qua trục khớp 2.

**Kiểm tra kỳ dị:** định thức det J = L1·L2·sin θ2 bằng 0 khi θ2 = 0° hoặc 180°, tức tay duỗi thẳng hoặc gập hẳn. Đó là hai điểm kỳ dị của tay máy này.

## Lưu ý theo hãng
- Bộ điều khiển robot tự tính Jacobian khi chạy đường thẳng; cảnh báo hay lỗi khi gần điểm kỳ dị có tên khác nhau theo hãng (xem bài xử lý điểm kỳ dị).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
