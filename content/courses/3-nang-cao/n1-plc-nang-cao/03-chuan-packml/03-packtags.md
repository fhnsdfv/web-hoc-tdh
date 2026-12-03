---
title: "PackTags: lệnh, trạng thái và quản trị"
sources: [opc-30050-packml, beckhoff-tc3-packml-v2, siemens-lpml-v30, isa-tr88-00-02]
terms: [packml, alarm, oee, recipe, production-line, machine-state]
verified: false
---

## Mục tiêu bài học
- Nắm ba nhóm PackTags và vai trò của từng nhóm.
- Biết các tag chính để ra lệnh, đọc trạng thái và thu dữ liệu sản xuất.
- Dùng PackTags để trao đổi giữa máy với dây chuyền, SCADA, MES.

## Lý thuyết

### Ba nhóm tag
Theo OPC 30050, cốt lõi của PackML là **tên tag chuẩn và giá trị chuẩn** cho các tag. PackTags chia làm ba nhóm:

| Nhóm | Ai ghi, ai đọc | Dùng để | Tiền tố trong thư viện Beckhoff |
|---|---|---|---|
| **Command** (lệnh) | Bên ngoài ghi, máy đọc và "tiêu thụ" | Điều khiển máy trạng thái, gửi tốc độ, tham số, công thức | `PMLc` |
| **Status** (trạng thái) | Máy ghi, bên ngoài đọc | Chế độ, trạng thái, tốc độ thật, tín hiệu tắc/thiếu hàng | `PMLs` |
| **Admin** (quản trị) | Máy ghi, hệ thống cấp trên thu thập | Phân tích hiệu suất máy, thông tin cho người vận hành | `PMLa` |

Theo manual Beckhoff:
- Nên xếp dữ liệu của mỗi nhóm vào các thanh ghi liền nhau để truyền thông nhanh hơn.
- Dữ liệu thường được truyền qua OPC trên mạng Ethernet.

### Tag lệnh
Tên theo mục lục của ISA-TR88.00.02:

| Tag | Ý nghĩa |
|---|---|
| `Command.UnitMode` | Chế độ yêu cầu |
| `Command.UnitModeChangeRequest` | Xác nhận yêu cầu đổi chế độ |
| `Command.CntrlCmd` | Lệnh điều khiển (1 Reset, 2 Start, … 9 Clear) |
| `Command.CmdChangeRequest` | Xác nhận yêu cầu thực hiện lệnh |
| `Command.MachSpeed` | Tốc độ đặt |
| `Command.MaterialInterlock` | Trạng thái sẵn sàng của các loại vật liệu |
| `Command.Parameter[]` | Tham số máy |
| `Command.Recipe[]` | Công thức sản phẩm |

**Lệnh luôn đi theo cặp "giá trị + xác nhận":** ghi `CntrlCmd` trước, rồi đặt `CmdChangeRequest`. Thư viện Siemens bỏ qua mọi giá trị `CntrlCmd` khi chưa có `CmdChangeRequest`. Cách này tránh việc máy thực hiện một giá trị đang ghi dở.

**Tốc độ tính theo "gói chính" mỗi phút.** OPC 30050 lấy ví dụ dây chuyền chai chạy cân bằng 1000 gói chính/phút:
- máy chiết rót đếm đúng 1000 chai/phút;
- máy dỡ pallet đầu dây chuyền xử lý kiện 24 chai, nên số đếm thật là 1000/24 = 41,667 kiện/phút, nhưng `MachSpeed` của nó vẫn ghi theo gói chính: 1000.

Nhờ cùng một đơn vị, hệ điều khiển dây chuyền đặt tốc độ cho mọi máy dễ dàng.

**`MaterialInterlock`** là một dãy bit, mỗi bit ứng với một loại vật liệu: 1 là sẵn sàng hoặc chưa thấp, 0 là chưa sẵn sàng hoặc đã thấp.

### Tag trạng thái

| Tag | Ý nghĩa |
|---|---|
| `Status.UnitModeCurrent` | Chế độ hiện tại |
| `Status.StateCurrent` | Trạng thái hiện tại (0 đến 17) |
| `Status.StateRequested` | Trạng thái đích của lệnh vừa nhận |
| `Status.StateChangeInProcess` | Đang chuyển trạng thái |
| `Status.MachSpeed`, `Status.CurMachSpeed` | Tốc độ đặt đang dùng, tốc độ thật |
| `Status.EquipmentInterlock.Blocked` | Máy sau không nhận được hàng (ví dụ bộ đệm phía sau đầy) |
| `Status.EquipmentInterlock.Starved` | Máy trước không đưa hàng sang được |

`Blocked` và `Starved` chính là hai lý do bên ngoài điển hình để máy vào Suspended (bài 1).

### Tag quản trị

| Tag | Ý nghĩa |
|---|---|
| `Admin.Alarm[]`, `Admin.AlarmHistory[]` | Báo động hiện tại và lịch sử |
| `Admin.Warning[]` | Cảnh báo |
| `Admin.StopReason` | Nguyên nhân dừng máy |
| `Admin.ModeTimeCurrent`, `Admin.StateTimeCurrent` | Thời gian ở chế độ, trạng thái hiện tại |
| `Admin.CumulativeTimes` | Thời gian cộng dồn |
| `Admin.ProductData[]` | Dữ liệu theo từng sản phẩm |
| `Admin.MachDesignSpeed` | Tốc độ thiết kế của máy |
| `Admin.DisabledStatesCfg`, `Admin.EnabledModesCfg` | Cấu hình trạng thái bị tắt, chế độ được bật |
| `Admin.PLCDateTime` | Giờ của PLC |

Thư viện Beckhoff đặt tên hơi khác, ví dụ `PMLa.ProdProcessedCount`, `PMLa.ProdDefectiveCount`, `PMLa.StateCurrentTime`, `PMLa.StateCummulativeTime`. Khi ghép với hệ thống khác, cần đối chiếu tên theo đúng phiên bản mà mỗi bên dùng.

![Ba nhóm PackTags giữa máy và hệ thống bên ngoài](../images/n1-packtags.svg)

### Từ tag quản trị đến hiệu suất máy
Các tag quản trị cho hệ thống cấp trên đủ dữ liệu để tính hiệu suất thiết bị tổng thể (OEE) mà không cần đọc chương trình riêng của từng máy. Ví dụ một cách tính:
- **Độ sẵn sàng:** thời gian ở Execute so với thời gian kế hoạch (từ thời gian cộng dồn của từng trạng thái).
- **Hiệu năng:** số sản phẩm đã xử lý so với số lẽ ra làm được theo tốc độ thiết kế.
- **Chất lượng:** số sản phẩm đạt so với tổng số đã xử lý (từ số sản phẩm lỗi).

Còn `StopReason` cùng thời gian ở Held, Suspended, Aborted cho biết máy mất thời gian vì đâu: do chính máy hay do dây chuyền.

## Ví dụ trên máy thực tế
Hệ điều khiển dây chuyền muốn khởi động máy đóng nắp đang ở Idle:

| Bước | Ai làm | Tag |
|---|---|---|
| 1 | Dây chuyền ghi tốc độ | `Command.MachSpeed := 1000.0` |
| 2 | Dây chuyền ghi lệnh Start | `Command.CntrlCmd := 2` |
| 3 | Dây chuyền xác nhận lệnh | `Command.CmdChangeRequest := TRUE` |
| 4 | Máy nhận lệnh hợp lệ | `Status.StateRequested = 6` (Execute), `Status.StateChangeInProcess = TRUE` |
| 5 | Máy qua Starting rồi vào Execute | `Status.StateCurrent` = 3 rồi 6, `StateChangeInProcess = FALSE` |
| 6 | Dây chuyền đọc tốc độ thật | `Status.CurMachSpeed` |

Trong ca, nếu băng tải ra bị đầy, máy đặt `Status.EquipmentInterlock.Blocked := TRUE` và vào Suspended. Cuối ca, MES đọc `Admin` để lập báo cáo: số chai đã đóng, số chai lỗi, thời gian ở từng trạng thái và các lần dừng kèm nguyên nhân.

## Lưu ý theo hãng
- **Beckhoff Tc3_PackML_V2:** các cấu trúc `ST_PMLc`, `ST_PMLs`, `ST_PMLa` chứa sẵn ba nhóm tag. Ví dụ `PMLc.CntrlCmd` và `PMLs.StateCurrent` kiểu `DINT`, `PMLc.MachSpeed` kiểu `REAL`.
- **Siemens LPMLV30:** FB quản lý trạng thái nhận `CntrlCmd`, `CmdChangeRequest`, `UnitMode`, `UnitModeChangeRequest` và trả `StateCurrent`, `StateRequested`, `StateChangeInProcess` theo đúng cách đặt tên PackTags (bài 4).
- **OPC 30050:** đưa PackTags lên OPC UA thành các đối tượng, biến và kiểu dữ liệu chuẩn, để SCADA, MES đọc qua OPC UA mà không cần bảng địa chỉ riêng của từng máy.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
