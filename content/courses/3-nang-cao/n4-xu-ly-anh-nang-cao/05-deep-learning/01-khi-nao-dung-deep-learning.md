---
title: "Khi nào dùng deep learning thay thuật toán truyền thống"
sources: [wiki-machine-vision, wiki-cnn, wiki-anomaly-detection]
terms: [deep-learning, cnn, inference, training-data, visual-inspection]
verified: false
---

## Mục tiêu bài học
- Hiểu deep learning khác thuật toán vision truyền thống ở đâu.
- Đánh giá được bài toán nào nên dùng deep learning.
- Biết các chi phí đi kèm: dữ liệu, phần cứng.

## Lý thuyết

### Vision truyền thống cần "khác biệt đơn giản"
Wikipedia (machine vision): vision truyền thống thường cần phần "vật lý" (chiếu sáng, quang học) tạo ra **khác biệt đơn giản, tin cậy** giữa lỗi và hàng tốt, ví dụ lỗi tối, hàng tốt sáng (khóa C5, T5). Lý do thường gặp khiến bài toán **không làm được** là không tạo được khác biệt đơn giản đó.

### Deep learning
- Deep learning **bỏ yêu cầu khác biệt đơn giản**: "nhìn" vật gần giống cách người nhìn, làm được những bài toán trước đây không tự động hóa được.
- Hệ thống **học từ nhiều ảnh** trong giai đoạn **huấn luyện**, rồi kiểm tra trong lúc chạy, gọi là **suy luận** (inference).
- Huấn luyện và suy luận đòi hỏi **năng lực xử lý cao hơn**.

**Mạng nơ-ron tích chập** (CNN) là loại mạng hay dùng cho ảnh: tự học các bộ lọc (kernel) tối ưu, trong khi thuật toán truyền thống dùng bộ lọc **thiết kế bằng tay**; CNN cần tương đối ít tiền xử lý (Wikipedia).

![Truyền thống: kỹ sư chọn công cụ, đặt ngưỡng; deep learning: học từ ảnh](../images/n4-truyen-thong-va-dl.svg)

### Chọn cách nào
| Tình huống | Nên dùng |
|---|---|
| Đo kích thước, định vị chính xác, đọc mã | Truyền thống (tìm cạnh, so khớp mẫu, đọc mã): kết quả số, giải thích được |
| Lỗi có khác biệt rõ dưới chiếu sáng hợp lý | Truyền thống |
| Lỗi đa dạng, bề mặt tự nhiên (gỗ, vải), không tạo được khác biệt đơn giản | Deep learning |
| Phân loại sản phẩm có biến thể ngoại hình lớn | Deep learning |

Thường **kết hợp**: định vị, đo bằng công cụ truyền thống; phân loại lỗi khó bằng deep learning.

Bảng là định hướng rút từ mô tả trên; quyết định cuối cùng dựa trên thử nghiệm với ảnh thật của dây chuyền.

### Chi phí đi kèm
- **Dữ liệu:** cần nhiều ảnh, nhiều trường hợp; với học có giám sát còn cần **gán nhãn**.
- **Phần cứng:** xử lý mạnh hơn (CPU, GPU, FPGA, Wikipedia).
- **Kiểm chứng:** phải kiểm trên tập ảnh độc lập với ảnh huấn luyện và theo dõi khi sản phẩm, chiếu sáng thay đổi (bài 5.2).

## Ví dụ trên máy thực tế
**Kiểm vết nứt trên gạch men có vân đá tự nhiên:**
- Vân đá khác nhau từng viên → phân ngưỡng, blob bắt nhầm vân là lỗi.
- Dùng deep learning học từ ảnh gạch tốt và gạch lỗi; định vị viên gạch vẫn dùng công cụ truyền thống.

## Lưu ý theo hãng
- Các hãng vision có công cụ deep learning riêng (phân loại, phát hiện lỗi, phân vùng); yêu cầu phần cứng và số ảnh tối thiểu khác nhau, tra tài liệu.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
