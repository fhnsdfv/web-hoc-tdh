---
title: "Các kiểu chiếu sáng"
sources: [ni-mv-lighting, keyence-what-is-mv]
terms: [machine-vision-lighting, contrast, backlight, diffuse-lighting, bright-field, dark-field, optical-filter, polarizer]
verified: false
---

## Mục tiêu bài học
- Hiểu vì sao chiếu sáng quyết định phần lớn chất lượng ảnh.
- Phân biệt bốn kỹ thuật: chiếu nền, khuếch tán, trường sáng, trường tối.
- Biết dùng màu ánh sáng, kính lọc, kính phân cực để tăng tương phản.

## Lý thuyết

### Mục tiêu của chiếu sáng
Keyence: ánh sáng ảnh hưởng tới chất lượng ảnh, độ tương phản, màu, kết cấu bề mặt; ảnh phải đủ tương phản và chi tiết thì hệ mới phân tích chính xác.

Tài liệu của NI nêu ba tiêu chí cho một giải pháp chiếu sáng đạt:
1. **Tăng tối đa tương phản** ở đặc điểm cần kiểm.
2. **Giảm tương phản** ở những chỗ khác.
3. **Ổn định**: vẫn đạt khi vật lệch kích thước, hình dạng, hướng, vị trí, hoặc khi ánh sáng xung quanh thay đổi.

NI gọi bốn yếu tố để điều khiển tương phản là "bốn trụ cột":
- **Hình học:** vị trí tương đối giữa vật, đèn, camera.
- **Kiểu chiếu:** hình dạng chùm sáng chiếu lên vật.
- **Bước sóng (màu):** vật và nền phản xạ, hấp thụ màu khác nhau.
- **Kính lọc:** chặn hoặc cho qua theo bước sóng, theo hướng ánh sáng.

### Bốn kỹ thuật chiếu sáng
![Bốn kỹ thuật chiếu sáng: chiếu nền, khuếch tán, trường sáng, trường tối](../images/c5-chieu-sang.svg)

| Kỹ thuật | Cách đặt đèn | Kết quả, dùng khi |
|---|---|---|
| **Chiếu nền** (back light) | Đèn sau vật, camera trước vật | Vật thành **bóng đen** trên nền sáng, tương phản ngay. Dùng kiểm có/không lỗ, khe; vị trí, hướng; đo kích thước |
| **Khuếch tán** (full bright field) | Ánh sáng đều từ nhiều hướng: vòm (dome), đồng trục (on-axis), tấm phẳng | Bề mặt **bóng loáng** hoặc phản xạ hỗn hợp. Vòm hợp bề mặt cong bóng; đồng trục hợp vật phẳng. Đèn phải đặt gần vật |
| **Trường sáng** (partial bright field, chiếu có hướng) | Đèn chiếu một hướng, thường từ phía camera | Kỹ thuật dùng nhiều nhất; tạo tương phản, làm rõ chi tiết nổi lõm. Kém trên bề mặt bóng khi chiếu thẳng: sinh **điểm chói** |
| **Trường tối** (dark field) | Đèn chiếu **góc thấp** hoặc góc vừa, vòng tròn hoặc thanh | Trên bề mặt phẳng bóng, phần lớn ánh sáng phản xạ đi ra xa camera → nền tối; **vết xước, mép, chữ dập nổi** hắt sáng về camera |

NI ví dụ: đèn pha ô tô chiếu góc thấp lên mặt đường cũng là kiểu trường tối; các chỗ gồ ghề nhỏ và vật trên đường hắt sáng lại nên dễ thấy.

### Đổi hình học trước khi mua đèn mới
NI nêu ví dụ: đèn vòng gắn quanh camera (đồng trục) gây điểm chói trên mã vạch hơi bóng; chỉ cần **dời đèn lệch trục**, điểm chói ra khỏi tầm nhìn của camera.

### Màu ánh sáng
- Vật **cùng màu** với ánh sáng thì phản xạ, trông **sáng**; vật màu **đối diện** trên vòng màu thì hấp thụ, trông **tối**. Chọn màu đèn để vật và nền chênh nhau nhiều nhất.
- Ánh sáng trắng làm nổi mọi màu nhưng có thể là lựa chọn "thỏa hiệp", tương phản kém hơn một màu đúng.
- **Hồng ngoại (IR):** phản xạ IR phụ thuộc vật liệu nhiều hơn màu, nên dùng IR để **xóa** khác biệt màu khi không cần; IR cũng xuyên qua nhựa tốt hơn.
- **Ánh sáng xanh lam** xuyên ít, hợp chụp chi tiết nông trên bề mặt như vết khắc laser.

### Kính lọc và ánh sáng xung quanh
- Đèn trần nhà xưởng là **ánh sáng nhiễu**. NI nêu ba cách xử lý: chớp đèn công suất cao trong thời gian ngắn, che chắn bằng vỏ, và **kính lọc bước sóng**. Ví dụ: kính lọc 660 nm đi với đèn LED đỏ chặn được ánh sáng đèn trần.
- Camera màu thường có sẵn kính lọc chặn IR (cho qua dưới 700 nm), vì IR làm sai màu.
- **Kính phân cực** dùng theo cặp (một trước đèn, một trước ống kính) giảm chói, nhưng làm giảm lượng sáng đáng kể (tới 2½ f-stop). NI khuyên thử đổi hình học hoặc kiểu đèn trước, vì thường hiệu quả hơn.

NI cũng nhấn mạnh: **không có một loại đèn giải được mọi bài toán**; phải thử trên mẫu thật.

## Ví dụ trên máy thực tế
| Bài toán | Kỹ thuật hợp |
|---|---|
| Đo đường kính, kiểm có lỗ trên tấm thép | Chiếu nền |
| Đọc mã in trên đáy lon nhôm (cong, bóng) | Khuếch tán (NI: đèn vòng trường sáng cho ảnh chói, không đều; đèn khuếch tán cho nền đều, đọc được mã) |
| Đọc mã chấm dập (dot peen) trên kim loại | Trường tối góc thấp (NI: rõ hơn đèn vòng trường sáng) |
| Tìm vết xước trên mặt gương, kính | Trường tối |

## Lưu ý theo hãng
- Keyence liệt kê các loại đèn thường gặp: đèn môi trường, đèn vùng, đèn nền, đèn vòng, đèn hồng ngoại. Tên gọi giữa các hãng khác nhau; khi chọn đèn, đối chiếu với bốn kỹ thuật ở trên và thử trên mẫu thật.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
