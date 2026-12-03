---
title: "PackML và mô hình 17 trạng thái"
sources: [opc-30050-packml, siemens-lpml-v30, beckhoff-tc3-packml-v2, wiki-packml, isa-tr88-00-02]
terms: [packml, machine-state, state-machine, production-line, alarm]
verified: false
---

## Mục tiêu bài học
- Biết PackML ra đời từ đâu và giải quyết vấn đề gì.
- Nắm 17 trạng thái, 10 lệnh và cách chuyển trạng thái của PackML.
- Phân biệt trạng thái chờ với trạng thái hành động; phân biệt Hold, Suspend, Stop và Abort.

## Lý thuyết

### PackML là gì
PackML (Packaging Machine Language) là cách mô tả thống nhất **trạng thái** và **chế độ vận hành** của một máy:
- **Nguồn gốc:** do nhóm OMAC xây dựng cùng ISA. Phần cốt lõi nằm trong tài liệu kỹ thuật ISA-TR88.00.02 "Machine and Unit States", các bản 2008, 2015 và 2022.
- **Trên OPC UA:** OPC Foundation có đặc tả OPC 30050 đưa mô hình PackML lên OPC UA.
- **Vì sao cần:** một dây chuyền thường ghép máy của nhiều hãng. Nếu máy nào cũng có trạng thái, nút bấm và dữ liệu riêng, việc phối hợp các máy và thu dữ liệu sản xuất rất tốn công. Khi mọi máy dùng chung PackML:
  - người vận hành gặp cùng một cách điều khiển ở mọi máy;
  - hệ điều khiển dây chuyền ra lệnh cho mọi máy theo một kiểu;
  - SCADA, MES nhận được trạng thái, dữ liệu hiệu suất (OEE), nguyên nhân dừng máy và công thức theo một cấu trúc chung.

Tên có chữ "Packaging" nhưng mô hình dùng được cho máy nói chung. Như đã nói ở chương 2, trạng thái được định nghĩa cho một **unit** (một máy) theo mô hình ISA-88.

### 17 trạng thái
Mỗi trạng thái có một số, dùng chung ở Siemens, Beckhoff và đặc tả OPC 30050:

| Số | Trạng thái | Loại | Ý nghĩa ngắn |
|---|---|---|---|
| 0 | Undefined | – | Không hợp lệ |
| 1 | Clearing | Hành động | Xóa lỗi sau Aborted, rồi về Stopped |
| 2 | Stopped | Chờ | Máy có điện, đứng yên, liên lạc vẫn chạy |
| 3 | Starting | Hành động | Các bước chuẩn bị để chạy |
| 4 | Idle | Chờ | Đã reset xong, chờ lệnh Start |
| 5 | Suspended | Chờ | Ngưng vì điều kiện bên ngoài, không ra sản phẩm |
| 6 | Execute | Hành động | Đang làm việc chính của chế độ hiện tại |
| 7 | Stopping | Hành động | Dừng có kiểm soát |
| 8 | Aborting | Hành động | Dừng nhanh, an toàn |
| 9 | Aborted | Chờ | Giữ thông tin lỗi, chờ lệnh Clear |
| 10 | Holding | Hành động | Đưa máy về Held vì điều kiện bên trong |
| 11 | Held | Chờ | Tạm ngưng vì điều kiện bên trong |
| 12 | Unholding | Hành động | Từ Held trở lại Execute |
| 13 | Suspending | Hành động | Đưa máy về Suspended vì điều kiện bên ngoài |
| 14 | Unsuspending | Hành động | Từ Suspended trở lại Execute |
| 15 | Resetting | Hành động | Xóa lỗi, cấp điện thiết bị an toàn, đưa về Idle |
| 16 | Completing | Hành động | Đã làm xong phần việc, ngừng nạp vật liệu |
| 17 | Complete | Chờ | Đã xong, chờ lệnh Reset |

Theo Siemens:
- **Trạng thái chờ** (wait): Stopped, Idle, Suspended, Aborted, Held, Complete. Máy đứng ở đó tới khi có lệnh.
- **Trạng thái hành động** (acting): các trạng thái còn lại, kể cả Execute. Máy làm một việc, xong việc thì tự chuyển sang trạng thái kế tiếp. Tín hiệu "xong việc" gọi là **SC** (State Complete).

Execute ý nghĩa tùy chế độ: ở chế độ sản xuất là làm ra sản phẩm, ở chế độ vệ sinh là chạy quy trình vệ sinh.

### 10 lệnh

| Số | Lệnh | Số | Lệnh |
|---|---|---|---|
| 0 | Undefined | 5 | Unhold |
| 1 | Reset | 6 | Suspend |
| 2 | Start | 7 | Unsuspend |
| 3 | Stop | 8 | Abort |
| 4 | Hold | 9 | Clear |

Thư viện Siemens có thêm lệnh 10 Complete để tương thích với ví dụ cũ của OMAC; Siemens ghi rõ theo tiêu chuẩn thì nên dùng tín hiệu SC thay cho lệnh này.

### Chuyển trạng thái
![Mô hình trạng thái PackML](../images/n1-packml-trang-thai.svg)

- **Vòng sản xuất:** Stopped –Reset→ Resetting → Idle –Start→ Starting → Execute → Completing → Complete –Reset→ Resetting.
- **Hold:** Execute –Hold→ Holding → Held –Unhold→ Unholding → Execute.
- **Suspend:** Execute –Suspend→ Suspending → Suspended –Unsuspend→ Unsuspending → Execute.
- **Stop:** từ hầu hết trạng thái –Stop→ Stopping → Stopped. Theo bảng của Siemens, không có Stop từ Stopped, Stopping, Clearing, Aborting, Aborted.
- **Abort:** từ mọi trạng thái (trừ Aborting, Aborted) –Abort→ Aborting → Aborted –Clear→ Clearing → Stopped.

Mũi tên không có lệnh là chuyển tự động bằng SC khi trạng thái hành động làm xong việc.

Một số điểm cần nhớ:
- **Lệnh ưu tiên.** Bảng của Siemens xếp lệnh theo độ ưu tiên: Abort cao nhất, rồi đến Stop.
- **Bỏ trạng thái không dùng.** Có thể bỏ những trạng thái máy không cần. Ví dụ máy không có Completing, Complete thì từ Execute dùng lệnh Reset để về Resetting (theo Siemens).
- **Trạng thái ban đầu:** OPC 30050 không quy định, nhưng thường là Stopped.
- **Thói quen ngành đóng gói:** cho phép Stop và Abort khi đang ở Idle, Complete, Stopped, Resetting (chú thích trong bảng của Siemens). Clear và Reset thường dùng chung một nút trên bảng vận hành.

### Hold, Suspend, Stop, Abort khác nhau thế nào

| | Nguyên nhân | Ví dụ | Quay lại sản xuất |
|---|---|---|---|
| **Hold** | Điều kiện **bên trong** máy, cần người vận hành xử lý nhẹ | Nạp lại hộp keo, nạp thêm phôi bìa | Unhold → Execute |
| **Suspend** | Điều kiện **bên ngoài** máy, trên dây chuyền | Máy sau bị tắc (blocked), máy trước hết hàng (starved) | Unsuspend → Execute, thường tự động |
| **Stop** | Dừng có kiểm soát theo lệnh | Hết ca, đổi sản phẩm | Reset → Idle → Start |
| **Abort** | Lỗi máy hoặc lệnh dừng khẩn | Lỗi servo, nhấn dừng khẩn | Clear → Stopped → Reset → … |

Khi vào Holding hoặc Suspending, máy phải lưu các giá trị đặt và trạng thái của trình tự tại thời điểm nhận lệnh, để quay lại sản xuất cho đúng.

## Ví dụ trên máy thực tế
Dây chuyền chiết rót có máy chiết rót và máy đóng nắp. Các tình huống trên máy đóng nắp:

| Sự việc | Lệnh hoặc tín hiệu | Trạng thái |
|---|---|---|
| Đầu ca, người vận hành nhấn Reset | Reset | Stopped → Resetting → Idle |
| Nhấn Start | Start | Idle → Starting → Execute |
| Băng tải ra bị đầy, cảm biến báo tắc | Suspend (tự động) | Execute → Suspending → Suspended |
| Băng tải ra thông | Unsuspend (tự động) | Suspended → Unsuspending → Execute |
| Phễu nắp sắp hết, cần người đổ thêm | Hold | Execute → Holding → Held |
| Đổ nắp xong, nhấn Unhold | Unhold | Held → Unholding → Execute |
| Đủ số chai của lô | SC của Execute | Execute → Completing → Complete |
| Đầu xoáy nắp bị quá mô-men, servo lỗi | Abort | → Aborting → Aborted |
| Sửa xong, nhấn Clear rồi Reset | Clear, Reset | Aborted → Clearing → Stopped → Resetting → Idle |

Nhờ trạng thái chuẩn, hệ thống cấp trên đọc được máy đóng nắp đang ở Suspended (do dây chuyền) hay Held (do chính máy). Đây là dữ liệu cần để tính hiệu suất và tìm nguyên nhân dừng (bài 3).

## Lưu ý theo hãng
- **Siemens:** thư viện LPMLV30 cho SIMATIC quản lý chế độ và trạng thái theo PackML V3.0 (bài 4). Lệnh 10 Complete chỉ có ở thư viện này.
- **Beckhoff TwinCAT 3:** thư viện Tc3_PackML_V2 có kiểu `E_PMLState` (0 đến 17) và `E_PMLCommand` (0 đến 9), đánh số đúng như bảng trên.
- **Omron, Inovance:** các nguồn của khóa không có thư viện PackML của hai hãng này. Có thể tự viết theo bảng chuyển trạng thái (bài 4).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
