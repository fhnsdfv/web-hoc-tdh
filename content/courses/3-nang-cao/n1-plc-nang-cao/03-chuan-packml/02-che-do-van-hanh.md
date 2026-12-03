---
title: "Chế độ vận hành và quản lý chế độ"
sources: [opc-30050-packml, siemens-lpml-v30, beckhoff-tc3-packml-v2]
terms: [operating-mode, machine-state, packml, production-line]
verified: false
---

## Mục tiêu bài học
- Nắm các chế độ vận hành chuẩn của PackML và chế độ do người dùng định nghĩa.
- Hiểu quan hệ giữa chế độ và tập trạng thái của nó.
- Biết khi nào được đổi chế độ, và cấu hình chế độ trên thư viện Siemens, Beckhoff.

## Lý thuyết

### Chế độ là một tập con trạng thái
Theo OPC 30050, một chế độ (unit mode) là một tập con có thứ tự các trạng thái và lệnh, quyết định cách unit làm việc. Ví dụ:
- chế độ sản xuất dùng khi máy đang làm ra sản phẩm;
- chế độ bằng tay có thể dùng khi điều khiển máy bằng tay để tìm lỗi.

Máy có những trạng thái nào là tùy chế độ. Chế độ sản xuất có Suspended (máy ngưng vì sự kiện bên ngoài), nhưng chế độ bảo trì không có Suspended, cũng không có Complete.

### Các chế độ chuẩn

| Số | Chế độ | Dùng để |
|---|---|---|
| 0 | Invalid | Không hợp lệ |
| 1 | Production (sản xuất) | Sản xuất thường ngày. Máy chạy theo lệnh của người vận hành hoặc của hệ thống cấp trên |
| 2 | Maintenance (bảo trì) | Người có quyền chạy riêng một máy, độc lập với các máy khác trên dây chuyền: tìm lỗi, chạy thử, thử cải tiến. Có thể cho chỉnh tốc độ máy |
| 3 | Manual (bằng tay) | Điều khiển trực tiếp từng bộ phận của máy, trong giới hạn cơ khí cho phép: chạy thử từng biến tần, servo; kiểm tra các trục đồng bộ sau khi sửa tham số |
| 4–31 | Chế độ người dùng | Theo yêu cầu riêng của máy, ví dụ chế độ vệ sinh |

Bảng theo thư viện LPMLV30 của Siemens; số 4 đến 31 là `UserMode01` đến `UserMode28`.

### Chế độ sản xuất là tập lớn nhất
Siemens mô tả quan hệ giữa các chế độ như sau:
- Máy trạng thái của Manual, Maintenance và các chế độ người dùng thường là **tập con** của máy trạng thái chế độ Production.
- Chế độ nào dùng những trạng thái nào **không được chuẩn hóa**; người dùng tự quy định.
- Mô hình của chế độ Production là **tập lớn nhất**: được bớt, không nên thêm. Khi bớt, các trạng thái không dùng được đi thẳng qua hoặc bỏ qua.

![Mỗi chế độ là một tập con trạng thái; chỉ đổi chế độ ở trạng thái chờ có trong cả hai chế độ](../images/n1-packml-che-do.svg)

### Khi nào được đổi chế độ
- **Chỉ ở trạng thái chờ:** Stopped, Idle, Suspended, Aborted, Held, Complete.
- **Trạng thái chờ đó phải có trong chế độ mới.** Ví dụ máy đang Suspended ở chế độ Production thì không chuyển sang Maintenance được, vì Maintenance không có Suspended.
- **Không đổi khi đang ở trạng thái hành động** như Execute, Starting hay Stopping.

Lý do: trạng thái chờ là lúc máy đứng yên và ổn định. Đổi chế độ giữa một thao tác thì phần còn lại của thao tác không biết phải theo luật của chế độ nào.

PackML cũng quy định cách đổi chế độ và cách hiển thị chế độ hiện tại qua các tag chuẩn (bài 3): yêu cầu chế độ mới, xác nhận yêu cầu, và đọc chế độ đang chạy.

## Ví dụ trên máy thực tế
Máy dán nhãn cần ba chế độ chuẩn và một chế độ vệ sinh. Bảng thiết kế (ví dụ):

| Chế độ | Trạng thái dùng | Cho đổi chế độ ở | Ghi chú |
|---|---|---|---|
| Production (1) | Đủ 17 trạng thái | Stopped, Idle, Aborted | Tốc độ theo dây chuyền |
| Maintenance (2) | Bỏ Suspending, Suspended, Unsuspending, Completing, Complete | Stopped, Idle | Cho chỉnh tốc độ, chạy riêng máy |
| Manual (3) | Chỉ Stopped, Resetting, Idle, Starting, Execute, Stopping, Aborting, Aborted, Clearing | Stopped | Execute = cho phép nhấn giữ từng nút JOG |
| Vệ sinh (4) | Như Manual | Stopped | Execute = chạy chương trình rửa băng tải |

Đọc bảng:
- Máy đang dán nhãn ở Production, người vận hành muốn chuyển sang Manual để chỉnh đầu dán: nhấn Stop, chờ máy về Stopped, chọn Manual.
- Đang Held vì hết cuộn nhãn: không chuyển chế độ được, vì Held không nằm trong danh sách "cho đổi chế độ". Phải Unhold hoặc Stop trước.

## Lưu ý theo hãng
- **Siemens LPMLV30:**
  - Có thể đổi số chế độ bằng hằng số `LPMLV30_MODES_UPPER_LIM` (khi đó phải đổi số biến vào tương ứng).
  - Hàm `LPMLV30_ConfigureDisabledUnitModes` cấu hình chế độ bị tắt, `LPMLV30_ConfigureDisabledStates` cấu hình trạng thái bị tắt.
- **Beckhoff Tc3_PackML_V2:**
  - Có sẵn ba mô hình chế độ: `ePMLProtUnitMode_Production`, `ePMLProtUnitMode_Maintenance`, `ePMLProtUnitMode_Manual`.
  - FB `PML_UnitModeConfig` tạo thêm chế độ: đặt số, tên, tắt từng trạng thái bằng các biến `bDisable…` (ví dụ `bDisableSuspended`), và chọn trạng thái được đổi chế độ bằng các biến `bEnableUnitModeChange…` (ví dụ `bEnableUnitModeChangeStopped`).
  - Logic chuyển giữa các chế độ do ứng dụng quyết định; FB `PML_UnitModeManager` mô tả các trạng thái cho phép đổi chế độ của ba mô hình có sẵn.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
