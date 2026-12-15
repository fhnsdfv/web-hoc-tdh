---
title: "Thiết kế FB dùng lại: xi lanh và động cơ"
sources: [plcopen-coding-guidelines, codesys-pou-help, omron-w501-nj-nx-software]
terms: [function-block, instance, pneumatic-cylinder, step-timeout, alarm, interlock]
verified: false
---

## Mục tiêu bài học
- Thiết kế giao diện FB theo nhóm: lệnh, phản hồi, đầu ra, trạng thái, lỗi.
- Áp dụng các quy tắc PLCopen để FB dùng lại được.
- Phác thảo được FB xi lanh và FB động cơ.

## Lý thuyết

### Quy tắc PLCopen cho FB dùng lại
| Quy tắc | Nội dung | Lý do |
|---|---|---|
| **N1** | Không dùng địa chỉ vật lý trong chương trình, luôn dùng biến | Dễ chuyển hãng, dễ đọc, sửa phần cứng ít sót |
| **CP6** | Không dùng biến ngoài (`VAR_EXTERNAL`) trong function, FB | FB tham chiếu biến toàn cục thì khó dùng lại; thay bằng mở rộng danh sách tham số |
| **CP7** | Thông tin lỗi phải được kiểm tra | Lỗi FB trả ra mà không ai đọc thì như không có |
| **CP20** | Mỗi instance chỉ gọi một lần mỗi chu kỳ | Chỉ một chỗ gán đầu vào; tránh lỗi chép-dán quên đổi instance |

Rút ra: **mọi thứ FB cần phải đi qua biến vào, mọi thứ FB báo ra phải đi qua biến ra**. Bên trong FB không đọc trực tiếp đầu vào vật lý hay biến toàn cục.

### Giao diện FB xi lanh
![Giao diện FB xi lanh: lệnh, cảm biến, thông số vào; van, trạng thái, lỗi ra](../images/t1-fb-xi-lanh.svg)

| Nhóm | Biến | Ý nghĩa |
|---|---|---|
| Lệnh (vào) | `CmdGo`, `CmdBack` | Trình tự ra lệnh đi ra, đi về |
| Cảm biến (vào) | `SensOrg`, `SensEnd` | Cảm biến vị trí về (ORG) và ra (END) |
| Thông số (vào) | `TimeOut` | Thời gian tối đa để tới vị trí, ví dụ 2 s |
| Reset (vào) | `Reset` | Xóa lỗi |
| Đầu ra van (ra) | `ValveGo`, `ValveBack` | Nối ra cuộn van (qua phần ánh xạ I/O) |
| Trạng thái (ra) | `InOrg`, `InEnd` | Đã tới vị trí về, ra |
| Lỗi (ra) | `Alarm` | Quá thời gian chưa tới vị trí, hoặc hai cảm biến cùng ON |

Logic bên trong:
- Nhận lệnh → bật van tương ứng và giữ tới khi có lệnh ngược lại; khởi động timer quá thời gian.
- Tới đúng cảm biến → `InEnd` hoặc `InOrg` bằng 1, dừng timer.
- Hết thời gian mà chưa tới → chốt `Alarm`; chỉ xóa khi có `Reset` và điều kiện lỗi đã hết (chương 4).

Trình tự máy chỉ **ra lệnh và chờ trạng thái**: đặt `CmdGo`, chờ `InEnd`; không bật van trực tiếp. Nhờ vậy cùng một trình tự dùng được cho van đơn hay van đôi, chỉ FB khác nhau.

### Giao diện FB động cơ
| Nhóm | Biến |
|---|---|
| Lệnh | `CmdRun`, `CmdStop` |
| Phản hồi | `FbRunning` (tiếp điểm phụ contactor), `FbOverload` (rơ-le nhiệt, CB động cơ) |
| Thông số | `TimeOut` phản hồi chạy |
| Ra | `Contactor`, `Running`, `Alarm` |

Lỗi động cơ thường gặp:
- Ra lệnh chạy mà quá thời gian chưa có phản hồi contactor.
- Đang chạy thì mất phản hồi.
- Rơ-le nhiệt tác động.

Khóa liên động (ví dụ đảo chiều, khóa C1) đặt **trong** FB, để mọi instance đều được bảo vệ.

## Ví dụ trên máy thực tế
**Dùng FB xi lanh trong trình tự (ST):**
```
Cyl_Clamp(CmdGo := (Step = 10), CmdBack := (Step = 40),
          SensOrg := I_ClampOrg, SensEnd := I_ClampEnd,
          TimeOut := T#2S, Reset := ResetPulse);

CASE Step OF
  10: IF Cyl_Clamp.InEnd THEN Step := 20; END_IF;
  ...
  40: IF Cyl_Clamp.InOrg THEN Step := 0; END_IF;
END_CASE;

O_ClampValve := Cyl_Clamp.ValveGo;   (* phần ánh xạ đầu ra *)
```
`I_ClampOrg`, `O_ClampValve` là biến trung gian của phần ánh xạ I/O (chương 5), không phải địa chỉ vật lý.

## Lưu ý theo hãng
- Tên biến ở bài là ví dụ minh họa nguyên lý. FB xi lanh, động cơ dùng trong dự án thật theo quy ước thư viện chuẩn của từng công ty.
- **Omron NJ/NX** có thể viết FB bằng ST hoặc LD; **Inovance H5U** viết FB bằng LD.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
