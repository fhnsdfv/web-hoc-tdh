---
title: "Cam điện tử: bảng cam và lệnh MC_CamIn"
sources: [omron-w507-nj-nx-motion, omron-w508-nj-nx-motion-instructions, codesys-sm3-camin, ad-motion-handbook, inovance-h5u-app-guidance]
terms: [electronic-cam, cam-table, master-axis, slave-axis]
verified: false
---

## Mục tiêu bài học
- Hiểu cam điện tử: quan hệ vị trí phi tuyến giữa trục chủ và trục tớ.
- Đọc được một bảng cam: pha, dịch chuyển, điểm đầu, điểm cuối.
- Biết các chế độ vào đồng bộ và cách kết thúc cam.

## Lý thuyết

### Từ cam cơ khí sang cam điện tử
Cam cơ khí và cần đẩy tạo ra một chuyển động có hành trình và thời gian định sẵn. AutomationDirect: servo có **cam điện tử** tái tạo chuyển động đó bằng một **biên dạng cam** trong phần mềm, là tập điểm X–Y trong bảng. Lợi thế: đổi biên dạng nhanh khi đổi sản phẩm, không phải chỉnh cơ khí tốn thời gian.

So với gear (chương 3): gear là quan hệ **tuyến tính** (tỉ số cố định); cam là quan hệ **tùy ý** giữa vị trí trục chủ và trục tớ.

### Bảng cam
Thuật ngữ theo W507:
- **Pha** (phase): quãng tương đối của **trục chủ** tính từ điểm đầu bảng cam.
- **Dịch chuyển** (displacement): quãng tương đối của **trục tớ**.
- Một **dữ liệu cam** = một cặp (pha, dịch chuyển). **Bảng cam** = mảng các dữ liệu cam.
- **Điểm đầu cam** (pha 0) và **điểm cuối cam** (điểm hợp lệ cuối cùng). Sau điểm cuối, các phần tử còn lại có pha và dịch chuyển bằng 0.
- Pha phải **tăng dần**; sai thứ tự → bảng không hợp lệ, lệnh cam báo lỗi.

Mỗi chu kỳ, bộ điều khiển tính pha từ vị trí trục chủ, rồi **nội suy tuyến tính** giữa hai điểm kề nhau để ra vị trí lệnh cho trục tớ. Vì vậy **càng nhiều điểm**, quỹ đạo càng chính xác, biên dạng càng mượt.

![Bảng cam: pha của trục chủ, dịch chuyển của trục tớ, nội suy giữa các điểm](../images/n2-bang-cam.svg)

Trên Omron NJ/NX:
- Tạo bảng bằng **Cam Editor** trong Sysmac Studio, tải xuống CPU. Bảng là mảng cấu trúc `_sMC_CAM_REF` gồm `Phase` và `Distance`.
- Chương trình sửa được dữ liệu cam khi chạy; **MC_GenerateCamTable** tạo lại bảng từ thông số (ví dụ nhập từ HMI); **MC_SaveCamTable** lưu bảng vào bộ nhớ không mất khi tắt điện.
- Biến dữ liệu cam là biến toàn cục: nếu nhiều task cùng ghi thì phải tránh tranh chấp.

### MC_CamIn và MC_CamOut
- **MC_CamIn** bắt đầu chạy cam; **MC_CamOut** hoặc **MC_Stop** kết thúc. Omron có **MC_CamMonitor** để xem thông tin cam đang chạy.
- Cam có thể chạy **tuần hoàn** (hết bảng lại bắt đầu chu kỳ mới) hoặc **một lần**.
- Đổi bảng cam khi đang chạy: Omron cho phép ra MC_CamIn mới với Buffer Mode Blending để trục tớ không dừng (CPU từ bản 1.06). CODESYS cho đổi `CamTableID` khi đang chạy mà không cần sườn Execute mới; nếu đổi đúng chu kỳ báo hết bảng thì bảng mới tự dời để không hở.

### Vào đồng bộ
CODESYS mô tả rõ các chế độ `StartMode` của MC_CamIn:

| StartMode | Cách vào |
|---|---|
| absolute, relative | Trục tớ **lập tức** đồng bộ, theo vị trí tuyệt đối hoặc tương đối của bảng. Có thể **nhảy** vị trí, tốc độ, gia tốc |
| ramp_in (pos, neg) | Trục tớ đuổi theo cam nhanh nhất có thể với gia tốc, jerk đã đặt |
| ramp_in_dist | Trục tớ đuổi sao cho khớp cam đúng lúc trục chủ tới **MasterSyncPosition**; bắt đầu đuổi khi trục chủ cách vị trí đó một khoảng MasterStartDistance |

Omron có khái niệm tương tự: **khoảng chạy theo của trục chủ** (master following distance) là vị trí trục chủ mà từ đó trục tớ bắt đầu chạy cam, cho dạng tuyệt đối hoặc tương đối.

Đầu ra cần theo dõi (CODESYS): **InSync** (trục tớ đang bám biên dạng), **EndOfProfile** (trục chủ tới biên bảng; cam tuần hoàn thì bật một chu kỳ mỗi vòng).

## Ví dụ trên máy thực tế
**Cơ cấu đẩy sản phẩm khỏi băng tải theo nhịp máy:**
- Trục chủ: trục servo ảo, 0–360° mỗi nhịp, chạy tốc độ theo năng suất.
- Trục tớ: servo đẩy, bảng cam (pha → dịch chuyển): 0° → 0 mm; 0–90° đứng yên; 90–180° đẩy ra 80 mm; 180–270° rút về 0; 270–360° đứng yên.
- Tăng năng suất chỉ cần tăng tốc độ trục ảo; quan hệ pha giữ nguyên nên cơ cấu đẩy vẫn khớp nhịp.
- Khởi động: dùng chế độ vào đồng bộ có đuổi, tránh trục tớ nhảy vị trí khi máy đang ở giữa nhịp.
- Đoạn chuyển giữa đứng yên và đẩy ra phải chọn **đường cong cam** phù hợp, nếu không sẽ giật (bài sau).

**Code ST mẫu (Omron NJ/NX, tên biến theo W508):**
```
(* Trục ảo chạy liên tục làm nhịp máy *)
MoveVel_Ao(Axis := Axis_Ao, Execute := bChayMay, Velocity := fTocDoNhip,
           Acceleration := 720.0, Deceleration := 720.0);

(* Trục đẩy chạy cam tuần hoàn theo trục ảo *)
CamIn_Day(Master := Axis_Ao, Slave := Axis_Day, CamTable := CamDay,
          Execute := bChayMay AND MoveVel_Ao.InVelocity,
          Periodic := TRUE,
          StartMode := _mcRelativePosition,
          StartPosition := 0.0, MasterStartDistance := 0.0,
          MasterScaling := 1.0, SlaveScaling := 1.0,
          MasterOffset := 0.0, SlaveOffset := 0.0,
          ReferenceType := _mcCommand,
          BufferMode := _mcAborting);

IF CamIn_Day.InSync THEN
    bDayDongBo := TRUE;       (* cho phép cấp sản phẩm *)
END_IF;
```
- `CamDay` là biến dữ liệu cam (mảng `_sMC_CAM_REF`) tạo bằng Cam Editor.
- Các biến tùy chọn khác của MC_CamIn (Direction, CamTransition) để mặc định, chi tiết tra W508; giá trị số trong ví dụ chỉ để minh họa.

## Lưu ý theo hãng
- Tên cấu trúc `_sMC_CAM_REF`, các lệnh MC_GenerateCamTable, MC_SaveCamTable, MC_CamMonitor, giới hạn số điểm và số bảng: Omron NJ/NX (W507, W508).
- Tên `StartMode`, `CamTableID`, `InSync`, `EndOfProfile`, `MC_CamTableSelect`: CODESYS SoftMotion. Hãng khác truyền bảng cam vào MC_CamIn theo cách riêng; tra manual.
- CODESYS khuyên gọi MC_CamIn **sau** FB điều khiển trục chủ trong cùng chu kỳ.
- **Inovance H5U** (H5U Application Guidance):
  - Bảng cam tạo trong cấu hình AutoShop (ElectricCam): tối đa **16 bảng**, H5U chạy đồng thời tối đa **8 cam**, mỗi bảng **361 điểm**; nhập/xuất file CSV. Sửa khi chạy bằng **MC_GenerateCamTable**, lưu bằng **MC_SaveCamTable**.
  - **MC_CamIn:** `Periodic` 0 = tuần hoàn, khác 0 = chạy số chu kỳ chỉ định; `StartMode` 0 = tuyệt đối, 1 = tương đối, 2 = vào ngay; `StartPosition`, `MasterStartDistance`, hệ số và offset chủ/tớ, `ReferenceType` như MC_GearIn.
  - Hai mức đồng bộ: **InCam** (trục chủ tới StartPosition, đã lập quan hệ cam nhưng trục tớ chưa chắc chạy) rồi **InSync** (trục chủ tới vị trí bắt đầu, trục tớ bắt đầu bám bảng cam).
  - Đọc pha, dịch chuyển hiện tại: MC_GetCamTablePhase, MC_GetCamTableDistance.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
