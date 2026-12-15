---
title: "Đọc hiểu chương trình gắp – đặt"
sources: [abb-rapid-reference, ur-script-manual, controlcom-robot-plc-handshake]
terms: [linear-motion, ptp-motion, stop-point, handshake, robot-target]
verified: false
---

## Mục tiêu bài học
- Đọc được cấu trúc một chương trình gắp – đặt.
- Hiểu lệnh chờ tín hiệu và lệnh đặt tín hiệu.
- Biết thêm thời gian chờ tối đa để robot không treo.

## Lý thuyết

### Lệnh I/O trong RAPID
- **`WaitDI tín_hiệu, giá_trị`**: chờ tới khi đầu vào số bằng giá trị đó. Có tùy chọn `\MaxTime` đặt thời gian chờ tối đa.
- **`SetDO tín_hiệu, giá_trị`**: đặt giá trị một đầu ra số.

### Chương trình mẫu (RAPID, minh họa)
```
PROC PickPlace()
  ! 1. Chờ PLC báo có phôi
  WaitDI diPartReady, 1 \MaxTime:=10;
  ! 2. Gắp
  MoveJ pPickApp, v1000, z50, tGripper \WObj:=wobjFixture;
  MoveL pPick,    v200,  fine, tGripper \WObj:=wobjFixture;
  SetDO doGripClose, 1;
  WaitDI diGripClosed, 1 \MaxTime:=2;
  MoveL pPickApp, v500,  z10, tGripper \WObj:=wobjFixture;
  ! 3. Đặt
  MoveJ pPlaceApp, v1000, z50, tGripper \WObj:=wobjBox;
  MoveL pPlace,    v200,  fine, tGripper \WObj:=wobjBox;
  SetDO doGripClose, 0;
  WaitDI diGripOpen, 1 \MaxTime:=2;
  MoveL pPlaceApp, v500,  z10, tGripper \WObj:=wobjBox;
  ! 4. Báo PLC xong
  SetDO doCycleDone, 1;
ENDPROC
```
Tên điểm, tín hiệu, tốc độ là minh họa; cú pháp lệnh theo manual RAPID.

![Đường đi của chương trình gắp – đặt](../images/t4-gap-dat.svg)

Đọc theo thứ tự:
1. **Chờ điều kiện** từ PLC hoặc cảm biến.
2. **Tiếp cận** bằng chuyển động khớp, điểm bay.
3. **Vào điểm làm việc** bằng chuyển động thẳng, điểm dừng.
4. **Tác động I/O** sau điểm dừng, chờ xác nhận.
5. **Rút ra** bằng chuyển động thẳng.
6. **Báo xong** cho PLC (chương 5).

### Không để robot treo
Mỗi lệnh chờ nên có **thời gian tối đa**: quá thời gian thì báo lỗi rõ ràng ("chờ tay gắp đóng quá 2 s"), không đứng im vô thời hạn. Đây cũng là nguyên tắc timeout bước của khóa T1. Bài của control.com cũng gợi ý PLC đặt lỗi nếu robot không hoàn tất việc trong thời gian quy định.

## Ví dụ trên máy thực tế
**Robot dừng giữa chu kỳ, tay dạy báo quá thời gian ở `WaitDI diGripClosed`:**
- Tay gắp không đóng đủ hoặc cảm biến tay gắp lệch.
- Kiểm khí nén, cảm biến; nhấn tiếp tục hoặc chạy lại theo quy trình phục hồi của cell.

## Lưu ý theo hãng
- **ABB:** `WaitDI`, `SetDO`, `\MaxTime` (manual RAPID). **UR:** đọc, ghi I/O bằng các hàm I/O trong UR Script.
- Cấu trúc chương trình (vòng chính, chương trình con theo số) tùy cách bắt tay với PLC (chương 5).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
