---
title: "Cảm biến quang"
sources: [wiki-photoelectric-sensor, keyence-sensor-basics, kuphaldt-lia]
terms: [photoelectric-sensor, through-beam, retroreflective, diffuse-reflective, sensing-distance, sensor]
verified: false
---

## Mục tiêu bài học
- Phân biệt ba kiểu cảm biến quang cơ bản: thu phát riêng, phản xạ gương, phản xạ khuếch tán.
- Hiểu chế độ sáng tác động (light-on) và tối tác động (dark-on).
- Chọn được kiểu cảm biến quang theo vật và vị trí lắp.

## Lý thuyết

### Nguyên lý
Keyence mô tả: cảm biến quang có **bộ phát** ánh sáng và **bộ thu**. Nó phát hiện vật dựa vào lượng ánh sáng tới được bộ thu nhiều hay ít. Ánh sáng thường là hồng ngoại.

### Ba kiểu cơ bản
| Kiểu | Bố trí | Phát hiện khi | Ghi chú |
|---|---|---|---|
| **Thu phát riêng** (through-beam) | Bộ phát và bộ thu đặt đối diện | Vật **chắn** tia sáng | Hai đầu phải đi dây riêng, căn thẳng trục |
| **Phản xạ gương** (retro-reflective) | Phát và thu chung một đầu, đối diện là tấm phản xạ | Vật **chắn** tia đi và về | Chỉ đi dây một đầu |
| **Phản xạ khuếch tán** (diffuse) | Phát và thu chung một đầu, không có tấm phản xạ | Tia sáng **phản xạ từ chính vật** về bộ thu | Phụ thuộc màu và bề mặt vật |

Keyence còn liệt kê các kiểu chuyên dụng:
- **phản xạ giới hạn:** bộ phát và bộ thu đặt nghiêng, chỉ phát hiện vật trong vùng hai trục quang cắt nhau;
- **đặt khoảng cách:** phát hiện vật ở một khoảng cách nhất định dựa vào góc của tia phản xạ;
- **phát hiện độ bóng:** phân biệt bề mặt bóng và mờ theo cách tia sáng phản xạ.

![Ba kiểu cảm biến quang: thu phát riêng, phản xạ gương, phản xạ khuếch tán](../images/c2-cam-bien-quang.svg)

### Sáng tác động và tối tác động
- **Sáng tác động (light-on, light operate):** đầu ra bật khi bộ thu **nhận được** ánh sáng.
- **Tối tác động (dark-on, dark operate):** đầu ra bật khi bộ thu **không nhận được** ánh sáng.

Ví dụ với kiểu thu phát riêng: muốn đầu ra bật khi **có vật** (vật chắn tia) thì chọn **dark-on**.

### Cấu tạo và nhiễu
Bài viết về cảm biến quang trên Wikipedia chia theo cấu tạo:
- loại **tích hợp** (quang học và mạch điện tử trong một thân), chỉ cần cấp nguồn;
- loại **đầu quang rời**, mạch đặt trong tủ, đầu cảm biến nhỏ;
- **cáp quang** khi chỗ lắp quá chật hoặc môi trường quá khắc nghiệt.

Ánh sáng mạnh như nắng có thể gây nhiễu, nên cần che chắn và lọc phù hợp.

## Ví dụ trên máy thực tế
| Bài toán | Chọn | Lý do |
|---|---|---|
| Đếm hộp nhiều màu trên băng tải | Thu phát riêng | Hộp chắn tia sáng là phát hiện được, không phụ thuộc màu hộp |
| Phát hiện thùng carton qua cửa rộng 3 m | Phản xạ gương | Chỉ đi dây một đầu, khoảng cách xa |
| Phát hiện linh kiện đen trên khay trắng | Phản xạ giới hạn hoặc đặt khoảng cách | Không phụ thuộc màu nền |
| Cảnh báo có người vào vùng nguy hiểm | **Không dùng** cảm biến quang thường | Phải dùng thiết bị an toàn chuyên dụng (rèm quang an toàn, khóa N5) |

## Lưu ý theo hãng
- **Keyence:** ngoài cảm biến quang thường còn có cảm biến cáp quang và cảm biến laser, phân loại theo cách nhận biết ánh sáng thu được. Chọn theo bảng phân loại trong hướng dẫn "Sensor Basics".
- Tên gọi các chế độ (L-ON/D-ON, light operate/dark operate) và cách chọn (công tắc, dây chọn, phần mềm) khác nhau giữa các hãng; xem datasheet.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
