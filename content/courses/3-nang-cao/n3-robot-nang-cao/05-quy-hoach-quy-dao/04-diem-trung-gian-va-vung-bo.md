---
title: "Điểm trung gian và vùng bo (blending)"
sources: [lynch-park-modern-robotics, uhh-intro-robotics, abb-rapid-reference, ur-script-manual]
terms: [via-point, blending, stop-point, trajectory-planning]
verified: false
---

## Mục tiêu bài học
- Hiểu cách cho robot đi qua nhiều điểm mà không dừng.
- Biết vùng bo ảnh hưởng thế nào đến độ chính xác và thời gian chu kỳ.
- Đọc được cách ghi vùng bo của ABB và Universal Robots.

## Lý thuyết

### Đi qua nhiều điểm trung gian
Lynch & Park nêu cách cơ bản: giữa hai điểm trung gian liên tiếp dùng một đa thức bậc 3. Mỗi điểm được cho trước vị trí và vận tốc đi qua, nên vận tốc liên tục tại các điểm trung gian.
- Gia tốc tại các điểm này **không liên tục**.
- Muốn gia tốc cũng liên tục thì dùng đa thức bậc 5 hoặc spline. Bài giảng ĐH Hamburg giới thiệu B-spline bậc 5.

### Điểm dừng và điểm bo
Trong chương trình robot, mỗi điểm thuộc một trong hai loại:
- **Điểm dừng chính xác (fine point):** robot tới đúng điểm, dừng hẳn, rồi mới chạy lệnh tiếp theo. Dùng khi cần chính xác: điểm gắp, điểm đặt, lúc bật tắt dụng cụ.
- **Điểm bo (fly-by):** robot không chạm điểm mà rẽ sớm sang điểm tiếp theo, lượn qua góc trong một **vùng bo** quanh điểm, không giảm vận tốc về 0.

![Đường đi qua điểm dừng chính xác và qua vùng bo](../images/n3-vung-bo.svg)

### Đánh đổi
| Vùng bo | Độ chính xác tại điểm | Thời gian chu kỳ | Độ êm |
|---|---|---|---|
| Không bo (dừng chính xác) | Đúng điểm | Dài nhất: mỗi điểm phải giảm tốc về 0 rồi tăng tốc lại | Giật ở mỗi điểm |
| Bo nhỏ | Lệch tối đa bằng bán kính bo | Ngắn hơn | Êm hơn |
| Bo lớn | Cắt góc nhiều | Ngắn nhất | Êm nhất |

Tính nhanh: mỗi lần dừng hẳn rồi chạy lại tốn thêm khoảng **v/a giây** so với đi qua với vận tốc đều. Với v = 0,25 m/s, a = 1,2 m/s², mỗi điểm dừng tốn thêm khoảng 0,21 s.

### Quy tắc dùng vùng bo
- Điểm phải chính xác (gắp, đặt, bắt đầu và kết thúc đường hàn) thì dùng **dừng chính xác**.
- Điểm chỉ để né vật cản (điểm trên cao, điểm vòng qua đồ gá) thì dùng **vùng bo** càng lớn càng tốt, miễn đường lượn vẫn không va.
- Vùng bo không được chồng lên nhau. Khi các điểm gần nhau, bán kính bo phải nhỏ lại.

## Ví dụ trên máy thực tế
Chương trình xếp pallet có 20 điểm vòng qua cạnh thùng. Ban đầu tất cả là điểm dừng chính xác. Sau khi đổi 20 điểm né vật cản sang vùng bo 50 mm, mỗi chu kỳ ngắn đi khoảng 20 × 0,21 ≈ **4 s**.

Các điểm gắp và đặt vẫn giữ dừng chính xác để không lệch vị trí.

## Lưu ý theo hãng
- **ABB (`zonedata`):**
  - `fine` là điểm dừng chính xác.
  - Các vùng bo định sẵn từ `z0` (0,3 mm) đến `z200` (200 mm), ví dụ `z10` là vùng bo 10 mm cho đường đi TCP.
  - Vùng bo có thêm vùng mở rộng cho hướng dụng cụ và cho trục ngoài.
  - Kích thước vùng bo không được lớn hơn một nửa khoảng cách tới điểm gần nhất. Nếu đặt lớn hơn, robot tự giảm lại.
  - Đường lượn ở góc là một đường parabol.
- **Universal Robots (`r`, bán kính bo, đơn vị m):**
  - Các lệnh `movej`, `movel`, `movep` đều có tham số `r`. Đặt `r` khác 0 thì robot không dừng ở điểm đó.
  - Với Motion Version 1, nếu vùng bo của một lệnh chồng lên vùng bo của điểm trước hoặc sau, lệnh đó bị **bỏ qua** và robot báo cảnh báo "Overlapping Blends".

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
