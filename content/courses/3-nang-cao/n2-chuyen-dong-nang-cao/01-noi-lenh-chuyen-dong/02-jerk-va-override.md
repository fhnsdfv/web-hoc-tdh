---
title: "Jerk, S-curve và hệ số override"
sources: [omron-w507-nj-nx-motion, ad-motion-handbook, codesys-sm3-moveabsolute, inovance-h5u-app-guidance]
terms: [jerk, s-curve, velocity-override, plcopen-motion]
verified: false
---

## Mục tiêu bài học
- Hiểu jerk là gì và vì sao profile S-curve giảm rung.
- Tính được giá trị Jerk cần đặt theo thời gian tăng tốc.
- Dùng hệ số override để đổi tốc độ khi trục đang chạy.

## Lý thuyết

### Jerk và S-curve
- **Jerk** là tốc độ thay đổi của gia tốc, đơn vị *đơn vị lệnh/s³* (W507).
- Profile **hình thang**: gia tốc nhảy bậc từ 0 lên giá trị đặt, nên đầu và cuối đoạn tăng tốc có cú giật.
- Profile **S-curve**: gia tốc tăng dần, đạt cực đại ở giữa rồi giảm dần. AutomationDirect: cách này giảm "jerk" lên tải và máy, giảm dao động, nảy của tải sau khi chạy xong.

![Profile hình thang và S-curve: tốc độ, gia tốc](../images/n2-s-curve.svg)

Trên Omron NJ/NX, đặt Jerk qua biến vào `Jerk` của lệnh; cùng một giá trị dùng cho cả tăng và giảm tốc. Jerk = 0 thì đoạn đó là gia tốc không đổi, tốc độ là đường thẳng. CODESYS cũng có biến vào `Jerk` trong MC_MoveAbsolute, mô tả là độ lớn jerk tối đa.

### Tính giá trị Jerk
W507 đưa công thức:
```
Jerk = Gia tốc / (Thời gian tăng tốc × Tỉ lệ thời gian có jerk / 2)
```
Chia 2 vì jerk áp ở **hai** khúc: đầu và cuối đoạn tăng tốc.

Ví dụ trong W507: gia tốc 25 000 mm/s², tăng tốc 0,1 s, tỉ lệ có jerk 50 %:
Jerk = 25 000 / (0,1 × 0,5 / 2) = 1 000 000 mm/s³.

Tỉ lệ 100 % nghĩa là cả đoạn tăng tốc đều có jerk (S-curve "đầy"); tỉ lệ nhỏ thì giữa đoạn có khúc gia tốc không đổi.

### Hệ số override
- Lệnh **MC_SetOverride** đặt hệ số tốc độ cho trục **đang chạy** theo phần trăm tốc độ đích, từ **0 % đến 500 %** (W507).
- Đặt 0 %: trục đứng ở tốc độ 0 nhưng lệnh **vẫn đang chạy** (chưa Done, chưa hủy).
- Tắt override thì hệ số về 100 %.
- Tốc độ sau override vượt tốc độ tối đa của trục thì dùng tốc độ tối đa.
- Nhóm trục có lệnh riêng **MC_GroupSetOverride** (chương 2).

Override hợp cho núm chỉnh tốc độ trên HMI hoặc chạy chậm khi thử máy. Nó khác chạy lại lệnh: không cần tạo lại sườn Execute, không đổi đích.

## Ví dụ trên máy thực tế
**Máy cấp phôi có cốc hút chất lỏng, tải bị sóng sánh khi dừng:**
- Giữ gia tốc 5000 mm/s², thời gian tăng tốc 0,08 s, thêm jerk với tỉ lệ 60 %: Jerk = 5000 / (0,08 × 0,6 / 2) ≈ 208 333 mm/s³.
- Thời gian một hành trình dài hơn một chút (gia tốc trung bình nhỏ hơn) nhưng tải thường ít dao động khi dừng hơn.
- Thêm núm "Tốc độ %" trên HMI nối vào MC_SetOverride, giới hạn 10–100 % để người vận hành không đặt quá 100 %.

## Lưu ý theo hãng
- Dải override 0–500 % và cách xử lý khi tắt override là của Omron NJ/NX (W507). Hãng khác có dải và tên lệnh riêng; tra manual.
- Biến vào Jerk của Omron dùng chung cho tăng và giảm tốc; CODESYS mô tả Jerk là độ lớn tối đa. Chi tiết profile theo manual từng hãng.
- **Inovance H5U:** lệnh trục đơn có biến `CurveType`: 0 = đường T (hình thang), 1 = đường S. Tài liệu H5U Application Guidance không mô tả biến đặt jerk bằng số như Omron; chi tiết đường S tra manual H5U.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
