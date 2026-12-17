---
title: "Định vị đồng bộ, ghép trục và bù pha"
sources: [omron-w507-nj-nx-motion, codesys-sm3-phasing, ad-motion-handbook, inovance-h5u-app-guidance]
terms: [master-axis, slave-axis, phase-shift, electronic-cam]
verified: false
---

## Mục tiêu bài học
- Dùng định vị đồng bộ (MC_MoveLink) cho chuyển động tớ đơn giản mà không cần bảng cam.
- Ghép hai vị trí thành lệnh cho một trục (MC_CombineAxes).
- Bù pha trục chủ và bù vị trí trục tớ khi đang đồng bộ.

## Lý thuyết

### Định vị đồng bộ: MC_MoveLink
W507: định vị **hình thang** cho trục tớ trong khi đồng bộ với trục chủ; là một kiểu cam điện tử nhưng **không** cần bảng cam tạo trong Cam Editor. Các thông số:
- **MasterDistance:** quãng trục chủ trong lúc trục tớ chạy.
- **MasterDistanceInACC / MasterDistanceInDEC:** phần quãng trục chủ dành cho tăng tốc / giảm tốc của trục tớ.
- **SlaveDistance:** quãng trục tớ.
- **MasterStartDistance:** quãng trục chủ đi trước khi bắt đầu (master following distance).

Điều kiện bắt đầu: ngay khi chạy lệnh, khi có **trigger** (ví dụ cảm biến), hoặc khi trục chủ tới khoảng chạy theo. Tốc độ, vị trí trục tớ suy ra từ **tỉ lệ quãng** trục chủ và trục tớ.

### Ghép trục: MC_CombineAxes
Lệnh vị trí của trục tớ = **tổng** hoặc **hiệu** vị trí của hai trục (trục chủ và trục phụ). Ví dụ trong W507:
```
Trục tớ = Trục chủ − Trục phụ
```
Dùng khi một trục phải cộng hai chuyển động: theo băng tải **và** chỉnh thêm một lượng riêng.

### Dời pha trục chủ: MC_Phasing
- W507: dời **pha của trục chủ khi nhìn từ trục tớ** cho lệnh đồng bộ đang chạy. Lượng dời là **tương đối**; trục chủ thật không đổi, chỉ trục tớ "thấy" trục chủ lệch đi.
- Đặt: lượng dời, tốc độ, gia tốc, giảm tốc, jerk của quá trình dời.
- CODESYS: PhaseShift là độ lệch pha **(tớ − chủ)**; có Velocity, Acceleration, Deceleration, Jerk để đạt độ lệch đó; Done khi đã dời xong.

![Dời pha: trục tớ thấy trục chủ lệch một lượng, chuyển dần theo tốc độ đặt](../images/n2-doi-pha.svg)

### Bù vị trí trục tớ
W507: cùng một quãng lệnh, hai trục thật có thể đi **khác nhau** do biến dạng cơ khí. Omron cho cộng một **lượng bù** vào vị trí lệnh của trục tớ đang đồng bộ:
- **MC_SyncOffsetPosition:** bù **mỗi chu kỳ** (giá trị bù do chương trình tính liên tục).
- **MC_OffsetPosition:** bù theo **đường tăng/giảm tốc** (bù một lượng, chuyển dần).

### Khác nhau giữa dời pha và bù vị trí
| | Dời pha (MC_Phasing) | Bù vị trí (MC_OffsetPosition…) |
|---|---|---|
| Tác động lên | Trục chủ nhìn từ trục tớ | Vị trí lệnh của trục tớ |
| Với cam | Đổi **chỗ** trên biên dạng (sớm/muộn hơn) | Cộng thêm dịch chuyển, biên dạng giữ nguyên chỗ |
| Hợp cho | Lệch thời điểm, ví dụ dao cắt sớm/muộn so với vạch in | Lệch vị trí tuyệt đối, ví dụ trục tớ thiếu hành trình do cơ khí |

### Đồng bộ nhiều task trên NX701
Trục chủ và trục tớ khác task chuyển động thì báo lỗi; trục chủ ở task chính, trục tớ ở task ưu tiên 5 thì dùng **MC_PeriodicSyncVariables** và một trục chủ ảo trong task ưu tiên 5 (W507).

## Ví dụ trên máy thực tế
**Dao cắt quay cắt màng in theo vạch đánh dấu:**
- Trục chủ: encoder trục kéo màng. Trục tớ: dao quay, chạy cam theo trục chủ để mỗi lượt cắt ứng đúng một chiều dài nhãn.
- Cảm biến vạch in chụp vị trí vạch; chương trình so với vị trí dao lý tưởng, ra **sai lệch pha**.
- Mỗi lần sai lệch vượt ngưỡng, chạy **MC_Phasing** với lượng dời bằng sai lệch; tốc độ, gia tốc dời đặt vừa phải để dao chuyển dần sang pha mới.
- AutomationDirect gọi cách dùng cảm biến xác định chỗ sản phẩm đang chạy để servo tới đúng chỗ cần là **registration**; máy in, cắt, đóng gói hay dùng. Trên Omron, việc chụp vị trí theo tín hiệu ngoài là chức năng **latch** (W507).

## Lưu ý theo hãng
- MC_MoveLink, MC_CombineAxes, MC_SyncOffsetPosition, MC_OffsetPosition, MC_PeriodicSyncVariables là lệnh Omron NJ/NX (W507). Tên biến vào chi tiết tra W508.
- Quy ước dấu của PhaseShift (tớ − chủ) là của CODESYS; hãng khác có thể ngược dấu, tra manual.
- **Inovance H5U** (H5U Application Guidance):
  - **MC_Phasing** dời pha trục chủ cho cam hoặc gear; không đổi vị trí trục chủ, chỉ đổi vị trí trục tớ. Nếu chạy trước khi MC_CamIn báo InSync thì lệnh chờ tới InSync. `Mode` = 1: ngừng dời khi tốc độ trục chủ bằng 0.
  - **MC_MoveSuperImposed:** chồng thêm một quãng lên chuyển động đang chạy (chỉ ở chế độ CSP), dùng được cho bù vị trí.
  - **MC_TouchProbe:** chụp vị trí theo tín hiệu ngoài (latch) cho bài toán registration.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
