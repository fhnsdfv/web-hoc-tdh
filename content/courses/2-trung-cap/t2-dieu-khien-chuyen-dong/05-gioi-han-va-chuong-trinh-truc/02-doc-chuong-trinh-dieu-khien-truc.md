---
title: "Đọc hiểu chương trình điều khiển trục"
sources: [omron-w507-nj-nx-motion, ad-motion-handbook, plcopen-coding-guidelines, inovance-h5u-app-guidance]
terms: [servo-on, homing, jog, absolute-positioning, alarm, function-block, instance, operating-mode]
verified: false
---

## Mục tiêu bài học
- Nhận ra các khối chính của một chương trình điều khiển trục.
- Hiểu cách đóng gói các lệnh MC vào một FB trục.
- Biết các lỗi trục cần báo và cách xử lý.

## Lý thuyết

### Các khối của chương trình trục
Một trục servo trong máy thường có đủ các phần:

| Phần | Lệnh MC (Omron) | Điều kiện |
|---|---|---|
| Bật servo | MC_Power (Enable) | Không dừng khẩn, không lỗi nguồn |
| Xóa lỗi | MC_Reset | Nhấn Reset |
| Về gốc | MC_Home | Chế độ khởi tạo; servo đã ON |
| Chạy nhắp | MC_MoveJog | Chế độ tay; giữ nút |
| Định vị | MC_MoveAbsolute / MC_MoveRelative | Chế độ tự động hoặc tay; đã có gốc |
| Dừng | MC_Stop | Stop, lỗi máy |

### Đóng gói vào FB trục
Như FB xi lanh (khóa T1), nên gói các lệnh MC của **một trục** vào một FB:
- **Vào:** lệnh (bật servo, về gốc, JOG +/−, đi tới điểm), vị trí và tốc độ đích, Reset.
- **Ra:** đã bật servo, đã có gốc, đang chạy, đã tới điểm, lỗi.
- **Bên trong:** các instance MC_ gọi **mỗi chu kỳ một lần** (PLCopen CP20; W507 yêu cầu gọi khi Busy).

![Giao diện FB trục: lệnh vào, trạng thái và lỗi ra, các lệnh MC bên trong](../images/t2-fb-truc.svg)

Trình tự máy chỉ ra lệnh và chờ trạng thái của FB trục, giống cách dùng FB xi lanh.

### Lỗi trục cần báo
- **Lỗi driver** (quá tải, quá dòng, encoder…): đọc từ biến lỗi trục.
- **Chạm giới hạn** cứng hoặc mềm.
- **Chưa có gốc** mà có lệnh định vị tuyệt đối.
- **Lệnh MC báo Error hoặc CommandAborted** ngoài ý muốn.
- **Quá thời gian:** lệnh định vị chạy quá lâu chưa Done (giống timeout bước, khóa T1).

Các lỗi này nên **chốt** và chỉ xóa bằng Reset khi nguyên nhân đã hết (chốt hai tầng, khóa T1). Sau lỗi driver, nhiều máy yêu cầu **về gốc lại** trước khi chạy tự động, vì không chắc vị trí còn đúng.

W507 cũng liệt kê các trường hợp **mất gốc**: chạy MC_SetPosition, tràn số đếm ở chế độ tuyến tính, bắt đầu về gốc mới, EtherCAT không Operational. Chương trình nên đọc cờ "đã có gốc" của trục (Omron: biến `Homed` trong biến trục, ví dụ `_MC_AX[0].Details.Homed`) thay vì tự nhớ.

### Thứ tự đọc một chương trình trục có sẵn
1. Tìm **MC_Power**: điều kiện bật servo.
2. Tìm **MC_Home**: khi nào về gốc, kiểu về gốc trong thông số trục.
3. Tìm các **MC_Move…**: điểm đích lấy từ đâu (hằng số, recipe, HMI), tốc độ bao nhiêu.
4. Tìm chỗ xử lý **Error, CommandAborted** và **MC_Reset**.
5. Xem **thông số trục**: đơn vị, tỉ số bánh răng, giới hạn mềm, homing.

## Ví dụ trên máy thực tế
**Trục Y của máy gắp đặt, đọc theo thứ tự trên:**
- MC_Power: Enable = không dừng khẩn AND đã cấp nguồn động lực.
- MC_Home: chạy trong trình tự khởi tạo, sau trục Z.
- MC_MoveAbsolute: ba điểm (chờ, gắp, đặt) lấy từ bảng vị trí trên HMI; tốc độ tự động 500 mm/s, tay 50 mm/s.
- Lỗi: lỗi driver, giới hạn, chưa có gốc, quá thời gian định vị 3 s → alarm chốt; sau lỗi driver phải khởi tạo lại.

Các số tốc độ, thời gian là minh họa.

## Lưu ý theo hãng
- **Omron NJ/NX:** biến trục chứa trạng thái, lỗi và cờ `Homed` (W507). Thư viện FB trục của dự án nên dựng trên các lệnh MC chuẩn.
- **Hệ xung không có bus:** lỗi driver thường đọc qua đầu vào số của PLC (chương 2); cách PLC quản lý trạng thái gốc của trục xung tra manual của hãng.
- **Inovance H5U:** đọc trạng thái, lỗi trục bằng MC_ReadStatus, MC_ReadAxisError; reset bằng MC_Reset (H5U Application Guidance).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
