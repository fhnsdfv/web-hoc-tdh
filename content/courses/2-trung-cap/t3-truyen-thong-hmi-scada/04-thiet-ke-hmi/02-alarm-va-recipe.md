---
title: "Alarm và recipe trên HMI"
sources: [isa-high-performance-hmi, siemens-recipe-sync, maple-ebpro-recipe]
terms: [alarm, alarm-acknowledge, recipe, data-record, hmi-tag]
verified: false
---

## Mục tiêu bài học
- Hiển thị alarm trên HMI đúng cách.
- Hiểu recipe, phần tử và bộ dữ liệu; luồng tải recipe xuống PLC.

## Lý thuyết

### Hiển thị alarm
Khóa T1 đã có logic chốt alarm trong PLC và word alarm gửi lên HMI. Trên HMI:
- **Danh sách alarm:** thời gian xuất hiện, nội dung rõ nguyên nhân, vị trí; trạng thái đang có, đã xác nhận, đã hết.
- **Lịch sử alarm:** lưu lại để tra cứu.
- **Đánh dấu alarm trên màn hình quá trình:** ISA (Hollifield) khuyên dùng một phần tử mã hóa **dư** (hình dạng + màu + chữ) để báo có alarm và mức ưu tiên, thay vì chỉ đổi màu giá trị hay nền.

### Recipe
Theo app note của Siemens:
- **Recipe** là tập hợp các **phần tử** cần để tạo ra một sản phẩm. Mỗi phần tử gắn với một **tag PLC**.
- **Bộ dữ liệu** (data record) là một bộ giá trị cụ thể cho một loại sản phẩm; mỗi bộ dữ liệu tự có đủ các phần tử của recipe.

Ví dụ của Siemens: recipe "Đĩa phanh bánh trước" có các phần tử loại mũi khoan, tốc độ quay, có làm mát không; bộ dữ liệu "loại 1": mũi khoan 1, 800 v/ph, có làm mát.

![Recipe: phần tử, bộ dữ liệu và tải xuống PLC](../images/t3-recipe.svg)

### Luồng dữ liệu recipe
Theo tài liệu EBPro (Maple Systems):
- Recipe lưu trong vùng nhớ **không mất dữ liệu** của HMI, được **tải xuống** các thanh ghi tương ứng trong PLC.
- Người vận hành chọn, sửa recipe trên màn hình rồi tải xuống PLC.
- Dữ liệu sửa trong PLC có thể **tải ngược lên** HMI để lưu.
- Xuất, nhập recipe qua USB, thẻ SD dưới dạng file CSV.

## Ví dụ trên máy thực tế
**Máy dán nhãn chạy 3 cỡ chai:**
- Phần tử recipe: vị trí trục chỉnh độ cao nhãn, độ dài nhãn, tốc độ băng tải, trễ dán.
- Bộ dữ liệu: "Chai 330 ml", "Chai 500 ml", "Chai 1,5 L".
- Đổi sản phẩm: người vận hành chọn bộ dữ liệu, nhấn "Tải xuống" khi máy dừng; PLC nhận giá trị mới và trục chỉnh độ cao chạy tới vị trí mới.
- PLC nên **kiểm giới hạn** từng giá trị nhận được trước khi dùng (khóa T1, giá trị đầu vào).

## Lưu ý theo hãng
- Cách tạo recipe, giới hạn số phần tử, số bộ dữ liệu khác nhau theo phần mềm HMI (ví dụ EBPro, WinCC); tra manual.
- Nhiều máy dùng một HMI thì phải đồng bộ recipe giữa các HMI (chủ đề chính của app note Siemens).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
