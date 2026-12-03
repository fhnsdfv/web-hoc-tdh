---
title: "Mô hình hành vi PLCopen: FB kích hoạt theo sườn (Execute)"
sources: [plcopen-compliant-libraries, plcopen-coding-guidelines, plcopen-oop-guidelines, omron-w504-sysmac-studio]
terms: [rising-edge, falling-edge, handshake, state-machine, function-block, error-code, method]
verified: false
---

## Mục tiêu bài học
- Hiểu vì sao FB trong thư viện nên theo một mô hình hành vi chung.
- Nắm các quy tắc của FB kích hoạt theo sườn: `xExecute`, `xBusy`, `xDone`, `xError`, `eErrorID`.
- Phân biệt bắt tay chuẩn và bắt tay nhanh; đọc được máy trạng thái của FB mẫu `ETrig`.

## Lý thuyết

### Mô hình hành vi chung của PLCopen
Tài liệu "Creating PLCopen Compliant Libraries" (2017) mô tả một **mô hình hành vi chung** (PLCopen Common Behaviour Model) cho FB. FB được chia làm hai nhóm theo biến vào khởi động:

| Nhóm | Biến khởi động | Khởi động khi | Bài |
|---|---|---|---|
| Kích hoạt theo sườn (edge triggered) | `xExecute` | Có sườn lên ở `xExecute` | Bài này |
| Điều khiển theo mức (level controlled) | `xEnable` | `xEnable` bằng TRUE | Bài 3 |

Khi mọi FB của thư viện cùng theo một mô hình, người dùng chỉ cần học một lần cách ra lệnh và đọc kết quả. Họ biết chắc lúc nào kết quả hợp lệ, lúc nào được ra lệnh mới.

**Chọn nhóm nào?** Muốn phát hiện một sườn lên bên trong FB cần **hai chu kỳ PLC**. Vì vậy, nếu FB phải xử lý một giá trị mới ở **mỗi chu kỳ** thì không dùng được mô hình theo sườn; khi đó dùng mô hình theo mức. Mô hình theo sườn hợp với thao tác có điểm bắt đầu và kết thúc rõ ràng, kéo dài một hay nhiều chu kỳ: đẩy xi lanh, gửi một bản tin, đọc một công thức.

### Biến vào và biến ra chuẩn

| Biến | Kiểu | Ý nghĩa |
|---|---|---|
| `xExecute` | Vào | Sườn lên: bắt đầu thao tác |
| `xBusy` | Ra | Thao tác đang chạy |
| `xDone` | Ra | Thao tác xong, không lỗi |
| `xError` | Ra | Thao tác dừng vì lỗi |
| `eErrorID` | Ra | Mã lỗi; khác `ERROR.NO_ERROR` khi có lỗi |
| `xAbort`, `xAborted` | Vào, ra | Chỉ có ở biến thể có hủy (`ETrigA…`) |

Tiền tố `x` (BOOL), `e` (enum) theo quy ước đặt tên mà tài liệu dùng, phù hợp với bộ quy tắc viết code của PLCopen (bài 4).

### Quy tắc của FB kích hoạt theo sườn
- **Lấy mẫu ở sườn lên.** Mọi biến vào khác (trừ `xExecute` và `xAbort`) được đọc và lưu lại đúng lúc có sườn lên. Đổi biến vào khi FB đang chạy không ảnh hưởng thao tác đang làm.
- **Thả `xExecute` sau khi thấy `xBusy`.** `xExecute` được phép về FALSE ngay khi đã thấy `xBusy` bằng TRUE.
- **Sườn xuống không hủy thao tác.** Thao tác vẫn chạy tới khi xong, lỗi, hoặc bị hủy. Chỉ `xAbort` bằng TRUE mới hủy được (nếu FB có biến này).
- **Mỗi lúc chỉ một trạng thái.** Trong `xDone`, `xBusy`, `xError` (và `xAborted` nếu có), tại một thời điểm chỉ một biến được TRUE.
- **Kết quả giữ ít nhất một lần gọi.** Dù `xExecute` đã về FALSE, các biến ra vẫn hợp lệ ít nhất một lần gọi FB, nên nơi gọi không bỏ lỡ `xDone` hay `xError`.

Các tính chất chung với mô hình theo mức:
- Có điều kiện khởi động thì `xBusy` lên TRUE **ngay trong lần gọi đó**.
- Xong thì `xDone` lên TRUE và `xBusy` về FALSE. Lỗi thì `xError` lên TRUE, `xBusy` về FALSE và `eErrorID` nhận một mã khác `NO_ERROR`.
- Thao tác xong trọn trong một lần gọi thì không bao giờ thấy `xBusy` bằng TRUE.
- Ở sườn lên của `xDone`, mọi biến ra được "đóng băng". Các biến ra khác (ví dụ giá trị đọc được) chỉ hợp lệ khi `xDone` bằng TRUE.

### Bắt tay chuẩn và bắt tay nhanh
Ở sườn xuống của `xBusy` (tức lúc thao tác vừa xong hoặc vừa lỗi), FB đọc `xExecute` và lưu giá trị đảo của nó thành một **yêu cầu reset**.

![Bắt tay chuẩn và bắt tay nhanh của FB kích hoạt theo sườn](../images/n1-etrig-bat-tay.svg)

- **Bắt tay chuẩn (standard handshake):**
  - Nếu `xExecute` đã về FALSE: FB giữ kết quả một lần gọi rồi tự khởi tạo lại.
  - Nếu `xExecute` vẫn TRUE: FB giữ kết quả và chờ sườn xuống của `xExecute` mới khởi tạo lại.
- **Bắt tay nhanh (quick handshake):** khi đã có yêu cầu reset và nơi gọi đã thấy `xDone` (hoặc `xError`, `xAborted`) bằng TRUE, nơi gọi có thể đặt `xExecute` lên TRUE ngay. FB khởi tạo lại và chạy lần mới mà không cần chờ thêm.

### Máy trạng thái của FB mẫu ETrig
FB mẫu `ETrig` có năm trạng thái:

| Trạng thái | Ý nghĩa |
|---|---|
| `DORMANT` | Chờ lệnh |
| `EXECUTING` | Đang làm việc (`CyclicAction` chạy) |
| `DONE` | Xong |
| `ERROR` | Có lỗi |
| `RESETTING` | Đang dọn dẹp, khởi tạo lại (`ResetAction` chạy) |

Thân FB là một vòng lặp:

```
REPEAT
    xAgain := FALSE;
    CASE eState OF
        STATE.DORMANT:   HandleDormantState(xAgain => xAgain);
        STATE.EXECUTING: HandleExecutingState(xAgain => xAgain);
        STATE.DONE:      HandleDoneState(xAgain => xAgain);
        STATE.ERROR:     HandleErrorState(xAgain => xAgain);
        STATE.RESETTING: HandleResettingState(xAgain => xAgain);
    END_CASE
UNTIL NOT xAgain
END_REPEAT;
```

- **Biến `xAgain`** cho phép FB đi qua nhiều trạng thái trong một lần gọi. Ví dụ ở `DORMANT` thấy `xExecute` thì chuyển sang `EXECUTING` và chạy luôn trong cùng lần gọi, nên `xBusy` lên ngay. Khi vào `DONE` hoặc `ERROR`, `xAgain` được đặt FALSE để thoát vòng lặp, giữ kết quả cho nơi gọi đọc.
- **Phần cố định và phần ứng dụng:** các method `Handle…State` là `PRIVATE FINAL`; phần riêng của ứng dụng nằm trong `CyclicAction` và `ResetAction` (`PROTECTED`). Đây chính là mẫu "khung cố định, chi tiết ghi đè" ở bài 4 chương 1.
- **Không bắt buộc OOP:** tài liệu có phụ lục viết lại các FB mẫu bằng cách lập trình cổ điển, không dùng method.

## Ví dụ trên máy thực tế
FB đẩy xi lanh ra, theo mô hình kích hoạt theo sườn và viết theo cách cổ điển (không dùng method), để dùng được cả trên PLC không có OOP. Bản rút gọn: chỉ có bắt tay chuẩn, không có trạng thái `RESETTING`.

```
{attribute 'qualified_only'}
TYPE CYL_ERROR : (NO_ERROR := 0, TIME_OUT := 1); END_TYPE
TYPE CYL_STATE : (DORMANT, EXECUTING, DONE, FAILED); END_TYPE

FUNCTION_BLOCK FB_CylExtend
VAR_INPUT
    xExecute  : BOOL;            // sườn lên: bắt đầu đẩy ra
    xSensorEx : BOOL;            // cảm biến xi lanh đã ra hết
    tTimeOut  : TIME := T#3S;    // lấy mẫu ở sườn lên
END_VAR
VAR_OUTPUT
    xBusy, xDone, xError : BOOL;
    eErrorID  : CYL_ERROR;
    qValve    : BOOL;            // lệnh ra van điện từ
END_VAR
VAR
    eState    : CYL_STATE;
    tTimeOutS : TIME;            // giá trị đã lấy mẫu
    tonTo     : TON;
END_VAR

CASE eState OF
CYL_STATE.DORMANT:
    IF xExecute THEN
        tTimeOutS := tTimeOut;   // lấy mẫu biến vào
        qValve    := TRUE;
        xBusy     := TRUE;       // lên ngay trong lần gọi này
        eState    := CYL_STATE.EXECUTING;
    END_IF
CYL_STATE.EXECUTING:
    IF xSensorEx THEN
        xBusy  := FALSE;
        xDone  := TRUE;
        eState := CYL_STATE.DONE;
    ELSIF tonTo.Q THEN
        xBusy    := FALSE;
        xError   := TRUE;
        eErrorID := CYL_ERROR.TIME_OUT;
        eState   := CYL_STATE.FAILED;
    END_IF
CYL_STATE.DONE, CYL_STATE.FAILED:
    IF NOT xExecute THEN         // bắt tay chuẩn: chờ xExecute về FALSE
        xDone    := FALSE;
        xError   := FALSE;
        eErrorID := CYL_ERROR.NO_ERROR;
        eState   := CYL_STATE.DORMANT;
    END_IF
END_CASE

tonTo(IN := eState = CYL_STATE.EXECUTING, PT := tTimeOutS);
```

Nơi gọi, trong trình tự của trạm:

```
fbPush(xExecute := xCmdPush, xSensorEx := iCylAEx);
IF fbPush.xDone THEN
    xCmdPush := FALSE;
    nStep    := 30;
ELSIF fbPush.xError THEN
    xCmdPush := FALSE;
    xAlarm   := TRUE;            // kiểm tra lỗi trả về (quy tắc CP7)
END_IF
```

Phân tích:
- **Một lần gọi mỗi chu kỳ** (quy tắc CP20): `fbPush` chỉ gọi ở một chỗ, phản hồi đọc qua biến ra.
- **Thả `xExecute` khi có kết quả.** Nếu `xExecute` đã FALSE, chu kỳ sau FB về `DORMANT`; `xDone` vẫn đọc được trong chu kỳ đó, đúng quy tắc "giữ ít nhất một lần gọi".
- **Đổi `tTimeOut` khi đang chạy không có tác dụng**, vì FB dùng giá trị đã lấy mẫu `tTimeOutS`.
- **Mã lỗi có miền riêng.** `TIME_OUT` mang giá trị 1 theo quy ước của PLCopen (bài 3).
- **Van giữ TRUE sau khi xong**, để xi lanh ở lại vị trí ra; muốn rút về thì dùng một FB khác hoặc một lệnh khác.

## Lưu ý theo hãng
- **CODESYS, Beckhoff TwinCAT 3:** có OOP nên làm được đúng như FB mẫu của PLCopen: FB cơ sở giữ máy trạng thái, FB dẫn xuất ghi đè `CyclicAction` và `ResetAction`.
- **Omron Sysmac Studio:** manual W504 không mô tả method và kế thừa, nên viết theo cách cổ điển như ví dụ trên. `{attribute 'qualified_only'}` là cú pháp CODESYS; trên Sysmac Studio, kiểu enum được tạo ở tab *Enumerated* của Data Type Editor.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
