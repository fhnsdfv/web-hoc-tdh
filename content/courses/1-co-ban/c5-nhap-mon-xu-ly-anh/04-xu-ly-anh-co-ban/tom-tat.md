## Ý chính
- **Luồng xử lý lúc chạy:** chụp → tiền xử lý (lọc) → tách vật → rút thông tin → so sánh với chuẩn → xuất kết quả.
- **Ảnh tốt là bước quan trọng nhất:** camera, ống kính, đèn phải tạo đủ khác biệt cho các bước sau.
- **Kết quả:** đạt/không đạt (loại hàng, báo động); vị trí và hướng cho robot hoặc trục; số đo; chuỗi mã; số đếm.
- **Phân ngưỡng:** pixel < T thành đen, > T thành trắng. Ngưỡng cục bộ hợp khi ánh sáng không đều; Otsu là cách tự chọn T phổ biến.
- **Đếm pixel:** kiểm có/không đơn giản nhất.
- **Blob:** vùng pixel liền nhau có tính chất giống nhau, khác xung quanh; dùng đếm vật, kiểm lỗ, vết bẩn.
- **Cạnh:** chỗ độ sáng đổi đột ngột; nền của phép đo.
- **So khớp mẫu:** tìm chỗ giống ảnh mẫu, kể cả khi vật xoay, bị che một phần, khác kích thước; cho vị trí và góc.
- **Đọc mã, OCR:** đọc mã 1D, 2D và chữ; so với giá trị đích.
- **Gỡ lỗi từ bước đầu:** ảnh đủ tương phản chưa → vật được tìm đúng chưa → mới tới phép đo, phép đọc.

## Công thức cần nhớ
```
Pixel nhị phân = trắng nếu giá trị > T, đen nếu giá trị < T
Có/không:   đếm pixel trong vùng
Đếm, lỗ:    ngưỡng + blob
Kích thước: tìm cạnh + đo → so dung sai
Vị trí:     so khớp mẫu
Mã, chữ:    đọc mã, OCR → so giá trị đích
```

## Tự kiểm tra
1. Kể sáu bước của luồng xử lý.
2. Ảnh sáng không đều từ trái sang phải; ngưỡng toàn cục tách vật không tốt. Đổi sang gì?
3. Chọn công cụ để robot biết vị trí, góc của chi tiết trên băng tải.
4. Hệ đọc sai hạn sử dụng dù chữ in rõ. Kiểm tra gì trước?

<details><summary>Đáp án</summary>
1. Chụp, tiền xử lý, tách vật, rút thông tin, so sánh, xuất kết quả.<br>2. Ngưỡng cục bộ (thích nghi); đồng thời xem lại chiếu sáng cho đều hơn.<br>3. So khớp mẫu.<br>4. Kiểm bước tìm vật, định vị: vùng chữ có được tìm đúng không; trước đó là ảnh có đủ tương phản không.
</details>
