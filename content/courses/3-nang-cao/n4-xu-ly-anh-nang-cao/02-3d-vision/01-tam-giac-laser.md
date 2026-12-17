---
title: "Đo 3D bằng tam giác laser"
sources: [wiki-3d-scanning, wiki-structured-light-scanner, basler-frequency-converter]
terms: [laser-triangulation, point-cloud, line-scan-camera]
verified: false
---

## Mục tiêu bài học
- Hiểu nguyên lý tam giác laser.
- Biết cách quét vạch laser để có đám mây điểm.
- Biết ưu, nhược và ứng dụng.

## Lý thuyết

### Nguyên lý
Wikipedia (3D scanning): máy quét tam giác laser chiếu laser lên vật và dùng camera tìm vị trí điểm laser.
- Tùy vật xa hay gần, điểm laser hiện ở **chỗ khác nhau** trong ảnh.
- **Điểm laser, camera và nguồn laser tạo thành một tam giác**:
  - biết **khoảng cách camera – nguồn laser**;
  - biết **góc** ở đầu laser;
  - góc ở đầu camera tính từ **vị trí điểm laser trong ảnh**.
- Ba dữ kiện đó xác định đầy đủ tam giác, cho ra vị trí điểm laser.

Thường dùng **vạch laser** thay cho một điểm, quét qua vật để thu nhanh hơn. Mỗi ảnh cho một **biên dạng** (profile) dọc vạch; ghép nhiều biên dạng khi vật hoặc cảm biến di chuyển thành **đám mây điểm**.

![Tam giác laser: nguồn laser, camera, vạch laser trên vật](../images/n4-tam-giac-laser.svg)

### Đồng bộ với chuyển động
Muốn ghép biên dạng đúng tỉ lệ dọc chiều chuyển động, mỗi lần chụp phải ứng với một **bước dịch chuyển** cố định. Cách thường dùng: kích chụp theo **encoder** của băng tải. Basler có chức năng **Frequency Converter**: nhân, chia tần số xung encoder để ra tần số kích hợp với ứng dụng (chương 4).

### Ưu, nhược
- **Ưu:** biên dạng chính xác, hợp vật chuyển động đều trên băng tải.
- **Nhược:** cần chuyển động quét; chỗ mà laser chiếu không tới hoặc camera không nhìn thấy điểm laser thì không đo được (tam giác cần cả hai).

## Ví dụ trên máy thực tế
**Kiểm chiều cao keo trên đường viền nắp hộp:**
- Cảm biến tam giác laser đặt trên băng tải; băng tải có encoder.
- Mỗi 0,1 mm băng tải đi được, chụp một biên dạng → đám mây điểm của đường keo.
- Đo chiều cao, bề rộng keo dọc đường viền; chỗ thiếu keo hiện rõ dù màu keo giống màu nắp (điều mà ảnh 2D khó làm).

## Lưu ý theo hãng
- Cảm biến biên dạng laser bán dạng thiết bị liền khối (laser + camera + xử lý); thông số chính: dải đo, độ phân giải theo chiều cao và chiều ngang, tần số biên dạng. Tra datasheet.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
