---
title: "Robot SCARA và robot delta"
sources: [ifr-industrial-robots, wiki-scara, wiki-delta-robot, wiki-industrial-robot]
terms: [scara-robot, delta-robot, pick-and-place, workspace]
verified: false
---

## Mục tiêu bài học
- Hiểu cấu tạo và ý nghĩa tên gọi của robot SCARA.
- Hiểu robot delta là robot song song và vì sao nó nhanh.
- Chọn được giữa SCARA và delta cho bài toán gắp đặt, lắp ráp.

## Lý thuyết

### Robot SCARA
IFR định nghĩa robot SCARA là tay máy có **hai khớp quay song song** để tạo độ mềm trong một mặt phẳng chọn trước.
- SCARA viết tắt của *Selective Compliance Assembly Robot Arm* (hoặc *Articulated Robot Arm*).
- Theo Wikipedia: nhờ các khớp có trục song song, cánh tay **hơi mềm theo phương X–Y** nhưng **cứng theo phương Z**. Đó là "độ mềm chọn lọc". Khi cắm chi tiết vào lỗ, tay tự điều chỉnh nhẹ theo X–Y để khớp với lỗ.
- Ra đời năm 1981, do Sankyo Seiki, Pentel và NEC giới thiệu như một khái niệm mới cho robot lắp ráp.
- SCARA hợp cho việc cần di chuyển ngang chính xác, như lắp ráp. Wikipedia ghi SCARA thường nhanh hơn hệ robot Descartes tương đương.

Cấu hình thường gặp: hai khớp quay trục đứng (vai, khuỷu) cho chuyển động trong mặt phẳng ngang, một trục thẳng đứng lên xuống, và một trục xoay dụng cụ.

### Robot delta
IFR xếp robot delta vào nhóm **robot song song**: các tay của nó tạo thành **chuỗi khép kín**. Theo Wikipedia:
- gồm **ba tay** nối với đế bằng khớp các-đăng;
- dùng các **hình bình hành** trong tay để giữ hướng của dụng cụ không đổi (dụng cụ không bị xoay ngoài ý muốn);
- đế đặt **phía trên** vùng làm việc, **mọi động cơ nằm ở đế**, nên các tay làm bằng vật liệu nhẹ, quán tính phần chuyển động rất nhỏ;
- vì vậy rất nhanh: dùng nhiều trong gắp và đóng gói, có loại đạt tới **300 lần gắp mỗi phút**.

Robot delta do nhóm của giáo sư Reymond Clavel (EPFL) phát minh đầu thập niên 1980 với mục đích thao tác vật **nhỏ, nhẹ** ở **tốc độ rất cao**. Năm 1987 công ty Demaurex mua bản quyền và sản xuất robot delta cho ngành đóng gói.

![Robot SCARA (hai khớp quay song song) và robot delta (ba tay, đế ở trên)](../images/c4-scara-delta.svg)

### So sánh nhanh
| | SCARA | Delta |
|---|---|---|
| Cấu trúc | Chuỗi hở, hai khớp quay song song | Song song, ba tay khép kín |
| Lắp đặt | Đế đặt trên bàn hoặc khung | Treo phía trên vùng làm việc |
| Thế mạnh | Lắp ráp, di chuyển ngang chính xác, cứng theo Z | Gắp vật nhẹ rất nhanh |
| Hướng dụng cụ | Có trục xoay dụng cụ | Hướng dụng cụ được giữ không đổi bởi hình bình hành |

## Ví dụ trên máy thực tế
| Bài toán | Chọn | Lý do |
|---|---|---|
| Cắm linh kiện vào bo mạch, vặn vít từ trên xuống | SCARA | Cứng theo Z, mềm X–Y giúp cắm vào lỗ |
| Nhặt bánh quy từ băng tải xếp vào khay, hàng trăm cái mỗi phút | Delta | Vật nhẹ, cần rất nhanh |
| Gắp hộp 15 kg xếp pallet | Không phải hai loại này | Delta dành cho vật nhẹ; xem robot khớp nối hoặc gantry |

## Lưu ý theo hãng
- Tải trọng, tầm với và chu kỳ gắp chuẩn của SCARA và delta khác nhau nhiều giữa các mã; luôn tra bảng thông số của hãng cho đúng ứng dụng (khóa T4).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
