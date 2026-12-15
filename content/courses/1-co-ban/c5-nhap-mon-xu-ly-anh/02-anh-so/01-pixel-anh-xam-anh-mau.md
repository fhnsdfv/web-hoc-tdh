---
title: "Pixel, ảnh xám và ảnh màu"
sources: [wiki-pixel, wiki-grayscale, wiki-image-sensor, keyence-what-is-mv]
terms: [pixel, grayscale, image-sensor, contrast]
verified: false
---

## Mục tiêu bài học
- Hiểu ảnh số là một lưới pixel, mỗi pixel là một con số.
- Tính được số mức xám, số màu theo số bit trên pixel.
- Biết cảm biến CCD, CMOS và cách camera màu tạo ra màu.

## Lý thuyết

### Ảnh số là lưới pixel
**Pixel** (điểm ảnh) là phần tử nhỏ nhất có thể đánh địa chỉ của ảnh raster. Ảnh từ camera là một lưới hình chữ nhật gồm các cột và hàng pixel; mỗi pixel lưu **một con số** (ảnh xám) hoặc **một bộ số** (ảnh màu). Phần mềm vision không "nhìn" ảnh như người, nó chỉ tính toán trên các con số này.

![Ảnh số là lưới pixel, mỗi pixel ảnh xám 8 bit là một số từ 0 đến 255](../images/c5-pixel.svg)

### Số bit trên pixel
Số màu (hoặc số mức xám) một pixel biểu diễn được phụ thuộc **số bit trên pixel** (bpp). Mỗi bit thêm vào làm số mức tăng gấp đôi:

| Số bit | Số mức | Ghi chú |
|---|---|---|
| 1 bit | 2¹ = 2 | Chỉ đen hoặc trắng (ảnh nhị phân) |
| 8 bit | 2⁸ = 256 | Ảnh xám phổ biến |
| 24 bit | 2²⁴ | Ảnh màu: 8 bit cho mỗi thành phần đỏ, lục, lam (RGB) |

### Ảnh xám
Ảnh xám chỉ lưu **cường độ sáng**, không có thông tin màu. Giá trị pixel thường nằm trong khoảng **0 đến 255**: 0 là đen (yếu nhất), 255 là trắng (mạnh nhất). Ảnh xám khác ảnh nhị phân 1 bit: ảnh xám có nhiều mức xám ở giữa.

Với vision, **độ tương phản** chính là độ chênh giá trị xám giữa vật cần kiểm và nền. Chênh càng lớn, thuật toán càng dễ tách vật ra khỏi nền (chương 3, 4).

### Ảnh màu
Ảnh màu thường lưu ba thành phần **R, G, B** cho mỗi pixel. Phần lớn camera màu dùng **bộ lọc Bayer**: một lớp lọc màu phủ trên cảm biến đơn sắc, mỗi điểm cảm biến chỉ nhận một màu. Mẫu Bayer xếp kiểu bàn cờ, cứ một điểm đỏ và một điểm lam thì có hai điểm lục.

### Cảm biến ảnh: CCD và CMOS
Cảm biến ảnh biến ánh sáng thành tín hiệu điện. Hai loại chính:

| | CCD | CMOS |
|---|---|---|
| Cách đọc | Điện tích dồn từng hàng về vài bộ khuếch đại ở mép chip | Mỗi pixel có bộ khuếch đại riêng |
| Đặc điểm (theo Wikipedia) | Dùng trong camera truyền hình cao cấp | Có thể ít linh kiện hơn, tốn ít điện hơn, đọc nhanh hơn; thường rẻ hơn |

Vì mỗi pixel CMOS có thêm bộ khuếch đại nên diện tích hứng sáng bị giảm; cảm biến CMOS bù lại bằng **vi thấu kính** đặt trước mỗi điểm ảnh để gom ánh sáng.

## Ví dụ trên máy thực tế
**Kiểm tra có nắp chai hay không, camera xám 8 bit:**
- Nắp màu trắng: pixel vùng nắp có giá trị khoảng 200.
- Không có nắp, vùng đó là miệng chai tối: khoảng 40.
- Chênh lệch rất lớn → chỉ cần đếm số pixel sáng hơn một ngưỡng (ví dụ 120) trong vùng nắp là biết có nắp hay không.

Các giá trị 200, 40, 120 ở đây chỉ là số minh họa; trên máy thật phải đo từ ảnh chụp với chiếu sáng thực tế.

Nếu nắp và chai cùng màu, ảnh xám có thể không đủ tương phản; khi đó phải đổi cách chiếu sáng hoặc dùng camera màu (chương 3).

## Lưu ý theo hãng
- Bảng thông số camera ghi loại cảm biến (CMOS hay CCD), đơn sắc hay màu, và số bit đầu ra; tra datasheet của camera trước khi chọn (khóa T5).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
