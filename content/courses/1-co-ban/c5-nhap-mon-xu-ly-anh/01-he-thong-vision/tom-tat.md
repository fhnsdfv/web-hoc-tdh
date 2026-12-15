## Ý chính
- **Machine vision:** dùng hình ảnh để kiểm tra và phân tích tự động; ứng dụng chính là kiểm tra, điều khiển quá trình, dẫn hướng robot.
- **Bốn nhóm ứng dụng:**
  - kiểm tra → đạt/không đạt;
  - đo → giá trị so với dung sai;
  - dẫn hướng robot → vị trí và hướng;
  - đọc mã, OCR → chuỗi ký tự.
- **Lợi ích (Keyence):** chất lượng, hiệu suất, giảm nhân công, giảm lãng phí; kiểm inline từng sản phẩm.
- **Bốn thành phần:** chiếu sáng (tạo tương phản), quang học (FOV, tiêu cự, độ sâu trường ảnh), cảm biến ảnh (CMOS, CCD), thuật toán xử lý.
- **Camera thông minh** gộp xử lý vào vỏ camera; **hệ rời** nối camera với máy tính, có thể qua card thu ảnh.
- **Kích chụp:** phần cứng (đường vào của camera) hoặc phần mềm; kích lúc camera chưa sẵn sàng thì bị bỏ qua.
- **EMVA 1288:** tiêu chuẩn đo và trình bày thông số camera, giúp so sánh giữa các hãng.

## Công thức cần nhớ
```
Hệ vision = chiếu sáng + ống kính + cảm biến ảnh + xử lý
Chu trình = kích chụp → chụp → xử lý → kết quả → PLC (loại hàng, robot, báo động)
Khoảng thời gian giữa 2 lần kích ≥ thời gian một lần chụp của camera
```

## Tự kiểm tra
1. Kể bốn nhóm ứng dụng của vision và kết quả mỗi nhóm gửi đi.
2. Thành phần nào quyết định độ tương phản của ảnh?
3. Camera thông minh khác hệ camera nối máy tính ở chỗ nào?
4. Vì sao kích chụp quá nhanh làm sót sản phẩm?

<details><summary>Đáp án</summary>
1. Kiểm tra → đạt/không đạt; đo → giá trị so dung sai; dẫn hướng robot → vị trí, hướng; đọc mã → chuỗi ký tự.<br>2. Chiếu sáng.<br>3. Camera thông minh có phần xử lý ngay trong vỏ camera; hệ rời đưa ảnh về thiết bị xử lý hoặc máy tính (qua card thu ảnh hoặc cổng USB, Gigabit Ethernet).<br>4. Tín hiệu kích tới lúc camera chưa sẵn sàng bị bỏ qua, nên sản phẩm đó không được chụp.
</details>
