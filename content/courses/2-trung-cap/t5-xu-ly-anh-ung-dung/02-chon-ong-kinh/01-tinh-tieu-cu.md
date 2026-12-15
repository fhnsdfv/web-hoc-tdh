---
title: "Tính tiêu cự ống kính"
sources: [wiki-angle-of-view, wiki-depth-of-field, keyence-what-is-mv]
terms: [focal-length, field-of-view, working-distance, depth-of-field, f-number]
verified: false
---

## Mục tiêu bài học
- Tính tiêu cự cần từ kích thước cảm biến, khoảng cách làm việc và FOV.
- Hiểu các đánh đổi khi chọn tiêu cự và khoảng cách.
- Kiểm tra độ sâu trường ảnh cho bài toán.

## Lý thuyết

### Công thức
Từ công thức góc nhìn (khóa C5): α = 2·arctan(d / 2f), với *d* là kích thước cảm biến theo một chiều, *f* là tiêu cự. Ở khoảng cách làm việc *WD*, trường nhìn theo chiều đó là FOV = 2·WD·tan(α/2) = WD·d/f. Suy ra:

```
f ≈ d × WD / FOV
```

Đây là công thức gần đúng của ống kính mỏng, đủ để chọn sơ bộ; giá trị chính xác dùng công cụ tính hoặc bảng của hãng ống kính.

![Tiêu cự, kích thước cảm biến, khoảng cách làm việc và FOV](../images/t5-tieu-cu.svg)

### Ví dụ tính
Cảm biến rộng 8,8 mm (theo chiều ngang), FOV ngang cần 100 mm, khoảng cách làm việc 300 mm:
```
f ≈ 8,8 × 300 / 100 = 26,4 mm → chọn ống kính 25 mm
```
Với 25 mm, FOV ở 300 mm là 8,8 × 300 / 25 ≈ 106 mm: vẫn phủ được 100 mm.

### Đánh đổi
- **Tiêu cự ngắn, đặt gần:** gọn, nhưng méo phối cảnh nhiều hơn (chương 2.2).
- **Tiêu cự dài, đặt xa:** phối cảnh ít hơn, nhưng cần nhiều chỗ, ánh sáng phải đi xa hơn.
- **Độ sâu trường ảnh:** cùng khung hình thì DOF chủ yếu do số f quyết định; tăng số f để tăng DOF nhưng ít sáng hơn (khóa C5).

### Kiểm tra lại
1. Tiêu cự gần nhất có bán sẵn → tính lại FOV.
2. Khoảng cách làm việc ≥ khoảng cách lấy nét tối thiểu của ống kính.
3. Ống kính phủ được kích thước cảm biến (vòng ảnh đủ lớn).
4. Độ phân giải của ống kính đủ cho kích thước pixel của camera.

## Ví dụ trên máy thực tế
**Camera trên băng tải, cảm biến 7,1 × 5,3 mm, FOV cần 80 × 60 mm, chỗ lắp cách băng tải tối đa 250 mm:**
- Theo chiều ngang: f ≈ 7,1 × 250 / 80 ≈ 22 mm; theo chiều dọc: 5,3 × 250 / 60 ≈ 22 mm.
- Chọn 16 mm (gần mà nhỏ hơn) → ở 250 mm FOV ≈ 111 × 83 mm, rộng hơn cần; hoặc hạ camera xuống khoảng 180 mm để FOV ≈ 80 × 60 mm.

## Lưu ý theo hãng
- Kích thước cảm biến (mm) lấy theo datasheet camera.
- Tiêu cự, khoảng cách lấy nét tối thiểu, kích thước cảm biến tối đa lấy theo datasheet ống kính.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
