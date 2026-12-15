---
title: "Định nghĩa và lịch sử"
sources: [ifr-industrial-robots, wiki-industrial-robot, wiki-scara, wiki-delta-robot]
terms: [industrial-robot, manipulator, degree-of-freedom]
verified: false
---

## Mục tiêu bài học
- Nêu được định nghĩa robot công nghiệp theo ISO 8373 và giải thích từng ý trong định nghĩa.
- Phân biệt robot công nghiệp với máy tự động thông thường.
- Biết các mốc lịch sử chính của robot công nghiệp.

## Lý thuyết

### Định nghĩa
Liên đoàn Robot Quốc tế (IFR) dùng định nghĩa của ISO 8373:2021. Robot công nghiệp là:

> tay máy đa năng, lập trình lại được, điều khiển tự động, lập trình được theo **ba trục trở lên**; có thể đặt cố định hoặc gắn trên nền di động; dùng cho tự động hóa trong môi trường công nghiệp.

IFR giải thích các từ khóa:

| Từ khóa | Nghĩa |
|---|---|
| **Lập trình lại được** | Đổi được chuyển động và chức năng phụ **mà không phải sửa cơ khí** |
| **Đa năng** | Chuyển sang ứng dụng khác được, **có** thay đổi cơ khí (ví dụ thay dụng cụ) |
| **Tay máy** | Cơ cấu gồm các khâu nối với nhau bằng khớp quay hoặc khớp trượt |
| **Trục** | Hướng dùng để chỉ chuyển động của robot, tịnh tiến hoặc quay |

### Robot khác máy chuyên dùng ở đâu
Một máy gắp chi tiết dùng hai xi lanh khí nén cũng "tự động", nhưng muốn đổi vị trí gắp phải chỉnh cữ chặn cơ khí. Robot thì chỉ cần **dạy lại điểm** hoặc sửa chương trình. Đó là ý "lập trình lại được" trong định nghĩa.

Theo IFR, hiệu năng robot ngày càng cao và dễ dùng hơn, nhà sản xuất còn cung cấp các cell robot cấu hình chuẩn, tích hợp nhanh vào dây chuyền có sẵn. Nhờ vậy cả sản xuất **sản lượng nhỏ** cũng tự động hóa được hiệu quả trong các việc như hàn, cắt, lắp ráp linh hoạt, đóng gói, xếp pallet.

### Các mốc lịch sử
Theo bài viết về robot công nghiệp trên Wikipedia và các bài liên quan:

| Năm | Sự kiện |
|---|---|
| 1954 | George Devol nộp đơn sáng chế robot đầu tiên (được cấp năm 1961) |
| 1956 | Devol và Joseph Engelberger lập Unimation, công ty đầu tiên sản xuất robot |
| 1973 | KUKA làm robot đầu tiên, FAMULUS, một trong những robot khớp nối đầu tiên có sáu trục dẫn động điện cơ |
| 1981 | Sankyo Seiki, Pentel và NEC giới thiệu robot SCARA cho lắp ráp, phát triển dưới sự hướng dẫn của giáo sư Hiroshi Makino |
| Đầu thập niên 1980 | Nhóm của giáo sư Reymond Clavel (EPFL, Thụy Sĩ) phát minh robot delta |
| 1996 | J. Edward Colgate và Michael Peshkin (Đại học Northwestern) phát minh cobot |

![Các mốc lịch sử robot công nghiệp](../images/c4-lich-su.svg)

## Ví dụ trên máy thực tế
**Robot hay không?**

| Thiết bị | Có phải robot công nghiệp theo ISO 8373? |
|---|---|
| Cánh tay 6 trục gắp chi tiết, đổi chương trình được | Có |
| Máy gắp 2 trục khí nén, vị trí chỉnh bằng cữ chặn | Không: không lập trình lại được, ít hơn 3 trục |
| Cụm 3 trục servo XYZ có bộ điều khiển chạy chương trình điểm | Có: robot tọa độ Descartes (chương 2) |

## Lưu ý theo hãng
- IFR thống kê hằng năm số robot công nghiệp đa năng lắp mới ở khoảng 40 nước, theo lĩnh vực ứng dụng, ngành, loại robot. Kết quả công bố trong báo cáo *World Robotics – Industrial Robots*.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
