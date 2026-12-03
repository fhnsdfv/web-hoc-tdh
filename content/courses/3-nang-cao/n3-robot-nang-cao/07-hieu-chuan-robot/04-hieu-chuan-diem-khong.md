---
title: "Hiệu chuẩn điểm không (mastering) sau va chạm, thay motor"
sources: [abb-irb120-product-manual, abb-rapid-reference, controlcom-rev-counters, wiki-robot-calibration, robodk-robot-calibration]
terms: [mastering, encoder, revolution-counter, home-position, backlash, tool-center-point]
verified: false
---

## Mục tiêu bài học
- Hiểu bộ điều khiển biết góc khớp bằng cách nào, và vì sao có thể mất điểm không.
- Biết khi nào phải cập nhật bộ đếm vòng và khi nào phải hiệu chuẩn lại.
- Nắm quy trình cập nhật bộ đếm vòng và các việc cần kiểm tra sau đó.

## Lý thuyết

### Bộ điều khiển biết góc khớp bằng cách nào
Mỗi khớp có một động cơ servo, nối với khớp qua hộp số tỉ số i. Bộ mã hóa trên trục động cơ (ABB dùng resolver) đo góc của trục động cơ trong một vòng quay.

Khớp quay được một góc thì động cơ phải quay nhiều vòng, nên một vòng động cơ chỉ ứng với `360°/i` góc khớp. Vì vậy, để biết góc khớp, bộ điều khiển cần ba thông tin:

```
góc khớp = (số vòng động cơ × 360° + góc trong vòng) / i − độ lệch hiệu chuẩn
```

- **Góc trong vòng:** do resolver đo.
- **Số vòng động cơ:** do bộ đếm vòng (revolution counter) đếm. Khi tắt điện tủ, số đếm này được giữ nhờ pin dự phòng.
- **Độ lệch hiệu chuẩn:** khoảng chênh giữa điểm 0 của resolver và vị trí hiệu chuẩn của khớp, xác định khi hiệu chuẩn tại nhà máy.

Tài liệu RAPID của ABB mô tả đúng điều này: góc động cơ đọc được chỉ tính từ điểm 0 bên trong resolver, thường là điểm 0 gần vị trí hiệu chuẩn nhất. Khoảng chênh giữa điểm 0 đó và vị trí hiệu chuẩn chính là độ lệch hiệu chuẩn.

Hiệu chuẩn điểm không (mastering) là việc làm cho góc khớp bộ điều khiển báo trùng với góc khớp thật. Đây là mức hiệu chuẩn 1 ở bài 1.

### Hai việc khác nhau: cập nhật bộ đếm vòng và hiệu chuẩn lại
Theo product manual IRB 120 của ABB, có hai việc khác nhau:

| Tình huống | Việc phải làm |
|---|---|
| **Mất bộ nhớ đếm vòng:**<br>• pin dự phòng hết<br>• resolver bị lỗi<br>• tín hiệu giữa resolver và bo đo bị ngắt<br>• trục bị xoay khi hệ điều khiển đang ngắt<br>• lần đầu nối robot với tủ điều khiển | **Cập nhật bộ đếm vòng.** Đây là hiệu chuẩn thô từng trục: chỉ cần chọn lại đúng vòng, độ lệch hiệu chuẩn vẫn giữ nguyên. |
| **Giá trị resolver thay đổi:**<br>• thay động cơ<br>• thay chi tiết truyền động ảnh hưởng đến vị trí hiệu chuẩn | **Hiệu chuẩn lại** bằng phương pháp hiệu chuẩn của hãng, để tìm độ lệch hiệu chuẩn mới. |
| **Robot được lắp lại:**<br>• sau va chạm mạnh<br>• khi thay đổi tầm với | **Hiệu chuẩn lại** cho giá trị resolver mới. |
| **Robot không lắp trên sàn**<br>(dữ liệu hiệu chuẩn gốc làm khi robot lắp trên sàn) | **Hiệu chuẩn sau khi lắp**, vì độ chính xác có thể bị ảnh hưởng. |

### Vì sao chỉ cần căn vạch bằng mắt khi cập nhật bộ đếm vòng
Hình dưới cho thấy điểm 0 của resolver lặp lại sau mỗi vòng động cơ. Khi mất số đếm, bộ điều khiển vẫn đọc được góc trong vòng, nhưng không biết khớp đang ở vòng nào.

Lúc cập nhật bộ đếm vòng, bộ điều khiển coi như khớp đang ở vòng gần vị trí hiệu chuẩn nhất. Vì vậy chỉ cần đưa khớp vào trong khoảng nửa vòng động cơ quanh vị trí hiệu chuẩn, tức `±180°/i` góc khớp. Căn vạch đồng bộ bằng mắt là đủ chính xác cho việc này.

Nếu khớp lệch quá nửa vòng động cơ, bộ điều khiển chọn sai vòng. Khi đó mọi điểm lệch đi đúng một bội số của `360°/i`.

![Vạch đồng bộ và vùng chọn vòng quanh vị trí hiệu chuẩn](../images/n3-diem-khong-va-vong-quay.svg)

### Quy trình cập nhật bộ đếm vòng
Các bước lấy theo product manual IRB 120 của ABB. Các hãng khác làm tương tự, tên gọi trên teach pendant có thể khác.
1. Chọn chế độ lái từng trục.
2. Lái từng trục cho đến khi vạch đồng bộ trên khớp thẳng hàng. Khi mọi trục đều thẳng vạch, robot ở vị trí đồng bộ.
3. Vào menu hiệu chuẩn trên teach pendant và chọn cập nhật bộ đếm vòng cho các trục cần cập nhật. Bộ điều khiển sẽ cảnh báo rằng việc này có thể làm thay đổi các vị trí đã lập trình.
4. Luôn đưa trục về vị trí hiệu chuẩn theo cùng một chiều, để tránh sai số do độ rơ của bánh răng.

Có thể cập nhật mọi trục một lần, hoặc cập nhật lần lượt từng trục nếu cell vướng không cho đưa cả robot về vị trí đồng bộ.

### Sau khi cập nhật
- **Kiểm tra lại vạch:** lái từng trục về 0 trên teach pendant rồi so với vạch đồng bộ. Trục nào không thẳng vạch thì phải cập nhật lại trục đó.
- **Kiểm tra TCP:** xoay dụng cụ quanh một mũi nhọn cố định (bài 2). Nếu đầu dụng cụ trượt đi thì vẫn còn sai.
- **Chạy tay qua chương trình:** chạy chậm từng bước qua các chương trình trước khi chạy tự động, vì nếu điểm không vẫn lệch thì các điểm cũ có thể dẫn robot va vào vật.

### Phòng ngừa
- **Theo control.com:**
  - Nên có sẵn một chương trình chỉ đưa robot về vị trí 0.
  - Chạy chương trình này trước khi tắt robot trong thời gian dài. Lần cập nhật sau sẽ đơn giản hơn nhiều vì robot đã nằm sẵn ở vị trí 0.
- **Theo ABB:** khi bộ điều khiển báo pin yếu, nên giữ tủ điều khiển có điện cho đến lúc thay pin, để robot không bị mất đồng bộ.

### Hiệu chuẩn điểm không bằng thiết bị đo
Hiệu chuẩn động học (bài 3) cũng tính ra được lệch điểm không của các khớp. RoboDK có thể sinh một chương trình đưa robot đến vị trí điểm không mới tính được. Chạy chương trình đó xong, ghi vị trí này làm điểm không mới trên bộ điều khiển. Có hai lưu ý:
- **Trục 1 và 6:** điểm không của hai trục này gắn với hệ tọa độ đế (trục 1) và tham chiếu TCP (trục 6), nên phải có phép đo ngoài riêng.
- **Hiệu chuẩn đầy đủ:** nếu đã đổi điểm không mà vẫn muốn dùng hiệu chuẩn đầy đủ (lọc chương trình), thì phải đo và hiệu chuẩn lại từ đầu.

## Ví dụ trên máy thực tế
Giả sử trục 6 của một robot có tỉ số truyền i = 100. Khi đó một vòng động cơ ứng với 360°/100 = 3,6° góc khớp.
- **Khi mất pin:** bộ điều khiển chỉ còn biết góc trong vòng, nên không phân biệt được khớp đang ở góc nào trong các khả năng cách nhau 3,6° (…, −3,6°, 0°, +3,6°, …).
- **Khi cập nhật:** người vận hành lái trục 6 để vạch đồng bộ thẳng hàng. Chỉ cần trục nằm trong khoảng ±1,8° quanh vị trí hiệu chuẩn là bộ điều khiển chọn đúng vòng. Căn vạch bằng mắt dễ đạt độ chính xác này.
- **Nếu căn lệch quá 1,8°:** ví dụ lệch 2,5°, bộ điều khiển chọn sai vòng. Mọi điểm có trục 6 bị lệch 3,6°. Với dụng cụ có tâm lệch khỏi trục 6 khoảng 100 mm, đầu dụng cụ dịch đi khoảng 100 × 3,6 × π/180 ≈ 6,3 mm.

Với trục có thể quay nhiều vòng như trục 6, còn một nguy cơ nữa: xem mục Lưu ý theo hãng.

## Lưu ý theo hãng
- **ABB:**
  - Có hai phương pháp hiệu chuẩn chuẩn: Axis Calibration (dùng bộ dụng cụ riêng) và hiệu chuẩn thủ công. Phải dùng đúng phương pháp đã dùng ở nhà máy; thông tin này ghi trên nhãn hiệu chuẩn hoặc trong menu hiệu chuẩn.
  - Dữ liệu hiệu chuẩn chuẩn lưu trên bo SMB (serial measurement board) hoặc EIB trong robot.
  - Với các trục có tỉ số truyền không nguyên (ở IRB 120 là trục 6), nếu trục bị quay một hay nhiều vòng trước khi cập nhật bộ đếm thì có thể bị hiệu chuẩn sai vòng. Phải đặt trục theo đúng giá trị hiệu chuẩn ghi trên nhãn của robot, không chỉ dựa vào vạch.
  - Cảnh báo pin yếu (38213 Battery charge low) xuất hiện khi dung lượng dự phòng còn dưới khoảng 2 tháng lúc robot tắt điện.
- **Tên gọi khác nhau:** "rev counter" là cách gọi của ABB; robot hãng nào cũng dùng encoder trên động cơ servo, chỉ khác tên gọi trên teach pendant.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
