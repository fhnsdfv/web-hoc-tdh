---
title: "Điểm dừng, điểm bay và tốc độ"
sources: [abb-rapid-reference, ur-script-manual, robodk-general]
terms: [stop-point, fly-by-point, blending, cycle-time]
verified: false
---

## Mục tiêu bài học
- Phân biệt điểm dừng và điểm bay.
- Hiểu bán kính vùng (zone) và bán kính trộn (blend).
- Biết đánh đổi giữa thời gian chu kỳ và độ chính xác đường đi.

## Lý thuyết

### Điểm dừng và điểm bay (ABB `zonedata`)
Manual RAPID:
- **Điểm dừng** (stop point, `fine`): robot và trục ngoài phải **tới đúng vị trí và đứng yên** rồi chương trình mới chạy lệnh tiếp theo.
- **Điểm bay** (fly-by point, ví dụ `z10`, `z50`): robot **không bao giờ tới đúng** điểm lập trình; nó đổi hướng trước khi tới điểm, trong một **vùng** quanh điểm đó.

### Bán kính trộn (UR `r`)
UR Script:
- Có bán kính trộn thì robot **không dừng** ở điểm; quỹ đạo được sửa để trộn sang chuyển động sau.
- Không có bán kính trộn (`r = 0`) thì robot dừng ở điểm.
- Với motion version 1, nếu vùng trộn của hai điểm liên tiếp chồng nhau thì chuyển động bị bỏ qua và báo cảnh báo "Overlapping Blends".

![Điểm dừng và điểm bay: đường đi bo góc trong vùng quanh điểm](../images/t4-zone.svg)

### Khi nào dùng loại nào
| Điểm | Loại | Lý do |
|---|---|---|
| Điểm gắp, đặt, nơi đóng mở tay gắp | **Dừng** (`fine`, `r = 0`) | Cần đứng yên đúng chỗ trước khi kẹp |
| Điểm trung gian, tránh vật cản | **Bay** (vùng vừa phải) | Không dừng, rút ngắn chu kỳ |
| Điểm tiếp cận ngay trên điểm gắp | Bay nhỏ hoặc dừng | Tùy khoảng hở, độ chính xác cần |

Lệnh I/O (đóng tay gắp) đặt sau một **điểm dừng** để chắc robot đã tới nơi. Sau điểm bay, robot có thể chưa tới điểm khi lệnh I/O chạy.

### Tốc độ và thời gian chu kỳ
- Tốc độ cao ở đoạn không gian trống, tốc độ thấp ở đoạn tiếp cận.
- Vùng bay lớn giúp chạy êm và nhanh, nhưng đường đi lệch xa điểm hơn; phải chắc vùng đó không có vật cản.
- RoboDK có công cụ mô phỏng để ước tính thời gian chu kỳ trước khi chạy thật (khóa N3).

## Ví dụ trên máy thực tế
**Tối ưu chu kỳ gắp đặt từ 6,2 s:**
- Điểm trung gian tránh thành thùng: đổi từ `fine` sang `z50` → robot không dừng ở đó.
- Đoạn đi ngang giữa hai trạm: tăng tốc độ.
- Giữ `fine` ở điểm gắp, đặt.
Kết quả đo lại trên máy là căn cứ; các thay đổi trên là cách làm, không phải con số cam kết.

## Lưu ý theo hãng
- **ABB:** `fine`, `z0`…`z200` và có thể tự định nghĩa `zonedata`, `stoppointdata` (manual RAPID).
- **UR:** bán kính trộn `r` tính bằng mét trong lệnh; trên PolyScope đặt ở từng điểm.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
