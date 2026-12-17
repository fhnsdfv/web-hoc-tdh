---
title: "Camera ToF và chọn công nghệ 3D"
sources: [wiki-tof-camera, basler-blaze-101, wiki-3d-scanning]
terms: [time-of-flight, point-cloud, laser-triangulation, structured-light, stereo-vision]
verified: false
---

## Mục tiêu bài học
- Hiểu nguyên lý camera đo thời gian bay (ToF).
- Biết các lưu ý an toàn, nhiễu của ToF.
- Chọn được công nghệ 3D theo bài toán.

## Lý thuyết

### Camera ToF
Wikipedia: camera ToF đo **khoảng cách tới từng điểm của ảnh** dựa trên **thời gian khứ hồi** của tín hiệu sáng nhân tạo. Hai cách thường gặp:
- **Điều biến sóng mang:** đo **độ lệch pha** của sóng mang giữa phát và thu. Nhược điểm: khoảng cách đo được bị lặp theo chu kỳ sóng mang (mơ hồ khoảng cách).
- **Xung + màn trập:** màn trập trong cảm biến đóng mở cùng nhịp xung sáng; lượng ánh sáng bị chặn phụ thuộc khoảng cách, từ đó tính khoảng cách. Phần lớn cảm biến ToF dựa trên nguyên lý này.

Với máy quét laser ToF: khoảng cách = c·t/2 (t là thời gian khứ hồi); độ chính xác phụ thuộc đo t chính xác tới đâu.

![Camera ToF: phát sáng, đo thời gian khứ hồi cho từng pixel](../images/n4-tof.svg)

### Ví dụ thiết bị: Basler blaze-101
- Cảm biến **Sony DepthSense IMX556**.
- Nguồn sáng **VCSEL** phát **ánh sáng laser hồng ngoại gần, không nhìn thấy**; xếp **laser loại 1** theo IEC 60825-1.
- Tài liệu có phần riêng về **độ chính xác, độ lặp lại** và **khả năng chịu ánh sáng môi trường**.

### Chọn công nghệ 3D
| Yêu cầu | Gợi ý | Lý do (từ nguyên lý) |
|---|---|---|
| Biên dạng chính xác, vật chạy đều | Tam giác laser | Quét theo chuyển động, đồng bộ encoder |
| Chi tiết nhỏ, vật đứng yên, bin picking | Ánh sáng cấu trúc | Cả vùng một lần, chi tiết tốt |
| Cảnh có nhiều chi tiết, không muốn chiếu mẫu | Stereo | Dựa trên điểm tương ứng giữa hai ảnh |
| Đếm, phát hiện vật, đo chiều cao thô | ToF | Mỗi pixel một khoảng cách, không cần quét |

Bảng là gợi ý suy ra từ nguyên lý; luôn thử với vật thật (bề mặt, màu, độ bóng) và kiểm độ chính xác theo yêu cầu.

## Ví dụ trên máy thực tế
**Robot xếp hộp carton lên pallet, kiểm chiều cao chồng hộp:**
- Camera ToF nhìn xuống pallet: đo chiều cao từng vùng, phát hiện hộp lệch, đổ.
- Độ chính xác vài mm là đủ cho việc này; không cần ánh sáng cấu trúc đắt hơn.

Mức "vài mm" là giả định cho ví dụ; độ chính xác thật xem bảng thông số thiết bị.

## Lưu ý theo hãng
- Camera có laser phải tuân thủ cấp an toàn laser ghi trong tài liệu (blaze-101: loại 1); kiểm nhãn laser khi lắp vào máy.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
