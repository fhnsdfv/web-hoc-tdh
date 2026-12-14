---
title: "Van đảo chiều và van điện từ"
sources: [kuphaldt-lia, nwtc-pneumatics, tameson-52-valve, controlcom-dcv]
terms: [directional-control-valve, solenoid-valve, single-acting-cylinder, double-acting-cylinder, normally-closed-contact]
verified: false
---

## Mục tiêu bài học
- Đọc được tên van theo kiểu "số cửa / số vị trí" (3/2, 5/2, 5/3…).
- Hiểu cách đọc ký hiệu van: các ô, lò xo, cuộn điện từ.
- Phân biệt van một cuộn (đơn ổn định) và hai cuộn (lưỡng ổn định), chọn đúng cho xi lanh.

## Lý thuyết

### Cửa và vị trí
Tên van ghi **số cửa / số vị trí**:
- **cửa** (way, port) là chỗ nối ống: cấp khí, ra cơ cấu, xả;
- **vị trí** là số trạng thái mà lõi van có thể nằm ở đó.

Kuphaldt lưu ý: "2 cửa" không có nghĩa là khí chảy theo hai chiều, mà là van có **hai cửa** cho chất lưu đi qua.

| Van | Cửa | Dùng cho |
|---|---|---|
| 2/2 | Vào, ra | Bật/tắt dòng khí |
| 3/2 | Cấp (P), ra (A), xả (E) | Xi lanh tác động đơn |
| 4/2 | Cấp, hai cửa ra (A, B), một cửa xả | Xi lanh tác động kép |
| 5/2 | Cấp, hai cửa ra (A, B), **hai cửa xả** riêng | Xi lanh tác động kép |
| 5/3 | Như 5/2, thêm một **vị trí giữa** | Xi lanh tác động kép, cần dừng giữa chừng |

Bài viết của control.com: van 5 cửa 2 vị trí có một cửa cấp, hai cửa làm việc và hai cửa xả. Hai cửa xả có thể lắp bộ giảm thanh hoặc nối ống xả ra chỗ an toàn. Van 4 cửa thì hai cửa xả gộp lại bên trong thành một.

### Ký hiệu theo ISO 1219
Kuphaldt hướng dẫn đọc ký hiệu van con trượt:
- mỗi **ô vuông** là một vị trí; trong ô vẽ mũi tên đường khí đi và các cửa bị chặn;
- **tại một thời điểm chỉ một ô làm việc**. Khi van chuyển, coi như các ô trượt ngang để ô mới thẳng hàng với các ống nối;
- trên sơ đồ, van luôn vẽ ở trạng thái **thường**: ô nằm cạnh lò xo là ô đang nối với ống.

Đánh số cửa của van 5/2 (theo Tameson): **1** (P) cấp khí; **2** (A) và **4** (B) cửa làm việc; **3** (EA) và **5** (EB) cửa xả.
- Một trạng thái: cửa 1 thông sang cửa 2, cửa 4 xả qua cửa 5.
- Trạng thái kia: cửa 1 thông sang cửa 4, cửa 2 xả qua cửa 3.

Trạng thái nào là trạng thái thường (lò xo) tùy cách van được chế tạo và cách vẽ; luôn xem ô nằm cạnh lò xo trên ký hiệu.

![Ký hiệu van 3/2 thường đóng và van 5/2 một cuộn lò xo hồi, nối với xi lanh](../images/c2-van-dao-chieu.svg)

### Van 3/2 thường đóng và thường mở
Giáo trình NWTC:
- **Thường đóng:** ở trạng thái thường, van chặn cửa cấp P và nối cửa A với cửa xả E. Lò xo trong xi lanh tác động đơn đẩy cần piston về mà không cần khí.
- **Thường mở:** ở trạng thái thường, khí cấp vào cơ cấu. NWTC lấy ví dụ mạch cần áp suất để giữ hoặc khóa máy; mất điện thì van tự xả, cơ cấu dừng hoặc nhả ra.

### Một cuộn và hai cuộn
Theo Tameson:
- **Đơn ổn định (một cuộn):** cuộn có điện thì lõi van chuyển; mất điện thì **lò xo** đẩy về vị trí ban đầu. Phải giữ điện liên tục để giữ van ở vị trí tác động.
- **Lưỡng ổn định (hai cuộn):** cấp điện một cuộn thì lõi chuyển sang vị trí đó và **giữ nguyên** kể cả khi mất điện; muốn chuyển về phải cấp điện cuộn kia.

Kuphaldt mô tả thêm van 4 cửa 3 vị trí có hai cuộn, **lò xo định tâm**: không cuộn nào có điện thì van về vị trí giữa.

### Áp suất phải đúng chiều
Kuphaldt lưu ý với van điện từ: nối áp suất sao cho chênh áp có xu hướng **giữ van ở vị trí thường** (cùng chiều với lò xo). Nếu nối ngược, áp suất có thể thắng lò xo, van không trở về trạng thái thường khi mất điện.

## Ví dụ trên máy thực tế
**Chọn van cho từng cơ cấu:**

| Cơ cấu | Yêu cầu | Chọn |
|---|---|---|
| Xi lanh kẹp tác động đơn | Mất điện thì nhả kẹp | 3/2 thường đóng, một cuộn |
| Xi lanh đẩy tác động kép | Mất điện thì xi lanh về vị trí đầu | 5/2 một cuộn, lò xo hồi |
| Xi lanh nâng cửa tác động kép | Mất điện thì cửa **giữ nguyên** vị trí đang có | 5/2 hai cuộn (lưỡng ổn định) |
| Xi lanh cần dừng giữa hành trình | Dừng được ở bất kỳ đâu khi không có lệnh | 5/3 hai cuộn, lò xo định tâm |

Chọn van là quyết định về **an toàn**: phải xác định khi mất điện hoặc dừng khẩn cấp, cơ cấu nên về đâu.

**Lập trình PLC cho van hai cuộn:** tránh cấp điện hai cuộn cùng lúc; khi chuyển chiều, tắt cuộn này rồi mới bật cuộn kia. Van hai cuộn giữ vị trí khi mất điện, nên chỉ cần một xung lệnh đủ dài để van chuyển.

## Lưu ý theo hãng
- **Tameson:** cả van 4 cửa và 5 cửa đều có loại đơn ổn định và lưỡng ổn định; có thể có nút bấm tay (manual override) để thử van khi không có điện.
- Cách đánh số cửa (1, 2, 4, 3, 5 hay P, A, B, EA, EB) in trên thân van; đối chiếu catalogue của hãng (SMC, Festo, Airtac…) khi đấu ống.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
