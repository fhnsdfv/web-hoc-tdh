---
title: "Nam châm điện, máy biến áp và bộ nguồn"
sources: [kuphaldt-liec, kuphaldt-lia, siemens-3rt2-manual]
terms: [electromagnet, inductance, transformer, power-supply, coil, relay, alternating-current, direct-current]
verified: false
---

## Mục tiêu bài học
- Hiểu vì sao cho dòng qua cuộn dây thì hút được lõi sắt: nguyên lý của rơ-le và contactor.
- Hiểu tính chất "chống lại thay đổi dòng điện" của cuộn dây và hệ quả khi ngắt điện cuộn hút.
- Biết máy biến áp đổi điện áp thế nào và nguồn điều khiển trong tủ điện lấy từ đâu.

## Lý thuyết

### Nam châm điện
Dòng điện chạy qua dây dẫn sinh ra từ trường quanh dây. Quấn dây thành cuộn thì từ trường dồn theo trục cuộn dây; dòng càng lớn, từ trường càng mạnh. Thêm lõi sắt thì từ trường tập trung hơn nữa.

Rơ-le và contactor dùng đúng nguyên lý này:
- cuộn dây có điện thì hút một miếng sắt động, gọi là **phần ứng** (armature);
- phần ứng kéo theo các tiếp điểm, làm chúng đóng hoặc mở;
- mất điện thì lò xo kéo phần ứng về vị trí ban đầu.

Sách *Lessons in Electric Circuits* lưu ý: cực tính của từ trường không quan trọng khi hút sắt. Vì vậy có cả cuộn hút xoay chiều lẫn một chiều, nhưng phải dùng **đúng loại và đúng điện áp** ghi trên cuộn dây.

![Cuộn dây có điện hút phần ứng, kéo tiếp điểm đóng lại](../images/c1-nam-cham-dien.svg)

### Cuộn dây chống lại thay đổi dòng điện
Cuộn dây tích năng lượng trong từ trường. Khi dòng qua nó thay đổi, cuộn dây tự sinh ra một điện áp có chiều **chống lại** sự thay đổi đó. Đại lượng đặc trưng cho khả năng này là **điện cảm** (H).

Hệ quả thực tế: khi ngắt điện cuộn hút, dòng giảm đột ngột nên cuộn dây sinh ra quá áp. Manual contactor 3RT2 của Siemens giải thích:
- quá áp này có thể làm hỏng linh kiện điện tử nhạy với điện áp và gây nhiễu sang dây điều khiển của mạch điện tử;
- cách xử lý là đặt bộ dập **ngay tại cuộn dây**, mắc **song song** với cuộn dây.

Các loại bộ dập trong bảng so sánh của Siemens:

| Bộ dập | Dùng cho | Làm chậm lúc nhả | Ghi chú |
|---|---|---|---|
| Diode bánh xe tự do (freewheel diode) | Chỉ DC | Rất nhiều (6 đến 9 lần) | Quá áp thấp nhất, đơn giản, rẻ; nhưng contactor nhả chậm |
| Diode triệt áp (suppressor diode) | AC và DC | Rất ít | Không dập phần điện áp dưới ngưỡng đánh thủng |
| Varistor | AC và DC | Rất ít | Hấp thụ năng lượng lớn; không dập phần điện áp dưới ngưỡng varistor |
| Mạch RC (điện trở nối tiếp tụ) | AC và DC | Rất ít | Lọc nhiễu tần số cao, rất hợp với AC; phải tính đúng giá trị, đắt hơn |

Siemens cũng ghi: cuộn hút DC của phiên bản contactor có điện trở nối tiếp (mã có đuôi -0LA0) được gắn sẵn diode triệt áp, nên thời gian nhả chậm hơn contactor thường khoảng 2 đến 5 ms.

### Máy biến áp
Máy biến áp gồm hai cuộn dây quấn chung một lõi sắt, chỉ làm việc với điện xoay chiều. Tỉ số điện áp bằng tỉ số số vòng dây, dòng điện thì theo tỉ lệ ngược lại:

```
U_thứ cấp / U_sơ cấp = N_thứ cấp / N_sơ cấp
I_thứ cấp / I_sơ cấp = N_sơ cấp / N_thứ cấp
```

Ví dụ trong sách của Kuphaldt: máy biến áp tỉ số vòng 5:1 nhận 120 VAC ở sơ cấp và cho ra 24 VAC ở thứ cấp.

### Nguồn điều khiển trong tủ điện
Mạch động lực dùng điện lưới (ví dụ 380–400 V). Mạch điều khiển thường dùng điện áp thấp hơn:
- **biến áp điều khiển** hạ áp xuống điện áp xoay chiều thấp cho cuộn hút AC;
- **bộ nguồn 24 VDC** cấp cho PLC, cảm biến, rơ-le và cuộn hút DC.

Dùng điện áp thấp cho mạch điều khiển giúp tách nó khỏi mạch động lực và giảm nguy hiểm khi đo kiểm (xem thêm chương 5).

## Ví dụ trên máy thực tế
Tủ điều khiển một băng tải:
- Nguồn vào 3 pha, qua CB tổng, cấp cho contactor động cơ băng tải.
- Một bộ nguồn 24 VDC lấy từ một pha và trung tính, cấp cho PLC, cảm biến và cuộn hút contactor loại DC.
- Cuộn hút DC có bộ dập. Khi thay contactor, phải chọn đúng mã có cuộn dây 24 VDC và đúng loại bộ dập như bản cũ.
- Nếu máy cần contactor nhả nhanh (ví dụ để dừng động cơ đúng lúc), tránh dùng diode bánh xe tự do vì nó làm contactor nhả chậm hẳn.

## Lưu ý theo hãng
- **Siemens SIRIUS 3RT2:** mọi contactor 3RT2 và rơ-le contactor 3RH21 có thể gắn thêm mạch RC hoặc varistor để dập quá áp; dùng được cả diode. Riêng rơ-le giao tiếp (coupling relay) không cần thêm bộ dập và nối thẳng được với mạch điện tử.
- Với các hãng khác (Omron, Schneider, ABB…), nguyên tắc chọn cuộn hút giống nhau: đúng loại điện (AC hay DC), đúng điện áp, và xem có cần bộ dập hay không.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
