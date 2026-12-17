---
title: "Buffer Mode và chạy lại lệnh chuyển động"
sources: [omron-w507-nj-nx-motion, omron-w508-nj-nx-motion-instructions, codesys-sm3-moveabsolute, ad-motion-handbook, inovance-h5u-app-guidance]
terms: [buffer-mode, blending, function-block, plcopen-motion]
verified: false
---

## Mục tiêu bài học
- Hiểu cách ra một lệnh chuyển động mới khi trục còn đang chạy.
- Phân biệt các Buffer Mode: Aborting, Buffered, Blending (Low, Previous, Next, High).
- Biết khi nào nên chạy lại chính lệnh đang chạy thay vì ra lệnh mới.

## Lý thuyết

### Hai cách đổi chuyển động giữa chừng
Khóa T2 đã nói về Execute, Busy, Done, CommandAborted. Khi trục **đang chạy** mà muốn đổi đích hoặc nối thêm đoạn, có hai cách:
1. **Chạy lại (re-execute)** chính instance đang chạy với biến vào mới.
2. **Ra lệnh mới** từ một instance khác: PLCopen gọi là **Buffer Mode**; Omron W507 còn gọi là *multi-execution of instructions*.

### Buffer Mode
Biến vào `BufferMode` của lệnh mới quyết định lệnh đó chạy **lúc nào** và đi qua điểm nối **với tốc độ nào** (W507):

| Buffer Mode | Lệnh mới chạy khi | Có dừng ở điểm nối? |
|---|---|---|
| **Aborting** (mặc định) | Ngay lập tức, hủy lệnh đang chạy | Không có điểm nối; đổi hướng nếu cần |
| **Buffered** | Lệnh đang chạy **xong bình thường** | Có, dừng hẳn rồi mới chạy tiếp |
| **Blending** | Lệnh đang chạy **tới vị trí đích** | Không dừng; đi qua đích với *tốc độ chuyển tiếp* |

Bốn kiểu tốc độ chuyển tiếp của Blending:
- **Blending Low:** lấy tốc độ đích **nhỏ hơn** của hai lệnh.
- **Blending Previous:** lấy tốc độ đích của **lệnh đang chạy**.
- **Blending Next:** lấy tốc độ đích của **lệnh mới**.
- **Blending High:** lấy tốc độ đích **lớn hơn** của hai lệnh.

![Ba kiểu Buffer Mode trên đồ thị tốc độ](../images/n2-buffer-mode.svg)

Quy tắc trên Omron NJ/NX (W507):
- Mỗi trục chỉ có **một** ô đệm. Đệm lệnh thứ hai khi ô đã có lệnh → lỗi lệnh.
- Với Blending, nếu cả hai là lệnh tương đối thì vị trí cuối bằng **tổng** hai quãng; nếu là lệnh tuyệt đối thì vị trí cuối là **đích của lệnh thứ hai**.
- Nếu với gia tốc đã cho mà không kịp đạt tốc độ chuyển tiếp ngay tại đích, tham số trục **Acceleration/Deceleration Over** quyết định xử lý: dùng gia tốc gấp, hoặc báo lỗi nhẹ. Từ CPU bản 1.10, Omron dùng gia tốc tối đa và vẫn giữ Blending.
- Không trộn lệnh đơn trục với lệnh đồng bộ khi dùng Blending.

CODESYS SoftMotion có cùng ý nghĩa `BufferMode` trong MC_MoveAbsolute, và thêm một luật: nếu chính instance đó đang Busy thì chỉ được dùng Aborting.

### Chạy lại lệnh đang chạy
W507: đổi biến vào rồi tạo lại sườn lên `Execute` của **cùng instance**. Các biến thường đổi được: Position, Distance, Velocity, Acceleration, Deceleration, Torque. Đổi biến không được phép thì báo lỗi lệnh.
- Nếu đích mới **không** làm trục đổi chiều: trục tăng hoặc giảm tốc tới đích mới. Quãng ngắn quá thì profile thành hình **tam giác** (không kịp đạt tốc độ đích).
- Nếu đích mới bắt trục **đổi chiều**: tham số **Operation Selection at Reversing** chọn **giảm tốc dừng** rồi quay đầu, hoặc **dừng ngay**.
- Khi phải ưu tiên dừng đúng đích, giảm tốc thực có thể **vượt** giá trị đặt.

### Chọn cách nào
| Tình huống | Nên dùng |
|---|---|
| Đổi đích của lệnh đang chạy (ví dụ cảm biến báo vị trí mới) | Chạy lại cùng instance, hoặc lệnh mới với Aborting |
| Chuỗi điểm phải dừng ở từng điểm (khoan, ép) | Buffered |
| Chuỗi đoạn chạy liền, không cần dừng (phết keo, cắt theo đoạn) | Blending |

## Ví dụ trên máy thực tế
**Trục cấp phôi: chạy nhanh tới gần, chậm vào đích, không dừng giữa hai đoạn.**
- Lệnh 1 (MoveAbs1): tới 480 mm, 500 mm/s.
- Lệnh 2 (MoveAbs2): tới 500 mm, 20 mm/s, `BufferMode` = Blending Next, ra lệnh ngay khi MoveAbs1 Busy.
- Kết quả: trục giảm tốc từ 500 xuống 20 mm/s **tại** 480 mm rồi chạy chậm 20 mm còn lại. Không có lúc dừng hẳn giữa hai đoạn như khi dùng Buffered.
- Trình tự chờ Done của **MoveAbs2** để biết trục đã tới đích cuối.

AutomationDirect: một profile chuyển động có thể tự định nghĩa, nhưng thường được ghép từ các kiểu cơ bản như hình thang, S-curve.

## Lưu ý theo hãng
- Giá trị Buffer Mode trên Omron (W508): `_mcAborting`, `_mcBuffered`, `_mcBlendingLow`, `_mcBlendingPrevious`, `_mcBlendingNext`, `_mcBlendingHigh`. Danh sách biến được phép đổi khi chạy lại: tra từng lệnh trong W508.
- CODESYS: instance đang Busy chỉ nhận Aborting. Omron: lệnh nhóm trục không có biến BufferMode chạy như Aborting (W507).
- **Inovance H5U** (H5U Application Guidance): bảng thông số MC_MoveAbsolute trong tài liệu **không** có BufferMode. Chạy chuỗi điểm dùng **MC_MoveBuffer**: tối đa **16 đoạn**, Position/Velocity/Direction là mảng; `VelocityMode` = 0 thì giảm về 0 rồi mới sang đoạn kế, = 1 thì giữ tốc độ sang đoạn kế; `AbsRelMode` chọn tuyệt đối hay tương đối; đầu ra `Index` cho biết đang ở đoạn nào. Lệnh này có thể bị lệnh chuyển động khác hủy theo máy trạng thái PLCopen.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
