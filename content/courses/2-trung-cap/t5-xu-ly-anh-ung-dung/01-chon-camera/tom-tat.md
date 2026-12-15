## Ý chính
- **Từ yêu cầu tới camera:** FOV (vật + dư) → kích thước nhỏ nhất → số pixel phủ (lựa chọn thiết kế) → mm/pixel → số pixel cần.
- **Dưới pixel:** tìm cạnh nội suy dưới một pixel; cần ảnh tốt (NI: đèn nền đơn sắc).
- **ROI** nhỏ giúp xử lý nhanh; chiều cao ROI ảnh hưởng thời gian đọc cảm biến (Basler).
- **Thông số camera** so sánh theo EMVA 1288.
- **Màn trập:** toàn cục (mọi hàng cùng lúc, hợp vật nhanh); cuốn (lệch theo hàng, vật nhanh bị méo, nhiễu thấp hơn); GRR bắt buộc đèn chớp.
- **Nhòe** = v × t / (mm/pixel); giảm bằng phơi sáng ngắn + đèn chớp mạnh.
- **Kích chụp:** không nhanh hơn tốc độ khung hình; kích lúc chưa sẵn sàng bị bỏ qua.

## Công thức cần nhớ
```
mm/pixel ≤ kích thước nhỏ nhất / số pixel phủ
Số pixel ≥ FOV / (mm/pixel)
Nhòe (pixel) = v · t_phơi sáng / (mm/pixel)
```

## Tự kiểm tra
1. FOV 50 mm, muốn 0,02 mm/pixel. Cần bao nhiêu pixel theo chiều đó?
2. Băng tải 300 mm/s, 0,05 mm/pixel. Phơi sáng tối đa bao nhiêu để nhòe ≤ 1 pixel?
3. Camera màn trập cuốn chụp chai chạy nhanh bị méo xiên. Sửa thế nào?

<details><summary>Đáp án</summary>
1. 50 / 0,02 = 2500 pixel.<br>2. t ≤ 0,05 / 300 ≈ 0,17 ms.<br>3. Dùng đèn chớp (Basler khuyên), hoặc đổi sang camera màn trập toàn cục.
</details>
