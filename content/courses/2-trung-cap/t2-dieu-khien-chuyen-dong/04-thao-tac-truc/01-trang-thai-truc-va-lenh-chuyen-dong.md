---
title: "Trạng thái trục và cách dùng lệnh chuyển động"
sources: [omron-w507-nj-nx-motion, omron-w501-nj-nx-software, inovance-h5u-app-guidance]
terms: [servo-on, function-block, instance, rising-edge, in-position]
verified: false
---

## Mục tiêu bài học
- Biết các trạng thái chính của một trục và lệnh làm trục chuyển trạng thái.
- Hiểu hai kiểu lệnh: kiểu Execute và kiểu Enable.
- Đọc đúng các biến ra Busy, Active, Done, CommandAborted, Error.

## Lý thuyết

### Lệnh chuyển động dạng FB
Trên Omron NJ/NX, lệnh chuyển động là các **FB** dựa trên chuẩn PLCopen (W501, W507): MC_Power, MC_Home, MC_MoveJog, MC_MoveAbsolute, MC_MoveRelative, MC_Stop, MC_Reset… Mỗi lệnh dùng qua một **instance** như FB thường (khóa T1).

### Trạng thái trục
W507 mô tả trục luôn ở một trong các trạng thái; mấy trạng thái chính:

| Trạng thái | Ý nghĩa |
|---|---|
| **Disabled** | Servo OFF, trục đứng yên, sẵn sàng |
| **Standstill** | Servo ON, trục đứng yên, chờ lệnh |
| **Homing** | Đang về gốc |
| **Discrete Motion** | Đang chạy lệnh định vị (MoveAbsolute, MoveRelative…) |
| **Continuous Motion** | Đang chạy liên tục (JOG, chạy tốc độ…) |
| **Deceleration Stopping** | Đang dừng theo MC_Stop |
| **Error Deceleration Stopping** | Có lỗi trục (PLCopen gọi là ErrorStop) |

Chuyển trạng thái:
- **MC_Power** `Enable := TRUE` và servo đã ON (`Status = TRUE`) → Standstill.
- Lệnh chuyển động → Homing, Discrete hoặc Continuous Motion; xong → Standstill.
- Có lỗi trục ở trạng thái bất kỳ (trừ chế độ phối hợp nhiều trục) → Error Deceleration Stopping; reset lỗi bằng **MC_Reset** → về Standstill hoặc Disabled.

![Các trạng thái chính của trục và lệnh chuyển trạng thái](../images/t2-trang-thai-truc.svg)

### Hai kiểu lệnh
| Kiểu | Lệnh | Cách chạy |
|---|---|---|
| **Execute** | MC_Home, MC_MoveAbsolute, MC_MoveRelative, MC_Stop… | Bắt đầu khi `Execute` chuyển FALSE → TRUE (sườn lên); giá trị các biến vào được lấy **tại thời điểm đó** |
| **Enable** | MC_Power, MC_MoveJog… | Chạy mỗi chu kỳ khi `Enable` là TRUE; biến vào được đọc mỗi chu kỳ |

Ngoại lệ (W507): MC_MoveJog lấy Velocity, Acceleration, Deceleration tại lúc `PositiveEnable` hoặc `NegativeEnable` chuyển sang TRUE.

Hệ quả: đổi vị trí đích trong lúc MC_MoveAbsolute đang chạy **không** có tác dụng; phải tạo lại sườn lên cho `Execute`.

### Các biến ra
| Biến | Bằng TRUE khi |
|---|---|
| **Busy** | Instance đang thực hiện; bật khi `Execute` lên TRUE, tắt khi Done, CommandAborted hoặc Error lên TRUE |
| **Active** | Instance đã giành quyền điều khiển trục |
| **Done** | Lệnh xong bình thường. Với lệnh định vị, thời điểm Done phụ thuộc thông số In-position Check Time |
| **CommandAborted** | Lệnh bị lệnh khác chen ngang, hoặc trục lỗi, hoặc trục đang bị dừng |
| **Error** | Lệnh lỗi (ví dụ biến vào ngoài dải cho phép) |

W507 lưu ý:
- Không biết trước lúc nào các biến ra thay đổi, nên **phải gọi instance mỗi chu kỳ khi Busy là TRUE** để theo dõi.
- Nhiều instance có thể cùng Busy trên một trục, nhưng chỉ **một** instance Active tại một thời điểm.
- Nếu lệnh khác chen ngang trước khi tới đích, Done của lệnh đầu **không** bật.

## Ví dụ trên máy thực tế
**Trình tự chờ trục tới vị trí (ST):**
```
MoveAbs(Axis := Axis_X, Execute := (Step = 20), Position := 150.0,
        Velocity := 200.0, Acceleration := 2000.0, Deceleration := 2000.0);

CASE Step OF
  20: IF MoveAbs.Done THEN Step := 30;
      ELSIF MoveAbs.Error OR MoveAbs.CommandAborted THEN Step := 900; (* lỗi *)
      END_IF;
END_CASE;
```
- Tên biến vào của MoveAbs ở đây để minh họa; tên chính xác theo W508.
- `Execute := (Step = 20)` tạo sườn lên khi vào bước 20 và tắt khi rời bước, nên lần sau vào bước 20 lệnh chạy lại.
- Luôn xử lý cả **Done** lẫn **Error/CommandAborted**; chỉ chờ Done thì trình tự treo khi lệnh bị hủy.

## Lưu ý theo hãng
- Tên biến vào/ra của MC_ trên Omron NJ/NX theo W507, W508. Hãng khác theo PLCopen có tên tương tự nhưng có thể khác chi tiết; tra manual của hãng.
- **Inovance H5U:** quản lý trục theo máy trạng thái PLCopen: MC_Power Enable và Status cùng ON thì trục sẵn sàng; có lỗi → ErrorStop; MC_Reset đưa về Standstill (nếu Status ON) hoặc Disabled; MC_Stop xong (Done ON) và Execute OFF thì về Standstill (H5U Application Guidance).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
