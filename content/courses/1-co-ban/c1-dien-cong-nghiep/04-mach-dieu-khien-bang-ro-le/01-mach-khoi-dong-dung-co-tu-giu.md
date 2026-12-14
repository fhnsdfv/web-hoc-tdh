---
title: "Mạch khởi động – dừng có tự giữ"
sources: [kuphaldt-lia, abb-starting-combinations, abb-thermal-overload]
terms: [seal-in, direct-on-line-starting, starting-current, contactor, thermal-overload-relay, push-button, control-circuit, power-circuit]
verified: false
---

## Mục tiêu bài học
- Giải thích được mạch khởi động – dừng có tự giữ: vì sao cần tiếp điểm tự giữ, vì sao nút Stop thắng nút Start.
- Đọc được mạch khởi động trực tiếp một động cơ ba pha đầy đủ: động lực và điều khiển.
- Biết đặc điểm dòng và mômen khi khởi động trực tiếp.

## Lý thuyết

### Khởi động trực tiếp
Khởi động trực tiếp (DOL) là đóng thẳng điện áp lưới vào động cơ. Theo catalogue khởi động động cơ của ABB:
- đơn giản, rẻ, mômen khởi động lớn: 1,9 đến 2,1 lần mômen định mức;
- dòng khởi động lớn: 5,5 đến 7 lần dòng định mức.

Sách của Kuphaldt giải thích vì sao dòng khởi động lớn: lúc rô-to đứng yên, động cơ giống một máy biến áp có cuộn thứ cấp bị ngắn mạch. Khi rô-to quay nhanh dần, dòng giảm dần về mức bình thường. Kuphaldt nêu dòng khởi động có thể tới khoảng 10 lần dòng làm việc.

### Vì sao cần tự giữ
Nút nhấn là loại **nhấn nhả**: chỉ đóng khi đang nhấn. Muốn động cơ tiếp tục chạy sau khi thả tay, mắc một tiếp điểm phụ thường mở của chính contactor **song song** với nút Start. Kuphaldt gọi đó là tiếp điểm **tự giữ** (seal-in): nó "khóa" contactor ở trạng thái đóng sau một lần nhấn Start.

Mạch điều khiển, đi từ thanh nguồn:
1. `-F2 95-96` (rơ-le nhiệt, thường đóng): quá tải thì mở, cắt cuộn hút. Kuphaldt mô tả đúng cách đấu này: tiếp điểm 95-96 nối tiếp với cuộn A1-A2.
2. `-S1` Stop (thường đóng).
3. `-S2` Start (thường mở), song song với `-K1 13-14` (tự giữ).
4. Cuộn hút `-K1`.

![Mạch khởi động trực tiếp: động lực (trái) và điều khiển có tự giữ (phải)](../images/c1-mach-tu-giu.svg)

### Mạch hoạt động thế nào
| Thao tác | Kết quả |
|---|---|
| Nhấn Start | Cuộn `-K1` có điện → tiếp điểm chính đóng, động cơ chạy; `-K1 13-14` đóng |
| Thả Start | Dòng đi qua `-K1 13-14`, contactor vẫn hút: **tự giữ** |
| Nhấn Stop | Nhánh bị cắt, cuộn mất điện → `-K1 13-14` mở ra; thả Stop cũng không chạy lại |
| Nhấn cả Stop và Start | Stop nằm nối tiếp trước cả nhánh, nên **Stop thắng** |
| Quá tải | `-F2 95-96` mở → contactor nhả, động cơ dừng |
| Mất điện rồi có điện lại | Lúc mất điện contactor nhả, tiếp điểm tự giữ mở; có điện lại thì **không tự chạy**, phải nhấn Start |

Tính chất cuối rất quan trọng cho an toàn: máy không tự khởi động khi có điện trở lại.

### Rơ-le nhiệt trong mạch này
Kuphaldt phân biệt rõ:
- CB, cầu chì được chọn để bảo vệ **dây dẫn**;
- rơ-le nhiệt được chọn theo **động cơ**, để bảo vệ động cơ khỏi quá tải nhẹ, kéo dài.

Sau khi rơ-le nhiệt cắt, phải chờ nó nguội mới reset được. Nhờ vậy động cơ cũng có thời gian nguội trước khi chạy lại.

### Mất pha
Kuphaldt lưu ý: động cơ ba pha **không tự khởi động được** khi chỉ còn một pha. Động cơ đang chạy tải nặng mà mất pha thì có thể bị ghì đứng. Hiện tượng này gọi là mất pha (single-phasing). Rơ-le nhiệt có bảo vệ mất pha sẽ cắt nhanh hơn trong trường hợp này (chương 2, bài 3).

## Ví dụ trên máy thực tế
Thêm đèn báo và tín hiệu về PLC cho mạch trên:
- **Đèn xanh "Chạy"** `-P1`: nối qua `-K1 43-44` (tiếp điểm thường mở thứ tư).
- **Đèn vàng "Quá tải"** `-P2`: nối qua `-F2 97-98`.
- **Báo về PLC:** nối `-K1 23-24` (thường mở thứ hai) vào một đầu vào PLC để biết contactor đã thật sự đóng.

**Lỗi hay gặp khi đấu mạch:** đấu tiếp điểm tự giữ song song với **cả** nút Stop lẫn nút Start. Khi đó nhấn Stop không dừng được động cơ, vì dòng vẫn đi vòng qua tiếp điểm tự giữ. Tiếp điểm tự giữ chỉ được mắc song song với nút Start.

## Lưu ý theo hãng
- **ABB:** rơ-le nhiệt có 95-96 thường đóng, 97-98 thường mở, cách điện với nhau, nên dùng được cho hai mạch khác nhau (ví dụ 24 VDC báo PLC và 230 VAC cuộn hút).
- Trong PLC, mạch tự giữ được viết lại bằng ladder với đúng cấu trúc này: nút Start song song với tiếp điểm của chính cuộn ra, nối tiếp với nút Stop (khóa PLC cơ bản). Nút dừng khẩn cấp có yêu cầu riêng, xem chương 5.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
