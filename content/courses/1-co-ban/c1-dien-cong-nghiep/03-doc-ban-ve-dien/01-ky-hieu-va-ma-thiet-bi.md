---
title: "Ký hiệu, mã thiết bị và ký hiệu đầu nối"
sources: [myelectrical-refdes, wiki-iec-81346, siemens-3rt2-manual, abb-thermal-overload, kuphaldt-lia]
terms: [graphical-symbol, reference-designation, terminal-marking, circuit-diagram, contactor, relay, normally-open-contact, normally-closed-contact]
verified: false
---

## Mục tiêu bài học
- Nhận ra các ký hiệu thường gặp trên bản vẽ điện theo IEC.
- Đọc được mã tham chiếu thiết bị như `-K1`, `=M1+A1-Q1` và biết chữ cái chỉ loại thiết bị.
- Đọc được ký hiệu đầu nối của contactor, rơ-le, rơ-le nhiệt.

## Lý thuyết

### Bộ tiêu chuẩn cho bản vẽ
| Tiêu chuẩn | Nội dung |
|---|---|
| IEC 60617 | Ký hiệu đồ họa cho sơ đồ, được duy trì dưới dạng cơ sở dữ liệu |
| IEC 81346 | Nguyên tắc cấu trúc và mã tham chiếu thiết bị |
| IEC 61082 | Cách lập tài liệu, bản vẽ điện |

IEC 81346 do IEC và ISO cùng ban hành, thay cho IEC 61346 (1996) đã bị hủy.

### Ký hiệu thường gặp
![Một số ký hiệu thường gặp (vẽ minh họa): tiếp điểm thường mở, thường đóng, nút nhấn, cuộn hút, đèn, cầu chì, rơ-le nhiệt, CB, động cơ, máy biến áp](../images/c1-ky-hieu-iec.svg)

Quy ước quan trọng nhất: tiếp điểm luôn được vẽ ở **trạng thái thường**, tức thiết bị không có điện và không bị tác động (chương 2, bài 4).

### Mã tham chiếu thiết bị
Mỗi thiết bị trên bản vẽ có một mã tham chiếu. IEC 81346 dùng ba dấu tiền tố cho ba **khía cạnh**:

| Tiền tố | Khía cạnh | Ví dụ |
|---|---|---|
| `=` | Chức năng: thiết bị thuộc hệ thống nào | `=M1` (băng tải 1) |
| `+` | Vị trí: thiết bị đặt ở đâu | `+A1` (tủ điện 1) |
| `-` | Sản phẩm: thiết bị là cái gì | `-Q1`, `-K12` |

Mã có thứ bậc. Bài viết của myElectrical đưa ví dụ: tủ phân phối `=N-A1` chứa CB `-Q1`, nên mã đầy đủ của CB là `=N-A1-Q1`; nếu CB đó có rơ-le `-K12` thì mã đầy đủ là `=N-A1Q1K12`. Trên một trang bản vẽ, người ta thường chỉ ghi phần cuối (`-Q1`) cho gọn.

### Chữ cái chỉ loại thiết bị
IEC 81346-2 phân loại thiết bị theo **chức năng**, không theo hình dạng. Một số chữ cái hay gặp trong tủ điện (theo bảng 1 của IEC 81346-2 mà myElectrical trích lại):

| Chữ | Nghĩa | Ví dụ |
|---|---|---|
| B | Biến một đại lượng vào thành tín hiệu | Cảm biến, công tắc hành trình |
| F | Bảo vệ trực tiếp khỏi điều kiện nguy hiểm | Cầu chì, rơ-le nhiệt |
| K | Xử lý tín hiệu, thông tin | Rơ-le trung gian, rơ-le thời gian, PLC |
| M | Cung cấp năng lượng cơ học để truyền động | Động cơ |
| P | Hiển thị thông tin | Đèn báo, đồng hồ đo |
| Q | Đóng cắt hoặc điều chỉnh có điều khiển dòng năng lượng | Contactor, CB |
| S | Biến thao tác bằng tay thành tín hiệu | Nút nhấn, công tắc xoay |
| T | Biến đổi năng lượng nhưng giữ nguyên dạng | Máy biến áp |
| W | Dẫn hoặc truyền từ nơi này sang nơi khác | Cáp |
| X | Kết nối | Hàng kẹp đấu dây |

**Cẩn thận:** nhiều bản vẽ cũ, và nhiều công ty hiện nay, vẫn dùng quy ước cũ. Ví dụ contactor ghi `-K1` (quy ước cũ) thay vì `-Q1` (IEC 81346-2), rơ-le nhiệt ghi `-F2`. Luôn xem trang chú giải hoặc quy ước ở đầu bộ bản vẽ trước khi đọc.

### Ký hiệu đầu nối
| Thiết bị | Đầu nối | Quy tắc |
|---|---|---|
| Cuộn hút contactor, rơ-le | A1, A2 | |
| Tiếp điểm chính contactor | L1, L2, L3 vào; T1, T2, T3 ra | |
| Tiếp điểm phụ | Hai chữ số, ví dụ 13-14, 21-22 | Đơn vị 1-2: thường đóng, 3-4: thường mở; hàng chục: số thứ tự (DIN EN 50005) |
| Rơ-le nhiệt (ABB) | 95-96 thường đóng, 97-98 thường mở | |

## Ví dụ trên máy thực tế
Đọc một dòng trong bản vẽ: `=M2+A1-K3  13-14`
- `=M2`: thuộc chức năng "băng tải 2".
- `+A1`: lắp trong tủ A1.
- `-K3`: thiết bị số 3 thuộc nhóm K. Tra chú giải của bộ bản vẽ để biết đó là rơ-le hay contactor.
- `13-14`: tiếp điểm phụ **thường mở** thứ nhất của nó.

Khi đi dây ngoài thực tế, tìm thiết bị theo nhãn `-K3` dán trên tủ, rồi tìm đầu 13 và 14 in trên thân thiết bị.

## Lưu ý theo hãng
- **Siemens:** manual 3RT2 nêu ba tiêu chuẩn cho khối tiếp điểm phụ: DIN EN 50005 (quy tắc chung), DIN EN 50011 (rơ-le contactor, thứ tự cố định) và DIN EN 50012 (contactor động lực). Siemens ghi EN 50012 không còn hiệu lực nhưng vẫn được dùng.
- Phần mềm vẽ điện (EPLAN, AutoCAD Electrical…) có sẵn thư viện ký hiệu IEC và tự đánh mã thiết bị. Chọn đúng bộ quy ước (IEC 81346 hay quy ước riêng của công ty) ngay từ đầu dự án.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
