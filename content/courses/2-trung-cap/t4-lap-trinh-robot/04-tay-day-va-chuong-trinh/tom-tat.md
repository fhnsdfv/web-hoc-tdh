## Ý chính
- **Tay dạy:** màn hình, phím, cần JOG, nút dừng khẩn cấp, nút cho phép 3 vị trí.
- **Chế độ tay (ABB S4Cplus):** ≤ 250 mm/s; robot dừng khi nút cho phép bị ấn hết hoặc nhả hoàn toàn. **Tự động:** người ngoài cell, cửa đóng.
- **Dạy điểm:** chọn dụng cụ và hệ phôi → JOG → lưu điểm → chạy thử chậm.
- **Chương trình gắp – đặt:** chờ điều kiện → tiếp cận (khớp, bay) → vào (thẳng, dừng) → I/O + chờ xác nhận → rút ra → báo xong.
- **RAPID:** `WaitDI` (có `\MaxTime`), `SetDO`. Mọi lệnh chờ nên có thời gian tối đa.

## Công thức cần nhớ
```
Chờ → Tiếp cận → Vào (fine) → I/O → Ra → Báo xong
WaitDI di, 1 \MaxTime:=2;   SetDO do, 1;
```

## Tự kiểm tra
1. Ở chế độ tay, kỹ thuật viên hoảng và bóp chặt nút cho phép. Robot làm gì?
2. Vì sao lệnh chờ tay gắp đóng cần `\MaxTime`?
3. Kể đúng thứ tự 6 phần của chương trình gắp – đặt.

<details><summary>Đáp án</summary>
1. Dừng: nút cho phép 3 vị trí ấn hết cũng dừng mọi chuyển động.<br>2. Nếu tay gắp kẹt hay cảm biến lỗi, robot sẽ chờ mãi; có thời gian tối đa thì báo lỗi rõ ràng.<br>3. Chờ điều kiện, tiếp cận, vào điểm làm việc, tác động I/O và chờ xác nhận, rút ra, báo xong.
</details>
