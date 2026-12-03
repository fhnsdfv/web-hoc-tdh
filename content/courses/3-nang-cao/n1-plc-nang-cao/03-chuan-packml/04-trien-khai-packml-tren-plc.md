---
title: "Triển khai PackML trong chương trình PLC"
sources: [siemens-lpml-v30, beckhoff-tc3-packml-v2, opc-30050-packml, inovance-codesys]
terms: [packml, state-machine, machine-state, operating-mode, interface, function-block]
verified: false
---

## Mục tiêu bài học
- Tách chương trình máy thành bộ quản lý trạng thái và phần việc của từng trạng thái.
- Hiểu cách bộ quản lý trạng thái nhận lệnh và tín hiệu SC.
- Dùng được thư viện PackML của Siemens, Beckhoff, hoặc tự viết khi hãng không có thư viện.

## Lý thuyết

### Hai phần của chương trình
Cả Siemens và Beckhoff đều chia việc như sau:

| Phần | Nhiệm vụ | Ai viết |
|---|---|---|
| **Bộ quản lý chế độ và trạng thái** | Nhận lệnh, kiểm tra lệnh có hợp lệ ở trạng thái hiện tại không, chuyển trạng thái theo bảng chuẩn, báo trạng thái | Thư viện của hãng (hoặc tự viết một lần) |
| **Phần việc của từng trạng thái** | Làm việc của máy trong mỗi trạng thái, báo "xong" (SC) khi trạng thái hành động làm xong | Người lập trình máy |

Beckhoff ghi rõ: logic riêng của ứng dụng (kể cả điều kiện chuyển trạng thái) nằm ở các FB bên ngoài, còn FB máy trạng thái chỉ giữ phần logic trung tâm và hiển thị trạng thái. Siemens cũng ghi: chức năng máy trong từng chế độ, từng trạng thái do người dùng tự lập trình.

Lợi ích của việc tách:
- **Bảng chuyển trạng thái giống hệt nhau ở mọi máy**, không ai phải viết lại hay viết sai.
- **Người lập trình chỉ tập trung vào việc của máy**: Resetting làm gì, Execute làm gì, Stopping dừng thế nào.

![Bộ quản lý trạng thái và phần việc của từng trạng thái](../images/n1-packml-trien-khai.svg)

### Lệnh và tín hiệu SC
Cách làm việc của FB `LPMLV30_UnitModeStateManager` (Siemens):
- **Lệnh chỉ có hiệu lực khi có xác nhận.** Không có `CmdChangeRequest` thì mọi `CntrlCmd` bị bỏ qua.
- **Thoát trạng thái chờ phải có lệnh.** Ở trạng thái chờ, cần một `CntrlCmd` hợp lệ cùng `CmdChangeRequest`. Khi đó `StateChangeInProcess` lên TRUE và `StateRequested` nhận trạng thái đích.
- **Thoát trạng thái hành động bằng sườn lên của SC.** Trạng thái hành động (ví dụ Resetting) chỉ chuyển tiếp khi có sườn lên ở đầu vào `SC`.
- **SC không theo mức.** Nếu `SC` đã TRUE sẵn khi vào trạng thái hành động, FB vẫn đứng ở đó cho tới khi có một sườn lên mới.
- **SC không cần `CmdChangeRequest`.** Đang ở trạng thái hành động mà có sườn lên `SC` thì chuyển sang trạng thái chờ, dù `CmdChangeRequest` đang FALSE.
- **Lệnh sai bị bỏ qua.** Lệnh không hợp lệ ở trạng thái hiện tại bị bỏ qua và được ghi vào bộ đệm chẩn đoán của FB.
- **`StateChangeInProcess`** giữ TRUE tới khi `StateCurrent` bằng `StateRequested`.

Một lệnh có độ ưu tiên cao hơn có thể đổi đích giữa chừng. Ví dụ đang Starting (đích Execute) mà nhận lệnh Stop thì `StateRequested` đổi thành Stopped.

### Thư viện Beckhoff: một FB cho mỗi trạng thái
Tc3_PackML_V2 có FB `PML_StateMachine`:
- vào: `eMode` (chế độ), `eCommand` (kiểu `E_PMLCommand`);
- ra: `eState` (kiểu `E_PMLState`), `bError`, `nErrorId`.

Phần việc của từng trạng thái có hai cách tổ chức:
- **Các FB trạng thái** `PS_Starting`, `PS_Execute`, `PS_Stopping`, `PS_Aborting`… Mỗi FB nhận tín hiệu của ứng dụng, chứa code chạy máy và logic chuyển sang trạng thái kề bên, rồi báo về máy trạng thái.
- **Các interface** cho FB của unit (bài 3 chương 1):
  - `I_UnitState`: đủ các method `M_Aborted`, `M_Aborting`, `M_Clearing`, … `M_Execute`, … `M_StateComplete`;
  - `I_UnitStateWaiting`: chỉ các method của trạng thái chờ;
  - `I_UnitStateActing`: chỉ các method của trạng thái hành động.

### Thư viện Siemens: thêm thời gian và tên
Ngoài FB quản lý trạng thái, LPMLV30 có:
- `LPMLV30_UnitModeStateTimes`: tùy chọn, đếm thời gian (giây) của từng trạng thái trong từng chế độ, dùng cho tag quản trị (bài 3);
- `LPMLV30_GetUnitModeStateNamesAsString`: lấy tên chế độ, trạng thái dạng chuỗi để hiện lên HMI;
- giao diện kiểu BOOL (`enableBooleanInterface := TRUE`) cho người lập trình bằng LAD: mỗi chế độ, mỗi lệnh là một biến vào BOOL.

### Tự viết khi hãng không có thư viện
Cấu trúc nên giữ:
1. **Kiểu enum** trạng thái 0–17 và lệnh 0–9, đánh số đúng chuẩn, để tag trạng thái đọc ra là số chuẩn.
2. **Một FB quản lý trạng thái**: một bảng chuyển viết một lần, có ưu tiên Abort > Stop > lệnh khác, chỉ nhận lệnh khi có xác nhận, thoát trạng thái hành động bằng sườn lên của SC.
3. **Chương trình máy**: `CASE` theo trạng thái hiện tại, mỗi nhánh làm việc của trạng thái đó và đặt SC khi xong.

## Ví dụ trên máy thực tế
Phần việc của từng trạng thái cho máy đóng nắp, dùng một FB quản lý trạng thái `fbPml` (thư viện hãng hoặc tự viết). Enum `PML_STATE` đánh số như bảng ở bài 1.

```
// 1. Bộ quản lý trạng thái: lệnh từ HMI hoặc dây chuyền, SC từ phần việc
fbPml(UnitMode         := diMode,
      CntrlCmd         := diCmd,
      CmdChangeRequest := xCmdReq,
      SC               := xSC);

// 2. Phần việc của từng trạng thái
xSC := FALSE;
CASE fbPml.StateCurrent OF
PML_STATE.RESETTING:                    // về gốc, xóa lỗi, không chuyển động nguy hiểm
    fbCapHead.Home(xExecute := TRUE);
    xSC := fbCapHead.xHomed AND NOT xAnyFault;

PML_STATE.STARTING:                     // chạy băng tải vào, chờ đủ tốc độ
    fbConvIn.Start();
    xSC := fbConvIn.xAtSpeed;

PML_STATE.EXECUTE:                      // đóng nắp; đủ số chai của lô thì báo xong
    fbCapping(xEnable := TRUE);
    xSC := (udiCapped >= udiBatchSize);

PML_STATE.HOLDING, PML_STATE.SUSPENDING:
    fbCapping(xEnable := FALSE);        // dừng có kiểm soát, lưu bước đang làm
    xSC := fbCapping.xStoppedAtCycleEnd;

PML_STATE.STOPPING:
    fbConvIn.Stop();
    xSC := NOT fbConvIn.xRunning;

PML_STATE.ABORTING:                     // dừng nhanh, ngắt cấp điện chấp hành
    fbConvIn.Stop();
    fbCapHead.Disable();
    xSC := TRUE;
END_CASE

// SC chỉ được lên sau ít nhất một chu kỳ ở trạng thái mới, để luôn có sườn lên
xSC        := xSC AND (fbPml.StateCurrent = eLastState);
eLastState := fbPml.StateCurrent;

// 3. Tự sinh lệnh Suspend khi dây chuyền tắc (máy sau đầy)
xBlocked := iOutletFull;
```

Phân tích:
- **Không có dòng nào viết bảng chuyển trạng thái** trong chương trình máy: việc đó nằm trong `fbPml`.
- **Mỗi nhánh `CASE` là một trạng thái hành động**: làm việc của nó và báo `xSC` khi xong. Trạng thái chờ như Idle, Held, Stopped không cần code chuyển trạng thái, chỉ giữ máy yên.
- **`xSC` luôn có sườn lên.** FB Siemens chỉ bắt sườn lên của SC. Nhờ hai dòng cuối, ở chu kỳ đầu tiên của trạng thái mới `xSC` luôn bằng FALSE, nên dù việc của trạng thái xong ngay thì vẫn có một sườn lên.
- **Holding và Suspending dùng chung code dừng**, nhưng là hai trạng thái khác nhau, nên tag quản trị vẫn phân biệt được lý do dừng (bên trong hay bên ngoài).
- Các FB thiết bị (`fbConvIn`, `fbCapHead`…) là các module ở chương 2, còn `fbPml` là phần unit.

## Lưu ý theo hãng
- **Siemens:** thư viện LPMLV30 V3.0 cho SIMATIC (STEP 7), FB chính là `LPMLV30_UnitModeStateManager` (FB 30100).
- **Beckhoff:** thư viện Tc3_PackML_V2 (TwinCAT 3), FB chính là `PML_StateMachine`; ví dụ dùng thư viện có trong manual.
- **Omron, Inovance:** không có trong các nguồn của khóa; tự viết theo cấu trúc ở trên. Với PLC lập trình bằng CODESYS (dòng AM600, AM400 của Inovance dùng InoProShop, nền CODESYS), phần việc của từng trạng thái có thể viết thành method của FB unit theo kiểu `I_UnitState` của Beckhoff.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
