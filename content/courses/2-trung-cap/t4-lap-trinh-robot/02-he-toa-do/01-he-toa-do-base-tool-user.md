---
title: "Các hệ tọa độ: base, tool, user"
sources: [abb-rapid-reference, robodk-general, craig-intro-robotics]
terms: [coordinate-frame, base-frame, tool-frame, work-object-frame, tool-center-point]
verified: false
---

## Mục tiêu bài học
- Biết các hệ tọa độ thường dùng khi lập trình robot.
- Hiểu vì sao nên dạy điểm theo hệ tọa độ phôi (user, work object).
- Biết dữ liệu dụng cụ (TCP, tải) ảnh hưởng chuyển động thế nào.

## Lý thuyết

### Các hệ tọa độ
| Hệ | Gốc đặt ở | Dùng để |
|---|---|---|
| **World** | Một điểm cố định trong cell | Tham chiếu chung khi có nhiều robot, thiết bị |
| **Base** | Đế robot | Tọa độ mặc định của robot |
| **Tool** | TCP của dụng cụ | Mô tả vị trí, hướng của đầu dụng cụ; JOG theo hướng dụng cụ |
| **User / Work object** | Đồ gá, băng tải, pallet | Dạy điểm so với phôi |

![Hệ tọa độ base, tool và user (work object) trong cell](../images/t4-he-toa-do.svg)

### Dữ liệu dụng cụ (ABB `tooldata`)
Manual RAPID mô tả `tooldata` gồm:
- **vị trí và hướng của TCP** so với mặt bích robot;
- **tải** của dụng cụ (khối lượng, trọng tâm).

TCP là điểm đi đúng **đường và tốc độ đã lập trình**. Khi quay hướng dụng cụ, chỉ TCP đi đúng đường; các điểm khác của dụng cụ thì không. Khai báo sai TCP thì đường đi và tốc độ thật của đầu dụng cụ sai.

### Hệ tọa độ phôi (ABB `wobjdata`)
Manual RAPID nêu lợi ích của việc dạy điểm theo work object:
- nhập tay điểm (ví dụ lập trình offline) có thể lấy **thẳng từ bản vẽ**;
- **dời đồ gá** thì chỉ cần định nghĩa lại hệ tọa độ user, các điểm giữ nguyên;
- bù được sai lệch khi gá phôi, nếu có cảm biến đo vị trí phôi.

`wobjdata` có hai khung: **user frame** (gắn với đồ gá) và **object frame** (gắn với phôi trên đồ gá).

RoboDK cũng khuyên dạy điểm so với một hệ tọa độ tham chiếu định nghĩa được trên robot, để dễ dời hoặc chỉnh lại.

## Ví dụ trên máy thực tế
**Robot gắp từ pallet A, đặt lên băng tải B:**
- Hệ `wobj_PalletA` gắn ở góc pallet; các điểm gắp dạy theo hệ này.
- Hệ `wobj_ConveyorB` gắn trên băng tải.
- Pallet bị dời 20 mm khi bảo trì: dạy lại hệ `wobj_PalletA` (3 điểm), không phải dạy lại hàng chục điểm gắp.

## Lưu ý theo hãng
- **ABB:** `tooldata`, `wobjdata`, `robtarget` (manual RAPID). **UR:** trong UR Script có lệnh `set_tcp` để đặt TCP.
- Tên gọi khác nhau theo hãng (user frame, work object, feature, base…) nhưng ý nghĩa giống nhau.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
