---
title: "Rơ-le an toàn và PLC an toàn"
sources: [wiki-safety-relay, digikey-safety-relay-vs-plc, lenze-stop-categories, pilz-functional-safety-poster]
terms: [safety-relay, safety-plc, force-guided-contacts, emergency-stop, stop-category, light-curtain]
verified: false
---

## Mục tiêu bài học
- Hiểu vì sao rơ-le thường không dùng được cho chức năng an toàn.
- Biết cấu tạo, nguyên lý rơ-le an toàn.
- So sánh rơ-le an toàn và PLC an toàn, chọn được cho máy.

## Lý thuyết

### Vì sao không dùng rơ-le thường
Wikipedia: tiếp điểm rơ-le thường có thể **dính** sau nhiều lần đóng cắt. Nếu điều đó xảy ra trong mạch dừng khẩn, máy vẫn chạy khi người vận hành nhấn dừng khẩn. Tương tự, PLC thường không được coi là thiết bị an toàn (khóa T1).

### Rơ-le an toàn
- Thiết kế đời đầu dựa trên tổ hợp **ba contactor**: hai rơ-le K1, K2 có **tiếp điểm dẫn hướng cưỡng bức** (force-guided) cùng giám sát nhau. Thiết kế **dư** (redundant) để lỗi đấu dây không làm mất chức năng an toàn (Wikipedia).
- Mỗi rơ-le an toàn **giám sát một chức năng** (dừng khẩn, cửa an toàn, màn sáng…); nối nhiều rơ-le để giám sát cả máy.
- Tài liệu DigiKey (ví dụ Siemens 3SK1): cấu hình bằng **công tắc DIP** theo loại cảm biến (ví dụ đầu ra OSSD của màn sáng, hay dừng khẩn hai kênh); tiếp điểm ra **nối tiếp dư**, được giám sát; một tiếp điểm dính thì rơ-le vào trạng thái lỗi.
- Hai contactor nối tiếp ở mạch động lực, tiếp điểm phụ thường đóng đưa về rơ-le để phát hiện contactor dính.

![Mạch dừng khẩn: nút hai kênh → rơ-le an toàn → hai contactor có phản hồi](../images/n5-safety-relay.svg)

### PLC an toàn
- Gồm CPU an toàn và **mô-đun vào, ra an toàn** (DigiKey: ví dụ S7-1200 F với mô-đun F-DI, F-DO; hoặc I/O phân tán ET 200SP). Lưu ý nhiều PLC an toàn **không có sẵn** I/O an toàn tích hợp.
- Cấu hình bằng **tham số mô-đun an toàn** (ví dụ đầu vào 1oo2: hai tín hiệu ghép thành một tín hiệu logic) và **chương trình an toàn**.
- Linh hoạt: logic phức tạp, nhiều vùng, chẩn đoán qua mạng.

### So sánh (DigiKey)
| | Rơ-le an toàn | PLC an toàn |
|---|---|---|
| Cấu hình | Công tắc DIP, gần như không có phần mềm | Tham số mô-đun + chương trình an toàn |
| Sửa lỗi | Đồng hồ đo là đủ | Cần máy tính, phần mềm |
| Linh hoạt | Thấp | Cao: logic, vùng, mạng |
| Thay thế sau nhiều năm | Dễ | Gắn sâu vào hệ thống |
| Kiểm soát thay đổi | Không có cơ chế kiểm toán cho rơ-le nhỏ: một công tắc DIP bị đổi có thể không ai biết | Cấu hình nằm trong tham số và chương trình an toàn, quản lý bằng phần mềm |

DigiKey nhận xét: với hệ đơn giản (một vùng, một hai khóa liên động) chi phí không chênh rõ; giải pháp **lai** dùng được: rơ-le an toàn lo phần an toàn, PLC thường lo điều khiển máy. Rơ-le an toàn loại cao cấp thường **lập trình được**, gần giống PLC an toàn.

### Dừng khẩn và loại dừng
Mạch an toàn còn phải chọn **loại dừng** (khóa C1, Lenze): loại 0 (cắt nguồn ngay), loại 1 (dừng có điều khiển rồi mới cắt nguồn), loại 2 (dừng có điều khiển, giữ nguồn). Chọn theo đánh giá rủi ro.

## Ví dụ trên máy thực tế
| Máy | Chức năng an toàn | Gợi ý |
|---|---|---|
| Máy ép nhỏ | Dừng khẩn, màn sáng | 1–2 rơ-le an toàn + PLC thường |
| Dây chuyền 5 cửa, 2 robot, nhiều vùng | Nhiều dừng khẩn, cửa, màn sáng, vùng | PLC an toàn hoặc rơ-le an toàn lập trình được |

## Lưu ý theo hãng
- PL đạt được, loại cảm biến hỗ trợ, thời gian phản hồi của rơ-le, PLC an toàn tra datasheet hãng (Pilz, Siemens, Omron…).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
