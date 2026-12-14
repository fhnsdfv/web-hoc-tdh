---
title: "Contactor"
sources: [siemens-3rt2-manual, kuphaldt-liec, kuphaldt-lia, abb-starting-combinations]
terms: [contactor, main-contact, auxiliary-contact, coil, utilization-category, normally-open-contact, normally-closed-contact, induction-motor]
verified: false
---

## Mục tiêu bài học
- Hiểu cấu tạo contactor: cuộn hút, tiếp điểm chính, tiếp điểm phụ.
- Đọc được loại sử dụng (AC-1, AC-3, AC-15, DC-13…) và dùng nó để chọn contactor.
- Biết cách đánh số tiếp điểm phụ và tiếp điểm gương dùng để làm gì.

## Lý thuyết

### Contactor là gì
Theo sách *Lessons in Electric Circuits*, contactor là một rơ-le dùng để đóng cắt **công suất lớn**:
- thường có nhiều tiếp điểm, phần lớn là **thường mở**, nên mất điện cuộn hút thì tải bị cắt;
- ứng dụng công nghiệp phổ biến nhất là **điều khiển động cơ điện**;
- ngoài tiếp điểm chính, có thể có thêm nhiều **tiếp điểm phụ** thường mở hoặc thường đóng.

| Bộ phận | Đầu nối | Nhiệm vụ |
|---|---|---|
| Cuộn hút | A1, A2 | Nhận lệnh từ mạch điều khiển (nút nhấn, PLC) |
| Tiếp điểm chính (3 cực) | L1, L2, L3 vào; T1, T2, T3 ra | Đóng cắt dòng động lực tới động cơ |
| Tiếp điểm phụ | Số hai chữ số, ví dụ 13-14, 21-22 | Tự giữ, khóa chéo, báo trạng thái về PLC |

![Contactor: cuộn hút A1-A2, ba tiếp điểm chính, tiếp điểm phụ thường mở 13-14 và thường đóng 21-22](../images/c1-contactor.svg)

### Đánh số tiếp điểm phụ
Manual contactor 3RT2 của Siemens tóm tắt quy tắc của DIN EN 50005:
- đầu nối tiếp điểm phụ đánh **hai chữ số**;
- **chữ số hàng đơn vị là số chức năng:** 1 và 2 là tiếp điểm **thường đóng**, 3 và 4 là tiếp điểm **thường mở**;
- **chữ số hàng chục là số thứ tự:** các tiếp điểm cùng chức năng phải có số thứ tự khác nhau.

Ví dụ: 13-14 là tiếp điểm thường mở thứ nhất, 21-22 là tiếp điểm thường đóng thứ hai, 43-44 là thường mở thứ tư.

Thiết bị có số tiếp điểm phụ cố định còn có **mã nhận dạng** hai chữ số: chữ số đầu là số tiếp điểm thường mở, chữ số sau là số tiếp điểm thường đóng. Ví dụ mã "11" là 1 thường mở + 1 thường đóng.

Khi contactor đóng, tiếp điểm thường đóng **mở ra trước**, rồi tiếp điểm thường mở mới đóng lại.

### Loại sử dụng
Theo IEC 60947-4-1 (manual Siemens trích lại), khả năng của contactor được ghi bằng **loại sử dụng** kèm dòng điện hoặc công suất định mức ở một điện áp:

| Loại | Tải |
|---|---|
| AC-1 | Tải thuần trở hoặc ít cảm, lò điện trở |
| AC-2 | Động cơ rô-to dây quấn: khởi động, cắt |
| **AC-3** | **Động cơ lồng sóc: khởi động, cắt khi đang chạy** |
| AC-4 | Động cơ lồng sóc: khởi động, hãm ngược, nhấp chạy (inching) |
| AC-6b | Đóng cắt tụ điện |
| AC-15 | Tiếp điểm phụ: tải điện từ xoay chiều trên 72 VA (cuộn hút) |
| DC-13 | Tiếp điểm phụ: nam châm điện một chiều |

Định mức AC-1 lớn hơn nhiều so với AC-3. Ví dụ trong manual Siemens, cỡ S00 có dòng AC-1 từ 18 đến 50 A, còn định mức AC-3 của các contactor cỡ này chỉ từ 7 đến 16 A ở 400 V. **Chọn contactor cho động cơ luôn theo AC-3**, hoặc theo AC-4 nếu máy hay hãm ngược, nhấp chạy.

Với AC-4, contactor phải cắt dòng bằng 6 lần dòng định mức. Siemens ghi dòng Ie/AC-4 ứng với tuổi thọ tiếp điểm ít nhất 200 000 lần đóng cắt.

### Tiếp điểm gương
Manual Siemens định nghĩa theo IEC 60947-4-1, phụ lục F: **tiếp điểm gương** là tiếp điểm phụ thường đóng **không thể đóng cùng lúc** với một tiếp điểm chính thường mở.
- Nếu tiếp điểm chính bị dính (hàn dính do hồ quang), tiếp điểm gương sẽ không đóng lại được.
- Nhờ vậy mạch an toàn đọc tiếp điểm gương để biết chắc contactor đã thật sự nhả.

Với rơ-le contactor (loại chỉ dùng cho mạch điều khiển), tính chất tương tự gọi là **tiếp điểm dẫn hướng cưỡng bức** (bài 4).

## Ví dụ trên máy thực tế
**Chọn contactor cho bơm 7,5 kW, 400 V, khởi động trực tiếp:**
1. Dòng định mức động cơ: theo nhãn, giả sử 15,5 A (bảng tham khảo của ABB cũng cho khoảng 15,5 A).
2. Loại sử dụng: AC-3.
3. Chọn contactor có dòng AC-3 ở 400 V ≥ 15,5 A. Ví dụ trong manual Siemens, contactor 3RT2018 có định mức 7,5 kW, 16 A (AC-3, 400 V).
4. Điện áp cuộn hút theo nguồn điều khiển, ví dụ 24 VDC.
5. Số tiếp điểm phụ: một thường mở để tự giữ, một để báo về PLC; thêm khối tiếp điểm phụ nếu thiếu.

Nếu bơm này hay nhấp chạy hoặc hãm ngược, phải tra riêng định mức AC-4 của contactor trong catalogue, có khi phải chọn cỡ lớn hơn.

## Lưu ý theo hãng
- **Siemens SIRIUS 3RT2:** contactor động cơ có ít nhất một tiếp điểm thường đóng đều có tính chất tiếp điểm gương, nên dùng được trong mạch an toàn. Khối tiếp điểm phụ gắn thêm phía trước hoặc bên hông.
- Mỗi hãng in định mức AC-3 và AC-1 trên thân contactor và trong catalogue. Đọc đúng cột điện áp (230 V, 400 V, 690 V…), vì công suất định mức đổi theo điện áp.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
