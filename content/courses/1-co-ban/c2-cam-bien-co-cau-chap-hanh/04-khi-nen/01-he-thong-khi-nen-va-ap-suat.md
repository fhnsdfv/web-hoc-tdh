---
title: "Hệ thống khí nén và áp suất"
sources: [nwtc-pneumatics, kuphaldt-lia]
terms: [compressed-air, air-service-unit, pneumatic-cylinder, solenoid-valve, lockout-tagout]
verified: false
---

## Mục tiêu bài học
- Biết một hệ thống khí nén gồm những phần nào.
- Đổi được giữa các đơn vị áp suất bar, psi, kPa, MPa.
- Nắm các quy tắc an toàn khi làm việc với khí nén.

## Lý thuyết

### Truyền động bằng chất lưu
Sách của Kuphaldt gọi chung là **truyền động chất lưu** (fluid power): dùng chất lưu có áp suất để truyền lực đi xa. Có hai nhóm:
- **khí nén** (pneumatic), thường dùng không khí;
- **thủy lực** (hydraulic), thường dùng dầu.

Phần lớn hệ thống truyền động chất lưu làm việc kiểu **bật/tắt** (xi lanh ra hết hoặc vào hết), không điều chỉnh liên tục. Vì vậy Kuphaldt xếp chúng vào nhóm phần tử điều khiển rời rạc, giống như contactor của động cơ.

### Các phần của hệ thống
| Phần | Nhiệm vụ |
|---|---|
| Máy nén khí, bình chứa | Tạo và trữ khí nén |
| Bộ lọc, điều áp, (bôi trơn) – FRL | Lọc bụi và nước, giữ áp suất làm việc ổn định |
| Van đảo chiều, van điện từ | Điều khiển khí đi tới cơ cấu nào, theo chiều nào (bài 3) |
| Van tiết lưu | Điều chỉnh lưu lượng, tức tốc độ của xi lanh (bài 2) |
| Cơ cấu chấp hành | Xi lanh, motor khí nén, giác hút (bài 2, bài 4) |

Bản vẽ khí nén dùng ký hiệu theo **ISO 1219**. Giáo trình NWTC vẽ mọi sơ đồ theo chuẩn này. Các đường nối giữa các ký hiệu là ống dẫn, giống như dây dẫn trên sơ đồ điện.

![Hệ thống khí nén: máy nén, bình chứa, bộ lọc – điều áp, van điện từ, xi lanh](../images/c2-he-thong-khi-nen.svg)

### Áp suất và đơn vị
Áp suất là lực khí tác dụng lên một đơn vị diện tích thành bình, ống hay piston. Giáo trình NWTC liệt kê các đơn vị:

| Đơn vị | Quan hệ |
|---|---|
| Pa (pascal) | 1 Pa = 1 N/m², đơn vị SI |
| kPa, MPa | 1 kPa = 1000 Pa; 1 MPa = 1 000 000 Pa |
| bar | 1 bar ≈ 14,5 psi; 1 bar = 100 kPa = 0,1 MPa |
| psi | Pound trên inch vuông, hay gặp trên thiết bị Mỹ |

Đồng hồ áp suất trên máy thường chỉ **áp suất dư** (so với không khí xung quanh).

### An toàn khi làm việc với khí nén
Giáo trình NWTC nêu các quy tắc:
- **hiểu hệ thống** trước khi làm: đọc sơ đồ, biết chức năng từng phần tử;
- **dùng đồ bảo hộ:** kính, găng tay;
- **kiểm tra định kỳ:** rò rỉ, ống và đầu nối hỏng, mòn, gỉ;
- **xả hết áp suất trước khi sửa:** khóa nguồn khí, xả khí trong ống và xi lanh qua van xả;
- **khóa và treo thẻ** (LOTO, khóa C1) để không ai cấp khí hoặc điện trong lúc đang sửa.

Lưu ý: xi lanh vẫn có thể chuyển động khi đã ngắt điện van, nếu khí còn trong ống và xi lanh.

## Ví dụ trên máy thực tế
**Đọc đồng hồ:** đồng hồ bộ điều áp chỉ 0,6 MPa:
- 0,6 MPa = 6 bar ≈ 87 psi.

**Trước khi tháo một xi lanh để thay phớt:**
1. Đóng van khí tổng của máy, khóa và treo thẻ.
2. Xả áp suất còn lại bằng van xả trên bộ FRL.
3. Kiểm tra đồng hồ về 0. Đẩy thử xi lanh bằng tay (nếu an toàn) để chắc không còn khí.
4. Ngắt và khóa cả nguồn điện cho van điện từ.

## Lưu ý theo hãng
- Áp suất làm việc tối đa của xi lanh, van, bộ FRL khác nhau theo hãng và model; tra catalog trước khi đặt áp suất nguồn.
- Ký hiệu van khí nén trên bản vẽ xem bài van đảo chiều (bài 3 chương này).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
