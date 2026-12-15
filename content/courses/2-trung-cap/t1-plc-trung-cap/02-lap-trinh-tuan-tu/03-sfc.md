---
title: "Lập trình bằng SFC"
sources: [wiki-sfc, codesys-sfc-help, inovance-h5u-guide]
terms: [sequential-function-chart, sfc-step, sfc-transition, sfc-action]
verified: false
---

## Mục tiêu bài học
- Đọc được sơ đồ SFC: bước, chuyển tiếp, action, nhánh.
- Hiểu các qualifier N, S, R, L, D, P.
- Biết khi nào dùng nhánh song song, nhánh lựa chọn.

## Lý thuyết

### SFC là gì
SFC dựa trên GRAFCET, dùng để lập trình quá trình chia được thành các bước.
- **Bước** (step); **bước đầu** (initial step) do người lập trình chỉ định, là bước active khi bắt đầu.
- **Chuyển tiếp** (transition): gạch ngang giữa hai bước, gắn một điều kiện.
- **Action:** việc làm khi bước active.

Quy tắc chạy (Wikipedia): bước dưới active khi **mọi** bước phía trên nó active và điều kiện chuyển đúng. Khi chuyển tiếp được vượt qua, các bước trên tắt cùng lúc, rồi các bước dưới bật cùng lúc.

![SFC trạm ép chốt: bước, chuyển tiếp, action và qualifier](../images/t1-sfc.svg)

### Action của bước trong CODESYS
CODESYS cho mỗi bước ba loại action:
- **Entry action:** chạy **một lần** khi bước vừa active.
- **Active action:** chạy mỗi chu kỳ khi bước active.
- **Exit action:** chạy **một lần** trước khi bước tắt.

### Qualifier của action IEC
| Qualifier | Ý nghĩa |
|---|---|
| **N** | Chạy suốt thời gian bước active |
| **S** | Đặt: chạy từ khi bước active, **vẫn chạy sau khi bước tắt**, tới khi bị R |
| **R** | Xóa action đã đặt bằng S, SD, DS, SL |
| **L** | Chạy khi bước active nhưng tối đa trong thời gian đặt |
| **D** | Chạy sau khi bước active đủ thời gian trễ, tới khi bước tắt |
| **P** | Xung: CODESYS ghi chạy đúng hai lần, khi bước active và khi bước tắt |
| **SD, DS, SL** | Kết hợp đặt với trễ hoặc giới hạn thời gian |

Action N tắt ngay khi bước tắt. Muốn giữ xi lanh qua nhiều bước, dùng S ở bước đầu và R ở bước cuối.

### Nhánh lựa chọn và nhánh song song
- **Nhánh lựa chọn** (alternative): vẽ bằng nét đơn; chỉ đi **một** trong các nhánh tùy điều kiện. Ví dụ: phôi đạt đi nhánh xếp hàng, phôi lỗi đi nhánh loại bỏ.
- **Nhánh song song** (parallel): vẽ bằng nét đôi; **các nhánh chạy cùng lúc**, gặp nhau ở nét đôi phía dưới và chỉ đi tiếp khi mọi nhánh xong. Ví dụ: hai cụm cấp phôi và kẹp chạy đồng thời.
- **Nhảy** (jump): chuyển về một bước khác, thường về bước đầu để lặp chu trình.

### Ưu, nhược
- **Ưu:** thấy ngay máy đang ở bước nào khi theo dõi online; nhánh song song biểu diễn rõ.
- **Nhược:** không phải PLC nào cũng có; logic chi tiết trong action, transition vẫn viết bằng LD hoặc ST.

## Ví dụ trên máy thực tế
**Trạm ép chốt bằng SFC:**
- Bước 1 Kẹp: action `Clamp` qualifier **S**; chuyển tiếp: `ClampEnd`.
- Bước 2 Ép: action `PressDown` qualifier **N**; chuyển tiếp: `PressEnd`.
- Bước 3 Nhả ép: không action (van đơn tự về); chuyển tiếp: `PressOrg`.
- Bước 4 Nhả kẹp: action `Clamp` qualifier **R**, entry action tăng bộ đếm; chuyển tiếp: `ClampOrg`, nhảy về bước đầu.

## Lưu ý theo hãng
- **Inovance H5U:** hỗ trợ SFC (H5U user guide).
- **Omron NJ/NX:** không có SFC; dùng CASE trong ST (bài 2.2).
- Cách vẽ, cách khai báo action, qualifier hỗ trợ khác nhau theo phần mềm; bảng qualifier ở trên lấy theo CODESYS.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
