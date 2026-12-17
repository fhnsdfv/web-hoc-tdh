---
title: "Nội suy cung tròn và nối nhiều đoạn đường"
sources: [omron-w507-nj-nx-motion, ad-motion-handbook, omron-w508-nj-nx-motion-instructions]
terms: [circular-interpolation, axes-group, buffer-mode, blending]
verified: false
---

## Mục tiêu bài học
- Biết ba cách khai báo cung tròn: điểm đi qua, tâm, bán kính.
- Nối nhiều đoạn thẳng và cung thành một đường liền.
- Hiểu tác dụng của Transition Mode ở góc.

## Lý thuyết

### Nội suy cung tròn
AutomationDirect: nội suy cung tròn (và xoắn ốc) cũng là chạy nhiều trục hài hòa, nhưng để vẽ **đường cong** trong 2D hoặc 3D.

Trên Omron NJ/NX (W507), nội suy cung tròn chạy **2 trục** trên một mặt phẳng; chọn chiều **CW** (thuận kim đồng hồ) hoặc **CCW** (ngược). Biến vào **CircMode** chọn cách khai báo cung:

| CircMode | Khai báo | Ghi chú |
|---|---|---|
| **Border point** | Một điểm **trên cung** (giữa điểm đầu và cuối) + điểm cuối | Ba điểm xác định duy nhất một cung |
| **Center** | **Tâm** + điểm cuối | Điểm đầu và cuối phải cách tâm bằng nhau |
| **Radius** | **Bán kính** + điểm cuối | Cùng bán kính và chiều quay vẫn có hai cung; Omron: bán kính **dương** → cung ngắn, **âm** → cung dài (W508) |

![Ba cách khai báo cung tròn](../images/n2-cung-tron.svg)

Với kiểu **Center**, nếu khoảng cách đầu–tâm khác cuối–tâm (ví dụ do làm tròn số khi tính tọa độ), tham số nhóm trục **Correction Allowance Ratio** cho phép bù sai lệch này trong một khoảng tính theo % bán kính (đặt từ 0,1 %; đặt 0 thì không kiểm).

Điều kiện: trục dùng nội suy cung phải ở **Linear Mode** (không phải Rotary Mode), nếu không sẽ báo lỗi lệnh.

### Nối nhiều đoạn thành một đường
Dùng Buffer Mode (chương 1) cho lệnh nhóm trục để chạy chuỗi đoạn thẳng và cung liền nhau (W507):
- Mỗi nhóm trục có **8 ô**: 1 cho lệnh đang chạy + **7** ô đệm. Đệm lệnh thứ 8 → lỗi lệnh.
- Không nối lệnh đơn trục với lệnh nhóm trục và ngược lại.
- **Blending:** đi qua điểm nối không dừng; tốc độ chuyển tiếp chọn Low, Previous, Next, High như đơn trục. Nhóm trục giữ **tốc độ nội suy liên tục** giữa hai lệnh.
- Không nối bằng lệnh có quãng 0: tốc độ từng trục khi đó không liên tục.

### Transition Mode: giảm sốc ở góc
Khi đường đổi hướng đột ngột ở điểm nối (góc vuông giữa hai đoạn thẳng), tốc độ nội suy liên tục nhưng tốc độ **từng trục** có thể nhảy, gây sốc cho máy và phôi. Biến vào **TransitionMode** chọn cách xử lý:
- **0 – Transition disabled** (`_mcTMNone`, mặc định): không xử lý; chạy nhanh nhất nhưng không giảm sốc.
- **10 – Superimpose Corners** (`_mcTMCornerSuperimposed`): chồng phần giảm tốc của lệnh đang chạy lên phần tăng tốc của lệnh kế; giữ được tốc độ dài trên đường nội suy không đổi. Số 10 là của riêng Omron; PLCopen định nghĩa số 0 đến 9.

### Chạy theo quỹ đạo tự tính
Nếu đường đi không phải đoạn thẳng hay cung (ví dụ đường cong tự tính), Omron có **MC_GroupSyncMoveAbsolute**: mỗi chu kỳ chương trình đưa vị trí tuyệt đối mới cho các trục trong nhóm.

## Ví dụ trên máy thực tế
**Máy phết keo viền chữ nhật bo góc R10 trên tấm 200 × 100 mm:**
- Đường gồm 4 đoạn thẳng và 4 cung 90° → 8 lệnh, vừa đủ 1 lệnh đang chạy + 7 lệnh đệm. Đường dài hơn thì chương trình nạp lệnh **cuốn chiếu**: mỗi khi một lệnh xong thì nạp thêm lệnh kế.
- Đoạn thẳng: MC_MoveLinearAbsolute. Cung: nội suy cung kiểu Center, tâm là tâm góc bo.
- Tất cả nối bằng Blending (tốc độ chuyển tiếp như nhau) để tốc độ keo đều, không dồn keo ở góc như khi dừng.
- Bật van keo khi nhóm vào Moving, tắt khi lệnh cuối Done.

## Lưu ý theo hãng
- Lệnh cung tròn trên Omron là **MC_MoveCircular2D** (W508): `CircAxes` chọn hai trục, `CircMode` = `_mcBorder`, `_mcCenter` hoặc `_mcRadius`, `AuxPoint` là điểm đi qua, tâm hoặc bán kính (bán kính đặt ở phần tử đầu), `EndPoint` là điểm cuối, `PathChoice` = `_mcCW` hoặc `_mcCCW`.
- Giới hạn 7 lệnh đệm, Transition Mode số 10, Correction Allowance Ratio là của Omron NJ/NX (W507). Hãng khác có số ô đệm và kiểu chuyển tiếp riêng.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
