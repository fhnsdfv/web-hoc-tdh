---
title: "Function và function block"
sources: [codesys-pou-help, omron-w501-nj-nx-software, wiki-iec-61131-3]
terms: [function-plc, function-block, instance, local-variable, global-variable]
verified: false
---

## Mục tiêu bài học
- Biết các loại biến khai báo trong một POU.
- Hiểu instance: mỗi lần dùng FB là một bản sao có bộ nhớ riêng.
- Chọn được khi nào viết function, khi nào viết function block.

## Lý thuyết

### Hai phần của một POU
CODESYS mô tả trình soạn thảo của function và FB gồm hai phần:
- **Phần khai báo:** dòng đầu `FUNCTION_BLOCK <tên>` hoặc `FUNCTION <tên> : <kiểu>`, sau đó là các biến.
- **Phần thực thi:** mã viết bằng LD, FBD, ST…

Bảng biến cục bộ (Omron W501) gồm các loại:

| Loại biến | Từ khóa IEC | Vai trò |
|---|---|---|
| Biến vào | `VAR_INPUT` | Nhận giá trị từ nơi gọi |
| Biến ra | `VAR_OUTPUT` | Trả giá trị ra nơi gọi |
| Biến vào-ra | `VAR_IN_OUT` | Dùng chung một biến với nơi gọi, FB đọc và ghi trực tiếp lên biến đó |
| Biến nội | `VAR` | Chỉ dùng bên trong |
| Biến ngoài | `VAR_EXTERNAL` | Tham chiếu biến toàn cục (bài 3.2: nên tránh) |

### Instance
FB luôn được gọi qua một **instance**, là một bản sao của FB:

```
VAR
  Cyl_Push : FB_Cylinder;   (* khai báo instance *)
  Cyl_Lift : FB_Cylinder;
END_VAR

Cyl_Push(CmdGo := PushCmd, SensEnd := X_PushEnd, ...);
IF Cyl_Push.Alarm THEN ... END_IF;   (* đọc biến ra: <instance>.<biến> *)
```

- Gọi FB chỉ làm thay đổi giá trị của **chính instance đó** (CODESYS).
- Biến ra và biến nội **giữ nguyên** sau khi FB chạy xong, tới lần gọi sau. Vì thế cùng một đầu vào, FB có thể cho đầu ra khác nhau, tùy trạng thái đang nhớ.
- W501: biến vào, ra của một instance chỉ truy cập được trong program chứa instance đó, không truy cập được từ instance FB khác.

![Hai instance của cùng một FB, mỗi instance có bộ nhớ riêng](../images/t1-instance.svg)

### Function
- Trả về **đúng một** giá trị (có thể là mảng, cấu trúc); tên function chính là biến ra.
- **Không lưu trạng thái**: biến nội không giữ giá trị tới lần gọi sau; cùng đầu vào thì cùng đầu ra.
- CODESYS: function không được dùng biến toàn cục, địa chỉ. W501: trong function không dùng được FB.
- Trong ST, gọi function như một toán hạng trong biểu thức: `Level_mm := F_Scale(RawLevel, 0, 6000, 0.0, 1500.0);`

### Chọn function hay FB
| Cần | Chọn |
|---|---|
| Phép tính thuần: đổi thang đo, giới hạn, chuyển đơn vị | Function |
| Nhớ trạng thái: timer, đếm, chốt lỗi, trình tự của một thiết bị | Function block |
| Nhiều thiết bị giống nhau (10 xi lanh, 4 động cơ) | Một FB, nhiều instance |

W501 lưu ý: FB luôn chạy khi được gọi; muốn FB chỉ chạy khi có điều kiện thì phải tự định nghĩa một biến vào làm điều kiện thực thi.

## Ví dụ trên máy thực tế
**Máy có 8 xi lanh giống nhau:**
- Cách cũ (khóa C3): chép 8 lần cụm rung điều khiển xi lanh, đổi địa chỉ từng cụm. Sửa logic một lần phải sửa 8 chỗ, rất dễ sót.
- Cách dùng FB: viết `FB_Cylinder` một lần, khai báo 8 instance. Sửa logic trong FB thì cả 8 instance cùng được sửa.

## Lưu ý theo hãng
- **Omron NJ/NX:** FB, function của người dùng gọi là user-defined FB, user-defined function; của hãng gọi là FB instruction, FUN instruction (W501).
- **Inovance H5U:** FB/FC viết bằng ladder; cách khai báo biến, giới hạn số instance tra manual lập trình H5U.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
