---
title: "Màn trập, thời gian phơi sáng và vật chuyển động"
sources: [basler-shutter-types, basler-exposure-time, basler-triggered-acquisition, ni-mv-lighting]
terms: [global-shutter, rolling-shutter, exposure-time, motion-blur, strobe-lighting, camera-trigger]
verified: false
---

## Mục tiêu bài học
- Phân biệt màn trập toàn cục và màn trập cuốn.
- Tính độ nhòe do chuyển động theo thời gian phơi sáng.
- Biết giải pháp cho vật chạy nhanh: màn trập toàn cục, đèn chớp, phơi sáng ngắn.

## Lý thuyết

### Thời gian phơi sáng
Basler: thời gian phơi sáng là khoảng thời gian cảm biến **hứng ánh sáng** khi chụp. Phơi sáng dài thì ảnh sáng hơn; nhưng nếu vật di chuyển trong lúc phơi sáng thì ảnh **nhòe**.

### Màn trập toàn cục và màn trập cuốn (Basler)
| | Toàn cục (global) | Cuốn (rolling) |
|---|---|---|
| Phơi sáng | **Mọi pixel** bắt đầu và kết thúc phơi sáng **cùng lúc** | Các hàng phơi sáng **lần lượt**, lệch nhau một khoảng tRow |
| Vật chạy nhanh | Rất hợp | Có thể **méo ảnh** (hiệu ứng màn trập cuốn) |
| Ưu điểm khác | – | Nhiễu thường thấp hơn |
| Khắc phục méo | – | Basler khuyên dùng **đèn chớp**; camera có tín hiệu ra "Flash Window" để điều khiển đèn |

Kiểu lai **GRR** (Global Reset Release): mọi pixel bắt đầu phơi sáng cùng lúc nhưng kết thúc lệch nhau theo hàng; Basler ghi **bắt buộc dùng đèn chớp**, nếu không độ sáng ảnh sẽ khác nhau từ trên xuống dưới.

![Màn trập toàn cục và màn trập cuốn: thời điểm phơi sáng từng hàng](../images/t5-man-trap.svg)

### Tính độ nhòe
Trong thời gian phơi sáng *t*, vật chạy tốc độ *v* đi được *v·t*. Chia cho kích thước một pixel trên vật:

```
Độ nhòe (pixel) = v (mm/s) × t (s) / (mm/pixel)
```

Ví dụ: băng tải 500 mm/s, 0,05 mm/pixel, phơi sáng 1 ms → 500 × 0,001 / 0,05 = **10 pixel** nhòe. Muốn dưới 1 pixel thì phơi sáng ≤ 0,1 ms.

Phơi sáng ngắn làm ảnh tối, nên phải tăng ánh sáng: dùng **đèn chớp cường độ cao** trong thời gian ngắn. NI cũng nêu đèn chớp công suất cao là một cách lấn át ánh sáng môi trường (khóa C5).

### Kích chụp và tốc độ khung hình
- Kích chụp bằng phần cứng hoặc phần mềm (khóa C5); với vật trên băng tải, kích bằng cảm biến qua đầu vào camera để chụp đúng vị trí.
- Không kích nhanh hơn tốc độ khung hình tối đa: tín hiệu kích tới lúc camera chưa sẵn sàng sẽ bị **bỏ qua** (Basler).
- Thời gian đọc cảm biến phụ thuộc **chiều cao ROI**: ROI thấp hơn thì đọc nhanh hơn (Basler).

## Ví dụ trên máy thực tế
**Kiểm nắp chai trên băng tải 1 m/s, 0,1 mm/pixel:**
- Phơi sáng 1 ms → 1000 × 0,001 / 0,1 = 10 pixel nhòe: không dùng được.
- Chọn camera màn trập toàn cục, phơi sáng 50 µs → 0,5 pixel; dùng đèn chớp đồng bộ theo tín hiệu phơi sáng của camera để đủ sáng.
- Cảm biến quang báo chai tới → kích chụp phần cứng.

## Lưu ý theo hãng
- Loại màn trập, tRow, tín hiệu Flash Window, Exposure Active tùy model; tra bảng thông số của camera (Basler có bảng theo từng model).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
