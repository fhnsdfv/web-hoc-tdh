---
title: "Thiết kế biên dạng cam"
sources: [beckhoff-nc-camming, wiki-cam-mechanism, omron-w507-nj-nx-motion]
terms: [electronic-cam, cam-table, motion-law, jerk]
verified: false
---

## Mục tiêu bài học
- Vẽ được biểu đồ dịch chuyển gồm các đoạn đi lên, đứng yên, đi về.
- Hiểu vì sao phải chọn quy luật chuyển động (motion law) cho từng đoạn.
- Kiểm tra tốc độ, gia tốc đỉnh của biên dạng trước khi chạy máy.

## Lý thuyết

### Biểu đồ dịch chuyển
Wikipedia: cam được mô tả bằng **biểu đồ dịch chuyển**, liên hệ góc quay của cam với dịch chuyển của cần đẩy. Ba kiểu đoạn cơ bản:
- **Đi lên** (rise): cần đẩy đi ra xa tâm cam.
- **Đứng yên** (dwell): cần đẩy không chuyển động.
- **Đi về** (return): cần đẩy quay về phía tâm.

Với cam điện tử, trục hoành là **pha trục chủ**, trục tung là **dịch chuyển trục tớ** (bài trước).

### Vì sao không nối bằng đường thẳng
Biểu đồ đơn giản nhất là đi lên với **tốc độ không đổi** (đoạn thẳng) nối với các đoạn đứng yên. Ở điểm nối, tốc độ nhảy từ 0 lên giá trị đi lên **ngay lập tức**: về lý thuyết gia tốc lớn vô hạn, thực tế servo bị sốc, rung, có thể báo lỗi sai lệch vị trí. Cách khắc phục: dùng các đường cong có **tốc độ và gia tốc bằng 0** ở hai đầu đoạn.

![Đi lên bằng đường thẳng và bằng đa thức bậc 5: dịch chuyển, tốc độ](../images/n2-quy-luat-cam.svg)

### Quy luật chuyển động
Beckhoff (TwinCAT NC Camming): biên dạng được chia thành **đoạn**, mỗi đoạn dùng một **quy luật chuyển động** (hàm toán học). Các quy luật cho cam cơ khí được định nghĩa trong hướng dẫn **VDI 2143** và các tài liệu khác; cam điện tử dùng lại các hàm này.

Beckhoff phân loại theo **điều kiện biên** ở đầu và cuối đoạn:
- **R** (rest): tốc độ = 0, gia tốc = 0 → dùng cho đoạn nối hai lần đứng yên ("rest in rest").
- **V** (velocity): gia tốc = 0, tốc độ khác 0 → nối với đoạn chạy đều, ví dụ đoạn đồng bộ.
- **T** (turn): tốc độ = 0, gia tốc khác 0 → điểm đảo chiều.
- **M** (motion): không ràng buộc.

Một số hàm Beckhoff hỗ trợ: đa thức bậc 1 (đường thẳng, chuyển động đồng bộ, VV), đa thức bậc 3, 5, 8 (RR), sine line, modified sine line, Bestehorn, acceleration trapezoid (RR)…

Omron Sysmac Studio: biên dạng chia thành **khối cam** (cam block), mỗi khối chọn một **đường cong cam** như đường thẳng, parabol, trapecloid…; Sysmac Studio tính và chia biên dạng theo **bước pha** (phase pitch) thành các điểm của bảng cam. Một số đường cong cho đặt **tốc độ nối** và **gia tốc nối** giữa các khối (W507).

### Đa thức bậc 5 cho đoạn đi lên
Ví dụ một hàm RR hay dùng (đa thức bậc 5, tự kiểm bằng đạo hàm):
```
x = pha trong đoạn / độ rộng pha của đoạn   (0 → 1)
s = h × (10x³ − 15x⁴ + 6x⁵)                 (h: hành trình)
```
Tốc độ và gia tốc bằng 0 ở x = 0 và x = 1. Nếu trục chủ chạy đều và đoạn kéo dài T giây:
```
Tốc độ đỉnh  = 1,875 × h / T        (tại x = 0,5)
Gia tốc đỉnh ≈ 5,77 × h / T²
```
So với đi lên đều (tốc độ h / T), tốc độ đỉnh cao hơn gần gấp đôi, đổi lại không có cú sốc ở hai đầu.

### Kiểm tra trước khi chạy
Beckhoff: hệ thống tính các **giá trị đặc trưng** của biên dạng (vị trí min/max, tốc độ, gia tốc), giả định **trục chủ chạy đều**. Còn có tốc độ trung bình và **gia tốc hiệu dụng** để tính mô-men hiệu dụng, chọn điểm làm việc của motor. Người thiết kế phải xem các giá trị này có nằm trong giới hạn của servo và cơ khí không.

## Ví dụ trên máy thực tế
**Cơ cấu đẩy ở bài trước, máy chạy 60 nhịp/phút (trục chủ 360°/s):**
- Đoạn đẩy ra 90° → T = 0,25 s, h = 80 mm.
- Đi lên đều: tốc độ 320 mm/s, nhưng tốc độ nhảy bậc ở 90° và 180°.
- Đa thức bậc 5: tốc độ đỉnh = 1,875 × 80 / 0,25 = 600 mm/s; gia tốc đỉnh ≈ 5,77 × 80 / 0,0625 ≈ 7 400 mm/s².
- Tăng lên 90 nhịp/phút: T còn 0,167 s → tốc độ đỉnh 900 mm/s, gia tốc đỉnh tăng (90/60)² = 2,25 lần, ≈ 16 600 mm/s². Phải kiểm lại với giới hạn servo trước khi tăng năng suất.

## Lưu ý theo hãng
- Danh sách quy luật và ký hiệu R/V/T/M theo Beckhoff TwinCAT NC Camming; tên đường cong trong Cam Editor của Omron tra W504.
- Tên quy luật có thể khác nhau giữa các hãng dù cùng dạng toán học; đối chiếu công thức hoặc đồ thị trong manual.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
