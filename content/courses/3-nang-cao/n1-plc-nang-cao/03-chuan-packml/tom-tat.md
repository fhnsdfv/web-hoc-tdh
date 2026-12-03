## Ý chính
- **PackML** là cách mô tả thống nhất trạng thái, chế độ và dữ liệu của một máy (unit). Nó do OMAC xây dựng cùng ISA, với phần cốt lõi trong ISA-TR88.00.02, và được đưa lên OPC UA bằng đặc tả OPC 30050.
- **17 trạng thái, 10 lệnh**, đánh số chuẩn:
  - **Trạng thái chờ:** Stopped, Idle, Suspended, Aborted, Held, Complete. Máy đứng yên tới khi có lệnh.
  - **Trạng thái hành động:** các trạng thái còn lại. Xong việc thì tự chuyển nhờ tín hiệu SC.
- **Hold và Suspend:**
  - Hold dành cho điều kiện bên trong máy, ví dụ nạp lại vật tư.
  - Suspend dành cho điều kiện bên ngoài, ví dụ máy sau bị tắc hoặc máy trước hết hàng.
  - Cả hai đều phải lưu giá trị đặt để quay lại sản xuất cho đúng.
- **Stop và Abort:**
  - Stop là dừng có kiểm soát.
  - Abort là dừng nhanh khi lỗi, rồi Clear → Stopped.
  - Abort được ưu tiên cao nhất, sau đó đến Stop.
- **Chế độ:**
  - Các chế độ chuẩn: Production (1), Maintenance (2), Manual (3); số 4 trở lên là chế độ người dùng.
  - Mỗi chế độ là một tập con của mô hình Production.
  - Chỉ được đổi chế độ ở trạng thái chờ có mặt trong cả chế độ cũ lẫn chế độ mới.
- **PackTags** có ba nhóm:
  - Command: bên ngoài ghi vào máy.
  - Status: máy ghi ra.
  - Admin: dữ liệu cho phân tích hiệu suất.
  
  Lệnh luôn gồm giá trị kèm xác nhận (`CntrlCmd` + `CmdChangeRequest`). Tốc độ tính theo số gói chính mỗi phút.
- **Triển khai:**
  - Bộ quản lý chế độ và trạng thái (Siemens LPMLV30, Beckhoff Tc3_PackML_V2, hoặc tự viết) giữ bảng chuyển trạng thái.
  - Người lập trình chỉ viết phần việc của từng trạng thái và báo SC.

## Công thức cần nhớ
```
Stopped –Reset→ Resetting → Idle –Start→ Starting → Execute → Completing → Complete –Reset→ Resetting
Execute –Hold→ Holding → Held –Unhold→ Unholding → Execute
Execute –Suspend→ Suspending → Suspended –Unsuspend→ Unsuspending → Execute
(hầu hết) –Stop→ Stopping → Stopped;   (mọi) –Abort→ Aborting → Aborted –Clear→ Clearing → Stopped
Lệnh: 1 Reset, 2 Start, 3 Stop, 4 Hold, 5 Unhold, 6 Suspend, 7 Unsuspend, 8 Abort, 9 Clear
Chế độ: 1 Production, 2 Maintenance, 3 Manual, 4… người dùng
```

## Tự kiểm tra
1. Máy dán nhãn dừng vì cuộn nhãn sắp hết, cần người thay. Nên dùng Hold hay Suspend?
2. Máy đang Suspended ở chế độ Production. Có chuyển sang Maintenance được không?
3. Vì sao lệnh PackML cần cả `CntrlCmd` lẫn `CmdChangeRequest`?
4. Máy dỡ pallet xử lý kiện 24 chai trên dây chuyền 1000 chai/phút. `MachSpeed` của nó là bao nhiêu?
5. Trong chương trình máy, trạng thái Resetting báo xong bằng cách nào?

<details><summary>Đáp án</summary>
1. Hold: nguyên nhân nằm bên trong máy và cần người vận hành xử lý nhẹ.<br>2. Không: chế độ Maintenance không có trạng thái Suspended, và chỉ được đổi chế độ ở trạng thái chờ có trong cả hai chế độ.<br>3. Để máy không thực hiện một giá trị lệnh đang ghi dở; thư viện Siemens bỏ qua <code>CntrlCmd</code> khi chưa có xác nhận.<br>4. 1000, vì tốc độ tính theo gói chính; số kiện thật là 1000/24 ≈ 41,667 kiện/phút.<br>5. Khi làm xong việc (về gốc, hết lỗi), phần việc đặt SC; bộ quản lý trạng thái bắt sườn lên của SC và chuyển sang Idle.
</details>
