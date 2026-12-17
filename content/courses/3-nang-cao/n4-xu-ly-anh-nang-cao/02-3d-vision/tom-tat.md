## Ý chính
- **Tam giác laser:** laser, camera, điểm laser tạo tam giác; biết khoảng cách camera – laser, góc ở laser, góc ở camera (từ vị trí điểm trong ảnh) → vị trí điểm. Quét vạch laser + encoder → đám mây điểm.
- **Ánh sáng cấu trúc:** chiếu sọc, lưới; độ méo của mẫu → hình dạng 3D; nguồn sáng không kết hợp; cả vùng không cần quét.
- **Stereo:** hai camera lệch nhau; chỉnh song song → tìm tương ứng → bản đồ độ lệch → đám mây điểm có thang đo.
- **ToF:** đo thời gian khứ hồi của ánh sáng cho từng pixel; điều biến pha (mơ hồ theo chu kỳ) hoặc xung + màn trập. Laser ToF: khoảng cách = c·t/2.
- **Basler blaze-101:** cảm biến Sony IMX556, VCSEL hồng ngoại gần, laser loại 1.
- **Chọn:** biên dạng chính xác, vật chạy đều → tam giác laser; vật đứng yên, chi tiết → ánh sáng cấu trúc; cảnh nhiều chi tiết, không muốn chiếu → stereo; đo chiều cao thô, đếm → ToF.

## Công thức cần nhớ
```
Laser ToF: d = c · t / 2
Tam giác: biết cạnh camera–laser + 2 góc → vị trí điểm
```

## Tự kiểm tra
1. Vì sao máy quét tam giác laser cần đồng bộ encoder khi đo vật trên băng tải?
2. Stereo cần tìm cái gì giữa hai ảnh?
3. Kiểm chiều cao keo trên nắp, băng tải chạy đều: chọn công nghệ nào?

<details><summary>Đáp án</summary>
1. Mỗi biên dạng phải ứng với một bước dịch chuyển cố định để đám mây điểm đúng tỉ lệ dọc chiều chuyển động.<br>2. Các điểm tương ứng (cùng một điểm của vật trên hai ảnh) để tính độ lệch.<br>3. Tam giác laser (cảm biến biên dạng) đồng bộ encoder.
</details>
