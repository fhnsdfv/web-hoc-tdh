---
title: "Counter"
sources: [omron-w483-cp1e-instructions, omron-w480-cp1e-software]
terms: [counter, set-value, present-value, completion-flag, first-cycle-flag, retentive, rising-edge]
verified: false
---

## Mục tiêu bài học
- Hiểu counter CNT của Omron: đầu vào đếm, đầu vào reset, cờ hoàn thành.
- Biết counter giữ giá trị khi mất điện và cách bắt đầu lại từ đầu khi cần.
- Dùng counter đếm sản phẩm, đếm số lần thao tác.

## Lý thuyết

### CNT của Omron CP1E
Theo manual W483, `CNT` là **counter đếm lùi**, có **hai đầu vào**:
- **đầu vào đếm:** mỗi lần chuyển **OFF → ON**, giá trị hiện tại (PV) giảm 1;
- **đầu vào reset:** ON thì counter bị reset (PV về giá trị đặt SV, cờ hoàn thành OFF), và đầu vào đếm bị bỏ qua.

Khi PV về **0**, cờ hoàn thành (bit `C`, ví dụ `C0`) ON. Sau đó counter dừng; muốn đếm lại phải reset bằng đầu vào reset hoặc lệnh `CNR`.

| Toán hạng | Giá trị |
|---|---|
| N – số counter | 0 đến 255 |
| S – giá trị đặt (CNT, BCD) | `#0000` đến `#9999` (0 đến 9 999) |
| S – giá trị đặt (CNTX, nhị phân) | 0 đến 65 535 |

Counter chỉ đếm ở **sườn lên** của đầu vào đếm, nên không đếm trùng khi tín hiệu còn ON qua nhiều chu kỳ.

![Counter CNT: mỗi sườn lên giảm PV 1; PV về 0 thì cờ hoàn thành ON; reset đưa PV về SV](../images/c3-counter.svg)

### Counter giữ giá trị khi mất điện
Manual W483 nhấn mạnh: giá trị hiện tại của counter được **giữ qua lần mất điện**. Theo W480:
- khi đổi chế độ, giá trị và cờ counter cũng được giữ;
- nhưng không có pin thì giá trị counter có thể mất ổn định sau mất điện. Pin CP1W-BAT01 chỉ lắp được cho CPU loại N/NA; CPU loại E **không** lắp được pin, nên đừng dựa vào counter để nhớ số đếm qua mất điện trên CPU loại E.

Nếu muốn counter **bắt đầu lại từ SV** mỗi lần cấp điện, manual gợi ý OR thêm **cờ chu kỳ đầu** `A200.11` vào đầu vào reset. Cờ này chỉ ON trong chu kỳ đầu tiên sau khi PLC bắt đầu chạy.

### Counter khác
- `CNTR`: counter **đếm lên và xuống** (có đầu vào cộng, trừ và reset).
- `CNR`: reset một dải timer hoặc counter.

## Ví dụ trên máy thực tế
**Đóng thùng 12 hộp:**
- Cảm biến hộp `0.03` → đầu vào đếm của `CNT 0 #0012`.
- Khi đủ 12 hộp, `C0` ON → dừng băng tải, bật đèn "đủ thùng".
- Người vận hành thay thùng, nhấn nút "Thùng mới" `0.04` → đầu vào reset của `CNT 0`.

**Nên reset bằng gì:** nối cả `0.04` và `A200.11` (song song) vào đầu vào reset nếu muốn mỗi lần bật máy đều bắt đầu thùng mới. Nếu muốn **nhớ** số hộp đang đóng dở qua lần mất điện, **không** nối `A200.11`, và kiểm tra pin của CPU.

**Đếm sản phẩm cả ca (lớn hơn 9 999):** dùng `CNTX` (đến 65 535) hoặc lệnh cộng vào một word vùng D.

## Lưu ý theo hãng
- **Omron CP1E:** 256 counter C0–C255; CNT đếm lùi, CNTR đếm lên xuống; giá trị counter giữ qua mất điện chỉ khi CPU loại N/NA có lắp pin; CPU loại E không lắp được pin (W480).
- **IEC 61131-3:** có các khối counter CTU (đếm lên), CTD (đếm xuống), CTUD (lên xuống), học ở khóa T1.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
