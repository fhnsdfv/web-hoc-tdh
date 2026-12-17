---
title: "Tỉ số bánh răng điện tử và đơn vị lệnh"
sources: [omron-w507-nj-nx-motion, abb-e530-pti-guide, inovance-h5u-app-guidance]
terms: [electronic-gear-ratio, command-unit, pulses-per-revolution, ball-screw, absolute-encoder]
verified: false
---

## Mục tiêu bài học
- Hiểu tỉ số bánh răng điện tử dùng để làm gì.
- Đặt được thông số để chương trình ra lệnh theo mm hoặc độ.
- Biết tỉ số bánh răng điện tử đặt ở đâu với servo xung và servo EtherCAT.

## Lý thuyết

### Vấn đề
Encoder servo có rất nhiều đơn vị mỗi vòng (Omron 1S: 8 388 608). Người lập trình lại muốn ra lệnh theo **đơn vị của máy**: "đi tới 100,5 mm", "quay tới 90°". Cần một hệ số đổi giữa **đơn vị lệnh** và **xung động cơ**: đó là **tỉ số bánh răng điện tử**.

### Servo EtherCAT: đặt trong PLC
Omron W507 dùng các thông số trục:

| Thông số | Ý nghĩa |
|---|---|
| Unit of Display | Đơn vị lệnh: mm, độ, xung… |
| Command Pulse Count Per Motor Rotation | Số xung lệnh mỗi vòng động cơ; đặt bằng độ phân giải encoder |
| Work Travel Distance Per Rotation | Quãng đường tải đi được mỗi vòng **trục ra của cơ cấu** (ví dụ bước vít me) |
| Work Gear Ratio / Motor Gear Ratio | Tỉ số hộp số: trục tải quay *Work* vòng khi động cơ quay *Motor* vòng |

Công thức trong W507:

```
Tỉ số bánh răng điện tử (xung / đơn vị lệnh)
  = (Số xung mỗi vòng động cơ × Motor Gear Ratio)
    / (Quãng đường mỗi vòng × Work Gear Ratio)
```

![Từ đơn vị lệnh (mm) qua tỉ số bánh răng điện tử thành xung động cơ](../images/t2-ti-so-dien-tu.svg)

**Ví dụ trong W507:** servo 1S 23 bit, hộp số 3/5 (động cơ quay 5 vòng thì vít me quay 3 vòng), vít me bước 10 mm.
- Command Pulse Count Per Motor Rotation = 8 388 608
- Work Travel Distance Per Rotation = 10
- Work Gear Ratio = 3, Motor Gear Ratio = 5
- Đơn vị lệnh là 1 mm: muốn đi tới 100,5 mm thì đặt `Position := 100.5` cho MC_MoveAbsolute.

Kiểm tra: động cơ 5 vòng = 5 × 8 388 608 xung → vít me 3 vòng = 30 mm → 1 mm ứng với khoảng 1 398 101 xung.

### Bàn xoay: chế độ quay vòng
Với bàn xoay, W507 dùng **Count Mode = Rotary**, đặt dải vị trí từ Modulo minimum tới Modulo maximum (ví dụ 0–360). Khi đó quãng đường mỗi vòng tự lấy bằng (Modulo maximum − Modulo minimum). Ví dụ W507: bàn xoay qua hộp số 3/5, đơn vị lệnh là độ; Work Gear Ratio = 3, Motor Gear Ratio = 5.

### Servo xung: đặt trên driver
Với servo điều khiển bằng xung, tỉ số bánh răng điện tử đặt trên **driver**: quy định bao nhiêu xung từ PLC thì động cơ quay một vòng.
- ABB e530: thông số P04.14 "số xung vào mỗi vòng". Nếu P04.14 khác 0 thì tỉ số = P04.14 / độ phân giải encoder; nếu bằng 0 thì dùng cặp tử số, mẫu số P04.15 / P04.16.
- App note khuyên đặt P04.14 bằng đúng số xung mỗi vòng đã khai báo cho trục ở phía PLC, để hai bên khớp nhau.

Phía PLC lại có thông số trục đổi đơn vị lệnh (mm) ra số xung phát. Hai phía phải cùng "hiểu" một vòng động cơ là bao nhiêu xung.

## Ví dụ trên máy thực tế
**Trục X, servo xung, vít me 5 mm, nối trực tiếp:**
- Driver: 5000 xung/vòng.
- PLC: 5000 xung ứng với 5 mm → 1000 xung/mm → mỗi xung 0,001 mm.
- Lệnh "đi 120,000 mm" → PLC phát 120 000 xung.

Nếu đặt nhầm driver 10 000 xung/vòng mà PLC vẫn tính 5000: trục chỉ đi **nửa quãng đường**. Lỗi kiểu này kiểm bằng cách JOG một quãng đã biết rồi đo thực tế.

## Lưu ý theo hãng
- **Omron NJ/NX:** thông số đổi đơn vị trong Axis Parameters, mục Unit Conversion Settings (W507 5-2-3). Vị trí lệnh sau khi đổi ra xung vượt dải cho phép thì lệnh báo lỗi.
- **Driver xung:** tên và số hiệu thông số khác nhau theo hãng (e530: P04.14–P04.16); tra manual driver đang dùng.
- **Inovance H5U:** cấu hình trục có số xung mỗi vòng (`dPulsePreCycle`), quãng bàn máy mỗi vòng (`fDistancePreCycle`), tử số và mẫu số tỉ số (`dNumerator`, `dDenominator`). Đổi khi chạy bằng MC_SetAxisConfigPara (ParameterIndex 100), chỉ khi trục Disabled; đổi xong nên về gốc lại vì vị trí có thể nhảy (H5U Application Guidance).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
