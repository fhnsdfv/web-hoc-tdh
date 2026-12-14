---
title: "Timer"
sources: [omron-w483-cp1e-instructions, kuphaldt-lia, omron-w480-cp1e-software]
terms: [timer, on-delay, off-delay, set-value, present-value, completion-flag, retentive]
verified: false
---

## Mục tiêu bài học
- Hiểu cách timer của Omron hoạt động: giá trị đặt, giá trị hiện tại, cờ hoàn thành.
- Đặt đúng giá trị cho TIM (đơn vị 0,1 s, dạng BCD) và TIMH.
- Dựng được mạch trễ khi có điện và trễ khi mất điện bằng timer.

## Lý thuyết

### Timer thay rơ-le thời gian
Rơ-le thời gian của khóa C1 được thay bằng lệnh timer trong PLC. Một timer có:
- **giá trị đặt (SV):** thời gian cần đếm;
- **giá trị hiện tại (PV):** thời gian còn lại hoặc đã đếm;
- **cờ hoàn thành:** bit ON khi đếm xong; dùng cờ này làm tiếp điểm ở các nhánh khác (viết bằng số timer, ví dụ `T0`).

### TIM của Omron CP1E
Theo manual W483, `TIM` là **timer đếm lùi**, đơn vị **0,1 s**:

| Toán hạng | Giá trị |
|---|---|
| N – số timer | 0 đến 255 |
| S – giá trị đặt (TIM, dạng BCD) | `#0000` đến `#9999`, tức 0 đến 999,9 s |
| S – giá trị đặt (TIMX, dạng nhị phân) | `&0` đến `&65535` |

Hoạt động:
- **Đầu vào timer OFF:** timer bị reset; PV trở về SV, cờ hoàn thành OFF.
- **Đầu vào chuyển OFF → ON:** PV bắt đầu giảm dần.
- **PV về 0:** cờ hoàn thành ON.
- **Sau khi đếm xong:** PV và cờ giữ nguyên. Muốn đếm lại phải tắt đầu vào rồi bật lại.
- **Đầu vào tắt giữa chừng:** timer reset, lần sau đếm lại từ đầu.

Như vậy `TIM` hoạt động như rơ-le **trễ khi có điện** (on-delay): đầu vào phải ON **liên tục** đủ thời gian đặt thì cờ mới ON.

![Timer TIM: đầu vào, giá trị hiện tại giảm từ SV về 0, cờ hoàn thành](../images/c3-timer.svg)

### Các timer khác
| Lệnh | Đơn vị | Ghi chú |
|---|---|---|
| `TIM` / `TIMX` | 0,1 s | Đếm lùi, timer thông dụng |
| `TIMH` / `TIMHX` | 10 ms | Đếm lùi, cho thời gian ngắn cần chính xác hơn |
| `TMHH` / `TMHHX` | 1 ms | Đếm lùi |
| `TTIM` / `TTIMX` | 0,1 s | **Cộng dồn**, đếm lên: đầu vào tắt thì giữ giá trị, bật lại thì đếm tiếp |
| `TIML` / `TIMLX` | 0,1 s | Timer dài |

Kuphaldt gọi kiểu timer giữ giá trị khi đầu vào mất là **có nhớ** (retentive), như `TTIM`. Timer thường như `TIM` là **không nhớ**.

Theo W480, khi đổi chế độ (ví dụ RUN sang PROGRAM), giá trị hiện tại và cờ của timer **bị xóa**.

### Trễ khi mất điện bằng TIM
`TIM` chỉ trễ khi có điện. Muốn trễ khi mất điện (off-delay), đảo điều kiện:
- đầu vào timer là **tiếp điểm thường đóng** của tín hiệu gốc: tín hiệu gốc tắt thì timer bắt đầu đếm;
- đầu ra = tín hiệu gốc **HOẶC** (timer đang đếm, tức cờ hoàn thành chưa ON).

Ví dụ ở chương 5 dùng cách này cho quạt chạy thêm sau khi máy dừng.

## Ví dụ trên máy thực tế
**Còi báo 3 s trước khi băng tải chạy:**
- Nhấn Start → bit `W0.00` (lệnh chạy) ON và tự giữ.
- `W0.00` làm đầu vào `TIM 0 #0030` (3,0 s).
- Còi `100.01` = `W0.00` VÀ KHÔNG `T0`: kêu trong 3 s đầu.
- Contactor băng tải `100.00` = `W0.00` VÀ `T0`: chạy sau 3 s.

Giá trị `#0030` là BCD: 30 × 0,1 s = 3,0 s. Viết nhầm thành `&30` cho `TIM` (lệnh BCD) sẽ là lỗi; manual ghi cờ lỗi bật khi đang ở chế độ BCD mà S không phải số BCD.

## Lưu ý theo hãng
- **Omron CP1E:** 256 timer T0–T255. TIM dùng BCD, TIMX dùng nhị phân; chọn đúng loại theo cài đặt của dự án.
- **IEC 61131-3 và nhiều hãng khác:** dùng khối TON (trễ khi có điện), TOF (trễ khi mất điện), TP (xung), với thời gian kiểu TIME (ví dụ `T#3s`). Cách viết khác nhưng ý nghĩa tương tự (khóa T1).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
