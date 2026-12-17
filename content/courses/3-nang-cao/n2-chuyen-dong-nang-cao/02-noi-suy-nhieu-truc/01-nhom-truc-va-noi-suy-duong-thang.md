---
title: "Nhóm trục và nội suy đường thẳng"
sources: [omron-w507-nj-nx-motion, ad-motion-handbook, inovance-h5u-app-guidance]
terms: [axes-group, interpolation, linear-interpolation, jerk]
verified: false
---

## Mục tiêu bài học
- Hiểu nhóm trục là gì và trình tự bật, tắt nhóm trục.
- Biết các trạng thái của nhóm trục.
- Tính tốc độ từng trục khi nội suy đường thẳng.

## Lý thuyết

### Vì sao cần nhóm trục
Ở khóa T2, mỗi trục chạy riêng: hai trục X, Y cùng chạy MoveAbsolute thì mỗi trục tự tăng tốc, tự tới đích, đường đi của đầu công cụ **không** thẳng. Muốn đầu công cụ đi đúng **đường** (thẳng, cung tròn) thì các trục phải được điều khiển **chung**: AutomationDirect gọi là **nội suy**, chạy hai hoặc ba trục "hài hòa" để vẽ đường thẳng hay đường cong trong không gian 2D, 3D.

Omron NJ/NX gom các trục phối hợp thành **nhóm trục** (axes group), khai báo trong Sysmac Studio (W507):
- Tối đa **4 trục** mỗi nhóm; số nhóm tối đa tùy CPU (ví dụ NX1P2: 8 nhóm, NX701: 64 nhóm).
- Các trục trong nhóm gọi là trục logic A0–A3.
- Không trộn trục trên EtherCAT với trục trên CPU trong cùng nhóm: hai mạng không đồng bộ với nhau.

### Bật và tắt nhóm trục
Trình tự theo W507:
1. MC_Power: servo ON từng trục.
2. Xác định gốc (homing) cho **mọi** trục.
3. **MC_GroupEnable**: bật nhóm.
4. Chạy các lệnh nội suy.
5. **MC_GroupDisable**: tắt nhóm (nếu đang chạy, các trục giảm tốc dừng theo giảm tốc tối đa của từng trục).
6. MC_Power: servo OFF.

Khi nhóm đang bật, **không** chạy được lệnh đơn trục trên các trục của nhóm. Một trục trong nhóm lỗi thì **cả nhóm** dừng theo tham số Axes Group Stop Method.

### Trạng thái nhóm trục
| Trạng thái | Ý nghĩa |
|---|---|
| **Disabled** | Nhóm tắt; khi vào trạng thái này, lệnh đang đệm bị xóa |
| **Standby** | Nhóm bật, không có lệnh nhóm đang chạy (không phụ thuộc servo ON/OFF) |
| **Moving** | Đang chạy lệnh nhóm, kể cả lúc kiểm in-position hoặc override = 0 |
| **Stopping** | Đang chạy MC_GroupStop; lệnh nhóm mới bị CommandAborted |
| **ErrorStop** | Nhóm có lỗi; reset bằng MC_GroupReset |

Nhóm ở Standby chỉ chạy được khi: mọi trục servo ON, không trục nào đang MC_Stop, mọi trục đã có gốc.

![Trạng thái nhóm trục và lệnh chuyển trạng thái](../images/n2-trang-thai-nhom-truc.svg)

### Nội suy đường thẳng
Omron có ba lệnh: **MC_MoveLinear** (chọn tuyệt đối hoặc tương đối bằng MoveMode, riêng của Omron), **MC_MoveLinearAbsolute** và **MC_MoveLinearRelative** (theo PLCopen). Chạy được 2 đến 4 trục.

Tốc độ, gia tốc, jerk đặt **trên đường đi** (tốc độ nội suy F), đơn vị vẫn là đơn vị lệnh/s. Bộ điều khiển chia F ra từng trục theo tỉ lệ quãng:
```
L    = √(ΔX² + ΔY²)          (2 trục)
F_X  = F × ΔX / L
F_Y  = F × ΔY / L
```
Hai trục bắt đầu và kết thúc **cùng lúc**, nên đầu công cụ đi đúng đường thẳng.

Tham số nhóm trục liên quan: Maximum Interpolation Velocity, Maximum Interpolation Acceleration/Deceleration. Đặt tốc độ đích lớn hơn tốc độ nội suy tối đa thì nhóm chạy ở tốc độ tối đa đó.

### Dừng nhóm trục
- **MC_GroupStop:** giảm tốc dừng **trên đường nội suy**, theo giảm tốc và jerk đặt.
- **MC_GroupImmediateStop:** dừng ngay mọi trục theo tham số dừng khẩn của từng trục.
- Lệnh chạy lại MC_MoveLinear khi đang chạy → lỗi lệnh (W507); muốn đổi thì dùng lệnh mới với Buffer Mode.

## Ví dụ trên máy thực tế
**Bàn XY đi từ (0, 0) tới (300, 400) mm với F = 100 mm/s:**
- L = √(300² + 400²) = 500 mm.
- F_X = 100 × 300 / 500 = 60 mm/s; F_Y = 100 × 400 / 500 = 80 mm/s.
- Thời gian chạy đều ≈ 500 / 100 = 5 s, cộng thêm thời gian tăng giảm tốc.
- Nếu chạy hai MoveAbsolute riêng với 100 mm/s mỗi trục: X tới đích sau ~3 s, Y sau ~4 s, đường đi là đường gấp khúc chứ không thẳng.

## Lưu ý theo hãng
- Giới hạn 4 trục mỗi nhóm, tên trạng thái, tên lệnh MC_Group…: theo Omron NJ/NX (W507). Số nhóm tối đa từng CPU tra W507.
- PLCopen định nghĩa MC_MoveLinearAbsolute, MC_MoveLinearRelative; MC_MoveLinear có MoveMode là lệnh riêng của Omron.
- **Inovance H5U** (H5U Application Guidance):
  - Tối đa **8 nhóm trục**; mỗi nhóm 2–4 trục: X, Y, Z (trục tọa độ) và A (trục phụ); trục EtherCAT hoặc trục xung nội.
  - Không có lệnh bật nhóm riêng: tạo nhóm trong cấu hình AutoShop, bật servo các trục bằng MC_Power rồi chạy lệnh nội suy.
  - Trục trong nhóm vẫn chạy lệnh đơn trục được, nhưng lệnh đơn trục và lệnh nội suy **loại trừ nhau, không hủy được nhau**.
  - **MC_MoveLinear** chỉ chạy khi mọi trục trong nhóm Standstill; `AbsRelMode` 0 = tuyệt đối, 1 = tương đối; `Position` là mảng (X, Y, Z, A). Trục A đi thẳng từ đầu tới cuối và tới đích cùng lúc với X/Y/Z.
  - Chạy lại khi đang Busy → lỗi 9421. Dừng nhóm: **MC_GroupStop** (StopMode 0 = giảm tốc dừng, 1 = dừng ngay), tạm dừng: **MC_GroupPause**.
  - Trạng thái nhóm đọc ở biến hệ thống `_sMC_GroupInfo` (wState: 1 Disabled, 5 Error Stop, 6 Standstill, 7 Stopping, 8 Synchronous Motion…). Reset lỗi bằng MC_Reset từng trục.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
