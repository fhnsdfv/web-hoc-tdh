---
title: "Quy trình lập trình offline và post-processor"
sources: [robodk-getting-started, robodk-robot-programs, robodk-post-processors, abb-rapid-reference, ur-script-manual]
terms: [offline-programming, post-processor, simulation, robot-target, robot-driver, work-object-frame, tool-center-point]
verified: false
---

## Mục tiêu bài học
- Nắm các bước của một dự án lập trình offline, từ dựng cell ảo đến chạy trên robot thật.
- Giải thích được post-processor làm gì và vì sao phải chọn đúng post-processor.
- Phân biệt post-processor với driver robot.

## Lý thuyết

### Các bước lập trình offline
Bài này lấy RoboDK làm ví dụ.

1. **Dựng cell ảo:**
   - Nạp robot từ thư viện của phần mềm.
   - Thêm dụng cụ và khai báo TCP.
   - Đặt các hệ tọa độ tham chiếu.
   - Nhập phôi và đồ gá từ file CAD (STEP, IGES, STL…), rồi đặt lồng vào hệ tọa độ tương ứng.

   Toàn bộ được lưu chung thành một trạm (station).
2. **Tạo điểm.** Có hai loại:
   - **Điểm Descartes:** lưu tư thế dụng cụ so với một hệ tọa độ, và dời theo hệ tọa độ đó.
   - **Điểm khớp:** lưu giá trị các khớp, nên cấu hình robot tại điểm này là cố định.
3. **Tạo chương trình:** ghép các lệnh dạng chung, chưa gắn với hãng nào. Đó là các lệnh:
   - chọn hệ tọa độ và chọn dụng cụ;
   - đi khớp, đi thẳng, đi cung tròn;
   - đặt tốc độ;
   - chờ hoặc xuất tín hiệu I/O;
   - gọi chương trình con.
4. **Mô phỏng và kiểm tra** tầm với, điểm kỳ dị, giới hạn khớp, va chạm và thời gian chu kỳ (bài 3). Có lỗi thì sửa điểm, cấu hình hoặc bố trí cell, rồi kiểm tra lại.
5. **Sinh chương trình:** post-processor dịch chương trình sang ngôn ngữ của bộ điều khiển.
6. **Nạp xuống robot:** qua mạng (thường là FTP) hoặc bằng USB.
7. **Chạy thử và hiệu chỉnh trên cell thật:** đo lại hệ tọa độ phôi và TCP, chạy chậm từng bước trước khi chạy tự động.

Tài liệu RoboDK có hai lưu ý:
- Khi thêm lệnh di chuyển đầu tiên vào chương trình, phần mềm tự chèn trước nó lệnh chọn hệ tọa độ và lệnh chọn dụng cụ. Nhờ vậy, robot thật dùng đúng hệ tọa độ và dụng cụ đã dùng khi tạo điểm.
- Lệnh di chuyển đầu tiên của chương trình nên là lệnh đi khớp đến một điểm khớp. Khi đó cấu hình robot được cố định ngay từ đầu, và robot thật chạy giống mô phỏng.

![Quy trình lập trình offline](../images/n3-quy-trinh-offline.svg)

### Post-processor
Post-processor (bộ hậu xử lý) chuyển chương trình dạng chung trong phần mềm mô phỏng thành chương trình viết đúng ngôn ngữ và quy tắc của một bộ điều khiển cụ thể.

Mỗi hãng có ngôn ngữ riêng, và cùng một hãng lại có nhiều đời bộ điều khiển. Post-processor mặc định gắn với robot chưa chắc đã hợp với bộ điều khiển đang dùng; chọn sai thì chương trình sinh ra có thể không chạy được.

Những việc post-processor đảm nhận:
- **Cú pháp lệnh:** viết lệnh di chuyển theo cú pháp của hãng, ví dụ `MoveL` của ABB hay `movel` của UR.
- **Cách ghi tư thế:** đổi sang đơn vị và kiểu biểu diễn hướng của hãng. ABB dùng mm và quaternion, còn UR dùng mét và vector quay (chương 1).
- **Tốc độ và vùng bo:** đổi sang dữ liệu của hãng, như `speeddata` và `zonedata` của ABB, hay các tham số `v`, `a`, `r` của UR.
- **Giới hạn của bộ điều khiển:**
  - tách chương trình dài thành nhiều file nếu bộ điều khiển giới hạn số dòng;
  - đổi cung tròn thành nhiều đoạn thẳng ngắn nếu bộ điều khiển không có lệnh đi cung tròn;
  - gộp chương trình con vào chương trình chính, hoặc tách chúng ra file riêng.
- **Đóng gói và nạp:** sinh file đúng định dạng, ví dụ post-processor ABB của RoboDK sinh file `.mod` cho bộ điều khiển IRC5. Post-processor thường đảm nhận luôn việc nạp file xuống bộ điều khiển, hay dùng FTP.

Trong RoboDK, mỗi post-processor là một file Python nằm trong thư mục `Posts`. Có thể sửa file có sẵn hoặc viết file mới để chương trình sinh ra đúng quy ước của từng nhà máy.

### Post-processor và driver robot
| | Post-processor | Driver robot |
|---|---|---|
| Cách làm | Sinh file chương trình rồi nạp xuống bộ điều khiển | Máy tính gửi từng lệnh xuống robot theo thời gian thực |
| Khi robot chạy | Chương trình nằm trên bộ điều khiển, như chương trình viết tay | Robot phải giữ kết nối với máy tính |
| Dùng để | Lập trình offline | Chạy thử từng điểm, gỡ lỗi, điều khiển robot qua API |
| Lưu ý | Phải chọn đúng đời bộ điều khiển | Gửi xong mỗi lệnh phải chờ robot làm xong mới gửi lệnh tiếp, nên giữa các chuyển động có độ trễ nhỏ |

## Ví dụ trên máy thực tế
Xét một lệnh dạng chung: "đi thẳng đến điểm P10, tốc độ 200 mm/s, vùng bo 10 mm, dụng cụ `tool1`, hệ tọa độ phôi `wobj1`".
- P10 cách gốc hệ tọa độ phôi (500, 0, 250) mm.
- Dụng cụ chĩa thẳng xuống, tức quay 180° quanh trục y như ví dụ ở chương 1.

Post-processor phải sinh ra lệnh tương đương như dưới đây; cách viết cụ thể tùy từng post-processor.

Theo cú pháp ABB RAPID:

```
! p10: vị trí [500, 0, 250] mm, hướng (quaternion) [0, 0, 1, 0]
MoveL p10, v200, z10, tool1 \WObj:=wobj1;
```

Theo cú pháp URScript:

```
# wobj1: biến pose chứa hệ tọa độ phôi so với đế
movel(pose_trans(wobj1, p[0.5, 0.0, 0.25, 0.0, 3.1416, 0.0]), a=1.2, v=0.2, r=0.01)
```

| Nội dung | ABB RAPID | URScript |
|---|---|---|
| Vị trí | mm: `[500, 0, 250]` | m: `0.5, 0.0, 0.25` |
| Hướng | quaternion `[0, 0, 1, 0]` | vector quay `(0, π, 0)` |
| Tốc độ | `v200`: dữ liệu có sẵn, TCP 200 mm/s | `v=0.2` (m/s) |
| Vùng bo | `z10`: vùng bo 10 mm | `r=0.01`: bán kính bo 0,01 m |
| Hệ tọa độ phôi | tham số `\WObj:=wobj1` | `pose_trans` đổi tư thế về hệ đế, vì `movel` nhận pose theo hệ đế |

## Lưu ý theo hãng
- **ABB:** RAPID lưu điểm dạng `robtarget`, gồm vị trí, hướng (quaternion), dữ liệu cấu hình `confdata` và vị trí trục ngoài. Bộ điều khiển dùng `confdata` để chọn nghiệm động học nghịch (chương 3). Vì vậy, `confdata` do post-processor ghi ra phải khớp với cấu hình đã kiểm tra trong mô phỏng.
- **Universal Robots:** `movej` và `movel` nhận đích là giá trị khớp hoặc pose theo hệ tọa độ đế.
  - Nếu đích là pose, bộ điều khiển tự tính động học nghịch để ra giá trị khớp.
  - Muốn robot giữ đúng cấu hình như trong mô phỏng, có thể truyền thẳng giá trị khớp cho `movej`.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
