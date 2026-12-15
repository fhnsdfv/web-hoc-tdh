## Ý chính
- **Vòng điều khiển:** PV (giá trị đo), SP (giá trị đặt), bộ điều khiển, MV (đầu ra) tới phần tử chấp hành cuối, nhiễu tải.
- **Vòng hở:** đầu ra cố định, không sửa theo PV. **Vòng kín:** đo PV, so SP, sửa đầu ra liên tục (chế độ tự động).
- **Đóng/ngắt:** PV dao động giữa hai ngưỡng, phần tử chấp hành mau mòn; không hợp quá trình cần chính xác.
- **Ba loại quá trình** (đáp ứng bậc ở chế độ tay): tự cân bằng (lưu lượng), tích phân (mức bể), tự tăng (con lắc ngược). Thông số PID của loại này không hợp loại khác.
- **Thử vòng hở trước khi chỉnh:** loại quá trình, hệ số tĩnh, nhiễu, thời gian chết, hằng số thời gian.

## Công thức cần nhớ
```
Sai lệch = SP − PV (theo chiều tác động)
Vòng kín: cảm biến → bộ điều khiển → phần tử chấp hành → quá trình → cảm biến
```

## Tự kiểm tra
1. Trong bể gia nhiệt, nhiệt độ nước bổ sung là PV, SP hay nhiễu tải?
2. Đổi van 10 % thì mức bể cứ tăng mãi. Đây là loại quá trình gì?
3. Vì sao không nên chỉnh PID khi chưa làm thử nghiệm vòng hở?

<details><summary>Đáp án</summary>
1. Nhiễu tải.<br>2. Quá trình tích phân.<br>3. Chưa biết loại quá trình, thời gian chết, nhiễu, cũng chưa biết thiết bị trường có lỗi không; thông số chọn dễ sai.
</details>
