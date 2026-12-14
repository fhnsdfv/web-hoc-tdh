---
title: "Mạch trễ thời gian và đếm sản phẩm"
sources: [omron-w483-cp1e-instructions, kuphaldt-lia]
terms: [timer, counter, on-delay, off-delay, completion-flag, rising-edge]
verified: false
---

## Mục tiêu bài học
- Viết được mạch trễ khi có điện và trễ khi mất điện bằng TIM.
- Viết được mạch đếm sản phẩm có reset bằng CNT.
- Kết hợp timer, counter với mạch tự giữ.

## Lý thuyết

### Trễ khi có điện: còi báo trước khi chạy
`TIM` của Omron là timer trễ khi có điện (chương 4): đầu vào phải ON liên tục đủ thời gian đặt thì cờ mới ON.

```
LD   W0.00         ; lệnh chạy (đã tự giữ ở nhánh trước)
TIM  0  #0030      ; 3,0 s
LD   W0.00
AND NOT T0
OUT  100.01        ; còi: kêu trong 3 s đầu
LD   W0.00
AND  T0
OUT  100.00        ; băng tải: chạy sau 3 s
```

### Trễ khi mất điện: quạt chạy thêm
Yêu cầu: quạt chạy khi máy chạy và chạy thêm 60 s sau khi máy dừng.

```
LD NOT 100.00      ; máy đã dừng
TIM  1  #0600      ; 60,0 s
LD   100.00        ; máy đang chạy
OR NOT T1          ; hoặc timer chưa đếm xong
OUT  100.04        ; quạt
```

- Máy chạy: timer bị reset (đầu vào OFF), `T1` OFF → `NOT T1` đóng → quạt chạy.
- Máy dừng: timer bắt đầu đếm; trong 60 s `T1` vẫn OFF nên quạt vẫn chạy; hết 60 s `T1` ON → quạt tắt.

Chú ý: lúc PLC vừa chạy mà máy chưa chạy, timer cũng đếm 60 s và quạt chạy 60 s đầu. Nếu không muốn vậy, thêm điều kiện "máy đã từng chạy" (một bit SET khi máy chạy).

![Ladder trễ khi có điện (còi trước khi chạy) và trễ khi mất điện (quạt chạy thêm)](../images/c3-tre-thoi-gian.svg)

### Đếm sản phẩm
```
LD   0.03          ; cảm biến hộp → đầu vào đếm
LD   0.04          ; nút "thùng mới" → đầu vào reset
OR   A200.11       ; cờ chu kỳ đầu: mỗi lần chạy PLC bắt đầu thùng mới
CNT  0  #0012      ; 12 hộp
LD   C0
OUT  100.05        ; đèn "đủ thùng"
```

Counter chỉ đếm ở sườn lên của đầu vào đếm, nên một hộp đi qua chậm cũng chỉ được đếm một lần. Đèn "đủ thùng" cũng có thể dùng làm điều kiện dừng băng tải (nối tiếp tiếp điểm thường đóng `C0` vào nhánh băng tải).

## Ví dụ trên máy thực tế
**Băng tải đếm 12 hộp rồi dừng, chờ thay thùng:**
1. Nhánh băng tải: `W0.00` (lệnh chạy tự giữ) VÀ KHÔNG `C0` → `100.00`.
2. Đủ 12 hộp, `C0` ON → băng tải dừng, đèn sáng.
3. Thay thùng, nhấn "thùng mới" → counter reset, `C0` OFF → băng tải chạy tiếp (nếu lệnh chạy vẫn còn).

**Vì sao hộp bị đếm thiếu:** xem lại chu kỳ quét và bộ lọc đầu vào (chương 1). Hộp qua quá nhanh thì tín hiệu ngắn hơn thời gian lọc cộng chu kỳ quét.

## Lưu ý theo hãng
- **Omron CP1E:** viết đầu vào đếm trước, đầu vào reset sau, rồi đến lệnh `CNT` (ở dạng mã lệnh). Trong ladder, CNT vẽ thành một khối có hai đầu vào.
- Cờ chu kỳ đầu `A200.11` là của Omron; hãng khác có cờ tương đương với địa chỉ khác.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
