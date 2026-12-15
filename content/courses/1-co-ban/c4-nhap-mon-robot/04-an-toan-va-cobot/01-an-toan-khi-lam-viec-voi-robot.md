---
title: "An toàn khi làm việc với robot"
sources: [abb-s4cplus-spec, abb-irb120-product-manual, wiki-cobot]
terms: [safeguarded-space, automatic-mode, manual-reduced-speed, enabling-device, emergency-stop, teach-pendant, industrial-robot]
verified: false
---

## Mục tiêu bài học
- Hiểu vì sao robot công nghiệp thường làm việc trong vùng được rào bảo vệ.
- Phân biệt chế độ tự động và chế độ chạy tay tốc độ giảm.
- Dùng đúng nút cho phép 3 vị trí và nút dừng khẩn cấp; biết trách nhiệm của người tích hợp.

## Lý thuyết

### Robot nguy hiểm ở đâu
Robot mạnh, nhanh và có thể chuyển động **bất ngờ** với người đứng gần: chương trình rẽ nhánh theo tín hiệu, robot chờ rồi đột ngột chạy tiếp. Manual IRB 120 của ABB cảnh báo:
- chuyển động của tay máy có thể gây **thương tích nghiêm trọng**;
- robot có thể chuyển động bất ngờ trong phạm vi hẹp, phải tính tới nguy hiểm khi **nhả phanh** và do **trọng lực** kéo tay máy xuống.

Vì vậy, theo bài viết về cobot trên Wikipedia, robot công nghiệp truyền thống làm việc **tách biệt** với người, sau **hàng rào** hoặc thiết bị bảo vệ khác.

### Vùng được bảo vệ
Đặc tả bộ điều khiển ABB S4Cplus mô tả **dừng vùng bảo vệ** (safeguarded space stop): tủ điều khiển có các đầu vào điện để nối thiết bị an toàn bên ngoài như **cửa an toàn**, **rèm quang**. Khi cửa mở hoặc có người cắt rèm quang, robot dừng.

![Cell robot: hàng rào, cửa an toàn và rèm quang nối vào tủ điều khiển; tay dạy có nút cho phép](../images/c4-an-toan-cell.svg)

### Chế độ hoạt động
Chọn bằng **công tắc chìa khóa** trên tủ điều khiển:

| Chế độ | Dùng cho | Đặc điểm |
|---|---|---|
| **Tự động** | Chạy sản xuất | Robot chạy theo chương trình; người ở ngoài vùng được bảo vệ |
| **Chạy tay tốc độ giảm** | Lập trình, dạy điểm, cài đặt | Chỉ điều khiển được từ tay dạy, không nhận lệnh từ thiết bị ngoài; tốc độ tối đa **250 mm/s** |

Theo đặc tả ABB, giới hạn 250 mm/s áp dụng **cho mọi phần của robot**, không chỉ đầu dụng cụ (TCP). Tốc độ robot được **hai máy tính độc lập** giám sát (chống quá tốc). Tùy loại bộ chọn, công tắc chìa khóa có hai hoặc ba chế độ.

### Nút cho phép 3 vị trí
Trong chế độ chạy tay, muốn robot chuyển động phải nhấn **nút cho phép** trên tay dạy. Theo đặc tả ABB, nút có ba vị trí:
- **thả ra:** robot dừng;
- **nhấn vừa (giữa):** cho phép chuyển động;
- **nhấn hết:** robot cũng **dừng**.

Như vậy robot dừng cả khi người dùng buông tay lẫn khi bóp chặt nút.

### Dừng khẩn cấp
Theo đặc tả ABB: có một nút dừng khẩn cấp trên tủ điều khiển, một trên tay dạy, và có thể nối thêm nút dừng khẩn cấp ngoài vào chuỗi an toàn của robot.

### Trách nhiệm của người tích hợp
Manual IRB 120 ghi rõ:
- người tích hợp hệ thống chịu trách nhiệm thiết kế và lắp đúng các thiết bị an toàn bảo vệ người làm việc với robot;
- khi nối robot với thiết bị ngoài, phải **liên động** dừng khẩn cấp và các chức năng an toàn theo tiêu chuẩn áp dụng;
- **trước khi chuyển sang tự động**, phải chạy kiểm tra chương trình ở chế độ **chạy tay tốc độ giảm**.

Tay máy IRB 120 được thiết kế theo **ISO 10218-1** (yêu cầu an toàn cho robot). Phần tích hợp vào hệ thống theo **ISO 10218-2**. Wikipedia ghi cả hai phần của ISO 10218 dựa trên **đánh giá rủi ro** theo ISO 12100.

## Ví dụ trên máy thực tế
**Dạy lại một điểm gắp:**
1. Chuyển công tắc chìa khóa sang chạy tay tốc độ giảm, rút chìa khóa mang theo.
2. Vào cell qua cửa an toàn; robot chỉ chạy khi nhấn giữa nút cho phép.
3. Dạy điểm, chạy thử từng bước ở tốc độ thấp.
4. Ra khỏi cell, đóng cửa, kiểm tra không còn ai bên trong, rồi mới chuyển sang tự động.

**Sai lầm nguy hiểm:** nối tắt công tắc cửa an toàn "cho tiện" khi chạy thử. Làm vậy mất hẳn chức năng dừng vùng bảo vệ.

## Lưu ý theo hãng
- **ABB:** chế độ chọn bằng công tắc chìa khóa (hai hoặc ba chế độ tùy bộ chọn); tay dạy có nút cho phép 3 vị trí, nút giữ để chạy, nút dừng khẩn cấp; tủ có đầu vào dừng vùng bảo vệ.
- Mỗi đời bộ điều khiển và mỗi hãng có manual an toàn riêng; đọc manual an toàn của đúng robot trước khi vào cell. Số liệu 250 mm/s ở bài này lấy từ đặc tả bộ điều khiển ABB S4Cplus.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
