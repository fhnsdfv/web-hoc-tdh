---
title: "FB điều khiển theo mức (Enable), mã lỗi và giới hạn thời gian"
sources: [plcopen-compliant-libraries, plcopen-coding-guidelines, codesys-libraries]
terms: [error-code, timeout, namespace, handshake, function-block, falling-edge]
verified: false
---

## Mục tiêu bài học
- Nắm các quy tắc của FB điều khiển theo mức và biến thể chạy liên tục.
- Chọn đúng giữa mô hình theo sườn và theo mức.
- Thiết kế mã lỗi theo miền lỗi của thư viện và dùng giới hạn thời gian theo cách của PLCopen.

## Lý thuyết

### FB điều khiển theo mức
Biến vào đặc trưng của nhóm này là `xEnable`:
- **Bật là chạy.** `xEnable` bằng TRUE thì FB bắt đầu, và thao tác chạy tới khi xong hoặc lỗi, trong lúc `xEnable` vẫn TRUE.
- **Tắt là hủy.** `xEnable` về FALSE được hiểu là hủy thao tác: trạng thái bên trong và mọi biến ra được khởi tạo lại, FB sẵn sàng cho lần chạy mới (bắt tay chuẩn).
- **Biến vào không bị chốt.** Khác với mô hình theo sườn, biến vào không được lưu lại lúc khởi động, nên thay đổi biến vào ảnh hưởng ngay tới thao tác đang chạy.
- **Mỗi lúc chỉ một trạng thái.** Trong `xDone`, `xBusy`, `xError`, tại một thời điểm chỉ một biến được TRUE. Mọi biến ra hợp lệ khi `xBusy` hoặc `xDone` bằng TRUE.
- **Bắt tay nhanh.** Ở sườn xuống của `xBusy`, FB lưu giá trị đảo của `xEnable` thành yêu cầu reset. Khi đã có yêu cầu reset và đã thấy `xDone` hoặc `xError`, có thể đặt `xEnable` lên TRUE lại để chạy lần mới.

![FB điều khiển theo mức: xEnable bằng FALSE là hủy](../images/n1-lcon-theo-muc.svg)

### Hành vi liên tục: không có Done
Một số chức năng có điểm bắt đầu rõ ràng nhưng **không bao giờ xong**:
- FB `MC_Power` của PLCopen Motion: bật nguồn trục và giữ nguyên tới khi tắt;
- một máy chủ TCP: nhận kết nối mãi.

FB loại này không có biến ra `xDone` và không có trạng thái `DONE`. PLCopen gọi đây là **hành vi liên tục** (continuous behaviour), với FB mẫu `LConC` và `LConTlC`.

### Chọn mô hình theo sườn hay theo mức
| Tình huống | Mô hình |
|---|---|
| Thao tác có đầu, có cuối, có thể kéo dài nhiều chu kỳ (đẩy xi lanh, gửi bản tin) | Theo sườn (`xExecute`) |
| Phải xử lý một giá trị mới ở mỗi chu kỳ | Theo mức (`xEnable`) |
| Chạy mãi tới khi tắt (bật nguồn trục, giám sát) | Theo mức, liên tục (`LConC`) |

Ví dụ của PLCopen về một máy chủ "echo" (nhận bản tin rồi gửi trả lại) dùng cả hai:
- **FB đọc** phải có thể đưa ra một bản tin mới ở mỗi chu kỳ, nên theo mức.
- **FB ghi** gửi một bản tin có thể mất hơn một chu kỳ, nên theo sườn.
- Giữa hai FB là một hàng đợi.

### Giới hạn thời gian
PLCopen dùng hai biến vào thời gian, đơn vị micro giây (µs); giá trị 0 nghĩa là không giới hạn:

| Biến | Giới hạn cái gì | Khi vượt |
|---|---|---|
| `udiTimeLimit` | Thời gian FB được dùng **trong một lần gọi** | Thoát lần gọi hiện tại, làm tiếp ở lần gọi sau |
| `udiTimeOut` | Tổng thời gian của **cả thao tác** | Kết thúc với lỗi: `xError` = TRUE, `eErrorID` = `ERROR.TIME_OUT` |

- `udiTimeLimit` dành cho FB làm một việc lớn trong vòng lặp. Nó chia việc ra nhiều chu kỳ để không làm chu kỳ PLC kéo dài quá mức.
- `udiTimeOut` dành cho FB phải chờ sự kiện bên ngoài, ví dụ chờ phản hồi từ thiết bị.

Tên các FB mẫu ghép từ các ký hiệu này:

| Ký hiệu | Ý nghĩa | Ví dụ |
|---|---|---|
| `ETrig`, `LCon` | Theo sườn, theo mức | |
| `Tl` | Có `udiTimeLimit` | `ETrigTl`, `LConTl` |
| `To` | Có `udiTimeOut` | `ETrigTo`, `LConTo` |
| `A` | Có hủy (`xAbort`, `xAborted`) | `ETrigA`, `ETrigATlTo` |
| `C` | Liên tục, không có Done | `LConC`, `LConTlC` |

### Miền lỗi và mã lỗi
Khi ghép nhiều thư viện, cùng một số mã lỗi có thể mang nghĩa khác nhau ở mỗi thư viện. PLCopen giải quyết bằng **miền lỗi** (error domain):
- **Miền lỗi = namespace của thư viện.** Mỗi thư viện có kiểu enum `ERROR` riêng. `FBF.ERROR.NO_MEMORY` và `MBM.ERROR.NO_MEMORY` là hai lỗi khác nhau của hai thư viện.
- **Hai mã cố định.** Mọi enum `ERROR` đều có `NO_ERROR = 0` và `TIME_OUT = 1`. Thư viện không dùng `TIME_OUT` thì cũng không nên dùng lại giá trị 1 cho lỗi khác.
- **Mỗi mã lỗi có mô tả ngắn** về điều kiện gây lỗi.
- **Tách mỗi enum vào namespace riêng của nó.** Ví dụ của PLCopen làm việc này bằng thuộc tính `{attribute 'qualified_only'}` của CODESYS, và luôn viết đầy đủ dạng `ERROR.TIME_OUT`.
- **Đổi mã lỗi của thư viện con.** Một FB chỉ nên trả về mã lỗi có trong tài liệu của chính thư viện đó. Trả thẳng mã lỗi của thư viện con thì tiện, nhưng PLCopen không khuyên làm vì người dùng sẽ khó hiểu. Nên ánh xạ mã lỗi của thư viện con sang dải mã của thư viện mình.

`eErrorID` trong tài liệu được khai báo là enum, nhưng người dùng cũng có thể dùng `INT`, `WORD`, `DWORD` hay kiểu khác. Thường giá trị này được đưa vào một FB khác để đổi ra chuỗi thông báo theo ngôn ngữ của người vận hành.

Ở phía nơi gọi, bộ quy tắc viết code của PLCopen yêu cầu thông tin lỗi trả về phải được kiểm tra (quy tắc CP7, mức quan trọng cao).

## Ví dụ trên máy thực tế
FB đổi giá trị thô của module analog ra đơn vị kỹ thuật. Mỗi chu kỳ phải tính giá trị mới nên dùng mô hình theo mức, và vì chạy mãi nên không có `xDone` (`LConC`).

```
{attribute 'qualified_only'}
TYPE AI_ERROR :
(
    NO_ERROR      := 0,
    TIME_OUT      := 1,    // không dùng, nhưng giữ chỗ theo quy ước
    INVALID_RANGE := 2     // dải đặt sai: iRawMax <= iRawMin
);
END_TYPE

FUNCTION_BLOCK FB_ScaleAi
VAR_INPUT
    xEnable          : BOOL;
    iRaw             : INT;     // giá trị thô từ module analog
    iRawMin, iRawMax : INT;     // dải thô
    rMin, rMax       : REAL;    // dải kỹ thuật, ví dụ 0,0 đến 10,0 bar
END_VAR
VAR_OUTPUT
    xBusy, xError : BOOL;
    eErrorID      : AI_ERROR;
    rValue        : REAL;
END_VAR

IF NOT xEnable THEN                         // FALSE là hủy: đưa biến ra về mặc định
    xBusy    := FALSE;
    xError   := FALSE;
    eErrorID := AI_ERROR.NO_ERROR;
    rValue   := 0.0;
ELSIF xError THEN
    ;                                       // giữ lỗi tới khi xEnable về FALSE
ELSIF iRawMax <= iRawMin THEN
    xBusy    := FALSE;
    xError   := TRUE;
    eErrorID := AI_ERROR.INVALID_RANGE;
ELSE
    xBusy  := TRUE;
    rValue := rMin + INT_TO_REAL(iRaw - iRawMin) * (rMax - rMin)
                     / INT_TO_REAL(iRawMax - iRawMin);
END_IF
```

Phân tích:
- **Biến vào không chốt:** đổi `rMax` khi đang chạy thì `rValue` đổi theo ngay ở chu kỳ đó.
- **`xBusy` là dấu hiệu "giá trị hợp lệ".** Nơi gọi chỉ dùng `rValue` khi `xBusy` bằng TRUE.
- **Lỗi giữ tới khi tắt `xEnable`**, đúng quy tắc "FALSE là hủy và khởi tạo lại".
- **Giá trị 1 để dành cho `TIME_OUT`** dù FB này không dùng, nên mã lỗi của mọi FB trong thư viện vẫn thống nhất.
- **Đổi kiểu rõ ràng** bằng `INT_TO_REAL`, theo quy tắc CP25 của PLCopen (đổi kiểu dữ liệu phải viết rõ).

## Lưu ý theo hãng
- **CODESYS:** thư viện có namespace riêng, ví dụ khi chèn FB `CTUD` của thư viện Standard với tiền tố namespace thì khai báo thành `iCounter1 : Standard.CTUD;`. Miền lỗi theo namespace của PLCopen dựa đúng trên cơ chế này.
- **Omron Sysmac Studio:** có namespace cho kiểu dữ liệu, function và FB (bài 4). `{attribute 'qualified_only'}` là cú pháp CODESYS, không dùng trên Sysmac Studio; khi đó nên đặt tên phần tử enum có tiền tố riêng để khỏi trùng.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
