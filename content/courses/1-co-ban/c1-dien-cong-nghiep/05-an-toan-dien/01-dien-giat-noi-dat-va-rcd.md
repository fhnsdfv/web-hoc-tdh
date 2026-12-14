---
title: "Điện giật, nối đất và thiết bị chống dòng rò"
sources: [kuphaldt-liec, abb-tap3-earthing]
terms: [electric-shock, earthing, earthing-system, protective-conductor, residual-current-device, touch-voltage, electric-current, resistance]
verified: false
---

## Mục tiêu bài học
- Hiểu dòng điện qua người gây hại thế nào, và vì sao điện trở cơ thể quyết định mức nguy hiểm.
- Phân biệt các sơ đồ nối đất TT, TN, IT.
- Hiểu nguyên lý thiết bị chống dòng rò (RCD) và giới hạn điện áp tiếp xúc 50 V.

## Lý thuyết

### Dòng điện mới là thứ gây hại
Sách *Lessons in Electric Circuits* nhấn mạnh: thứ làm hại cơ thể là **dòng điện** chạy qua, còn điện áp quyết định dòng đó lớn bao nhiêu (định luật Ohm). Điện trở cơ thể không cố định:
- da khô, sạch: có thể tới khoảng 1 MΩ giữa hai tay (tác giả tự đo);
- tay ướt mồ hôi, vết thương hở, nắm chặt vật dẫn: điện trở giảm mạnh, dòng tăng lên.

Bảng số liệu gần đúng trong sách cho dòng xoay chiều 60 Hz (nam giới):

| Tác hại | Dòng |
|---|---|
| Bắt đầu cảm nhận được | khoảng 1,1 mA |
| Đau nhưng vẫn tự điều khiển được cơ | khoảng 9 mA |
| Đau, **không buông tay ra được** | khoảng 16 mA |
| Đau dữ dội, khó thở | khoảng 23 mA |
| Có thể rung tim | khoảng 100 mA |

Với nữ giới các ngưỡng thấp hơn. Sách cũng nêu điện xoay chiều tần số thấp (50–60 Hz) nguy hiểm hơn điện một chiều cùng mức điện áp và dòng điện từ 3 đến 5 lần.

Tài liệu của ABB trích IEC 60479-1 chia tác hại của dòng xoay chiều thành bốn vùng theo độ lớn dòng và thời gian. Vùng cao nhất có nguy cơ rung tâm thất tăng dần theo dòng và thời gian.

### Điện áp tiếp xúc và mốc 50 V
**Điện áp tiếp xúc** là điện áp giữa một vỏ thiết bị bị chạm điện và đất mà người có thể chạm phải. Theo đường cong an toàn ABB dẫn từ IEC 60479-1:
- dưới 50 V xoay chiều: thời gian chịu đựng được coi là **không giới hạn**;
- ở 50 V: thời gian chịu đựng là **5 s**;
- điện áp càng cao thì nguồn càng phải được cắt nhanh hơn.

Vì vậy nguyên tắc bảo vệ là: khi vỏ thiết bị bị chạm điện mà điện áp tiếp xúc có thể vượt 50 V, phải **tự động cắt nguồn** đủ nhanh.

### Sơ đồ nối đất
IEC 60364-3 ký hiệu sơ đồ nối đất bằng hai chữ cái (ABB tóm tắt):
- **Chữ thứ nhất**, quan hệ của nguồn với đất: **T** là một điểm (thường là trung tính) nối đất trực tiếp; **I** là cách ly với đất hoặc nối đất qua tổng trở.
- **Chữ thứ hai**, quan hệ của vỏ thiết bị với đất: **T** là vỏ nối đất trực tiếp tại chỗ; **N** là vỏ nối về điểm nối đất của nguồn.
- **Chữ thêm** cho hệ TN: **S** là dây trung tính N và dây bảo vệ PE riêng; **C** là gộp chung thành một dây PEN.

| Sơ đồ | Đặc điểm |
|---|---|
| TT | Trung tính và vỏ thiết bị nối vào hai cọc đất riêng; dòng chạm vỏ chạy về nguồn qua đất |
| TN-S | Trung tính nối đất ở nguồn; N và PE đi riêng tới thiết bị |
| TN-C | N và PE gộp thành một dây PEN |
| TN-C-S | Một đoạn gộp PEN, sau đó tách riêng N và PE |
| IT | Không có phần mang điện nào nối đất trực tiếp |

![Sơ đồ TT và TN-S: đường đi của dòng chạm vỏ](../images/c1-so-do-noi-dat.svg)

### Thiết bị chống dòng rò (RCD)
RCD so sánh dòng đi ra và dòng đi về qua một lõi từ hình xuyến:
- mạch bình thường thì hai dòng bằng nhau;
- khi có dòng rò xuống đất (chạm vỏ, người chạm điện), hai dòng chênh nhau. Chênh lệch vượt ngưỡng **IΔn** thì RCD cắt.

ABB lưu ý: RCD thuần **chỉ** bảo vệ dòng rò xuống đất, không bảo vệ quá tải hay ngắn mạch, nên phải đi kèm CB hoặc cầu chì.

## Ví dụ trên máy thực tế
**Kiểm tra điện trở nối đất ở hệ TT có RCD 30 mA.** Điều kiện để điện áp tiếp xúc không vượt 50 V:

```
R_A · IΔn ≤ 50 V   →   R_A ≤ 50 / 0,03 ≈ 1667 Ω
```

Đây là ví dụ trong tài liệu của ABB. R_A là tổng điện trở cọc đất và dây bảo vệ của vỏ thiết bị. Nếu chỉ dựa vào CB thường để cắt sự cố chạm vỏ, ví dụ ABB tính ra điện trở nối đất phải nhỏ tới khoảng 0,1 Ω, rất khó làm được. Dùng RCD thì nối đất dễ đạt yêu cầu hơn nhiều.

**Thói quen an toàn** (theo Kuphaldt):
- nếu bắt buộc phải làm trên mạch có điện, chỉ dùng **một tay**, tay kia để ra xa, tránh dòng đi từ tay này qua ngực sang tay kia;
- nhớ rằng tay ướt, mồ hôi làm điện trở cơ thể giảm mạnh, dòng qua người tăng lên.

## Lưu ý theo hãng
- **ABB:** tài liệu nêu ba dạng thiết bị: CB có tích hợp phần cắt dòng rò, RCD thuần, và khối cắt dòng rò gắn thêm. RCD còn chia loại theo dạng dòng rò mà nó phát hiện được, ví dụ loại A (xoay chiều hình sin và một chiều dạng xung), loại B (thêm cả dòng rò một chiều liên tục). Chọn loại và ngưỡng IΔn theo catalogue và quy định lắp đặt nơi dùng.
- Sơ đồ nối đất của nhà xưởng do đơn vị cấp điện và thiết kế điện quyết định. Trước khi lắp tủ máy, hỏi rõ nhà xưởng dùng TT hay TN để chọn đúng thiết bị bảo vệ.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
