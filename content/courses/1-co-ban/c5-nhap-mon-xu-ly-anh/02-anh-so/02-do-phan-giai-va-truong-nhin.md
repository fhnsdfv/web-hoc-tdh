---
title: "Độ phân giải và trường nhìn"
sources: [wiki-image-resolution, wiki-field-of-view, keyence-what-is-mv]
terms: [image-resolution, field-of-view, working-distance, focal-length, pixel]
verified: false
---

## Mục tiêu bài học
- Phân biệt số pixel và độ phân giải không gian.
- Hiểu trường nhìn (FOV), khoảng cách làm việc.
- Tính được một pixel ứng với bao nhiêu mm trên vật.

## Lý thuyết

### Số pixel
Khi nói "độ phân giải" của camera, người ta thường nói **số pixel**, ghi theo hai cách:
- **cột × hàng**, ví dụ 2448 × 2048;
- **tổng số pixel** tính bằng megapixel: nhân số cột với số hàng rồi chia 1 000 000. Ví dụ: 2448 × 2048 = 5 013 504 pixel ≈ 5 MP.

Wikipedia lưu ý: các tiêu chuẩn về camera số gọi đúng tên đại lượng này là **"Number of Total Pixels"** (tổng số pixel), không phải độ phân giải.

### Độ phân giải không gian
Độ phân giải theo nghĩa hẹp là khả năng **phân biệt chi tiết nhỏ**. Ống kính thường ghi độ phân giải bằng **cặp vạch trên mm** (LP/mm): mỗi cặp gồm một vạch tối và một vạch sáng cạnh nhau. Ví dụ 10 vạch trên mm = 5 vạch tối xen 5 vạch sáng = 5 LP/mm.

Như vậy ảnh nét hay không còn phụ thuộc cả ống kính, không chỉ số pixel của cảm biến.

### Trường nhìn và khoảng cách làm việc
- **Trường nhìn (FOV):** vùng trên vật mà camera chụp được.
- **Khoảng cách làm việc:** khoảng cách từ ống kính tới vật.
- Trong machine vision, **tiêu cự ống kính** và **kích thước cảm biến** tạo ra quan hệ cố định giữa trường nhìn và khoảng cách làm việc.
- Keyence: FOV lớn chụp được nhiều vùng một lần; FOV nhỏ phóng đại hơn nhưng mỗi ảnh chứa ít vùng hơn.

![Trường nhìn, khoảng cách làm việc và kích thước một pixel trên vật](../images/c5-fov.svg)

### Một pixel ứng với bao nhiêu mm
Kích thước FOV và kích thước cảm biến ảnh hưởng trực tiếp tới độ phân giải trên vật, một yếu tố quyết định độ chính xác. Số pixel chia đều trên FOV nên:

```
Kích thước 1 pixel trên vật (mm/pixel) = FOV (mm) / số pixel theo chiều đó
```

Ví dụ: FOV ngang 100 mm, camera 2448 pixel ngang → 100 / 2448 ≈ 0,041 mm/pixel.
- Muốn thấy chi tiết nhỏ hơn: **thu nhỏ FOV** (ống kính khác, đặt gần hơn) hoặc **dùng camera nhiều pixel hơn**.
- Thu nhỏ FOV thì vật phải nằm gọn trong vùng nhỏ đó, nên cơ cấu cấp vật phải đặt vật chính xác hơn.

## Ví dụ trên máy thực tế
**Đo đường kính lỗ trên tấm thép 80 × 60 mm:**
- Chọn FOV khoảng 90 × 70 mm để tấm lệch một chút vẫn nằm gọn trong ảnh.
- Camera 1600 × 1200 pixel → 90 / 1600 ≈ 0,056 mm/pixel theo chiều ngang.
- Nếu dung sai lỗ là ±0,05 mm thì một pixel đã gần bằng dung sai → cần camera nhiều pixel hơn hoặc thu nhỏ FOV quanh lỗ.

Ở khóa T5 sẽ học cách chọn camera, ống kính chi tiết theo yêu cầu đo.

## Lưu ý theo hãng
- Datasheet camera ghi số pixel ngang × dọc và kích thước pixel trên cảm biến; datasheet ống kính ghi tiêu cự, khoảng cách làm việc tối thiểu. Hãng vision thường có công cụ tính FOV theo tiêu cự và khoảng cách.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
