---
title: "Đọc mạch động lực và mạch điều khiển"
sources: [kuphaldt-lia, myelectrical-refdes, abb-starting-combinations, siemens-3rt2-manual]
terms: [power-circuit, control-circuit, circuit-diagram, wire-number, reference-designation, ladder-diagram, coil]
verified: false
---

## Mục tiêu bài học
- Phân biệt mạch động lực và mạch điều khiển trên bộ bản vẽ.
- Đọc mạch điều khiển theo từng nhánh: thanh nguồn, tiếp điểm, cuộn dây.
- Dùng số dây và mã thiết bị để dò mạch từ bản vẽ ra tủ điện.

## Lý thuyết

### Hai phần của bản vẽ
| | Mạch động lực | Mạch điều khiển |
|---|---|---|
| Dẫn | Dòng lớn tới tải: động cơ, điện trở sấy | Dòng nhỏ: cuộn hút, đèn, đầu vào PLC |
| Điện áp | Điện lưới, ví dụ 3 pha 400 V | Điện áp thấp, ví dụ 24 VDC hoặc 230 VAC |
| Thiết bị | CB, cầu chì, tiếp điểm chính contactor, rơ-le nhiệt, động cơ | Nút nhấn, tiếp điểm phụ, cuộn hút, rơ-le thời gian, đèn |
| Cách vẽ | Ba dây (hoặc một dây đại diện cho cả ba pha) | Sơ đồ dạng thang |

Hai phần **nối với nhau qua tên thiết bị**: tiếp điểm chính của `-K1` vẽ ở mạch động lực, còn cuộn hút `-K1` và tiếp điểm phụ của nó vẽ ở mạch điều khiển.

### Sơ đồ dạng thang
Sách của Kuphaldt mô tả sơ đồ thang (ladder diagram):
- hai cực của nguồn vẽ thành **hai thanh dọc** như hai thanh của cái thang;
- mỗi **bậc thang** nằm ngang chứa các tiếp điểm, rồi đến tải (cuộn hút, đèn, van) ở cuối;
- cuộn dây và tiếp điểm của cùng một rơ-le **liên kết bằng tên**, không vẽ đường nét đứt nối chúng như sơ đồ điện tử;
- **mọi dây đều được đánh số**, các điểm cùng điện thế mang cùng số.

Có bộ bản vẽ xoay sơ đồ 90°: hai thanh nguồn nằm ngang, các nhánh vẽ dọc. Cách đọc vẫn vậy: đi từ thanh nguồn này, qua các tiếp điểm, tới tải, về thanh nguồn kia.

![Một trang mạch điều khiển: thanh nguồn, nhánh, số dây và bảng tham chiếu tiếp điểm dưới cuộn dây](../images/c1-doc-mach-dieu-khien.svg)

### Cách đọc một nhánh
1. Tìm **tải** ở cuối nhánh (cuộn hút, đèn…): nhánh này để làm gì?
2. Đọc các tiếp điểm từ thanh nguồn tới tải:
   - **nối tiếp** nghĩa là phải **cùng** thỏa mãn;
   - **song song** nghĩa là **một trong các** điều kiện là đủ.
3. Với mỗi tiếp điểm, tra xem **cuộn dây hoặc thiết bị nào** làm nó đổi trạng thái (theo tên).
4. Nhớ rằng tiếp điểm vẽ ở trạng thái **thường**.

### Tham chiếu chéo
Bộ bản vẽ nhiều trang được chia thành trang và cột. Nhiều bộ bản vẽ in dưới mỗi cuộn dây một bảng nhỏ liệt kê các tiếp điểm của nó: thường mở hay thường đóng, nằm ở trang nào, cột nào. Nhờ vậy, từ cuộn dây tìm được hết tiếp điểm, và ngược lại.

## Ví dụ trên máy thực tế
Đọc nhánh 1 trong hình trên: `+24V → -S1 (11-12) → -S2 (13-14) → -K1 (A1-A2) → 0V`, song song với `-S2` là `-K1 (13-14)`.
1. Tải: cuộn hút `-K1`, tức contactor của động cơ.
2. `-S1` là nút nhấn thường đóng mắc nối tiếp: nhấn vào thì nhánh bị cắt, đây là nút **Stop**.
3. `-S2` là nút nhấn thường mở: nhấn vào thì cuộn hút có điện, đây là nút **Start**.
4. `-K1 13-14` song song với `-S2`: khi `-K1` đã hút, tiếp điểm này giữ cho cuộn dây có điện sau khi thả nút Start. Đây là mạch **tự giữ** (chương 4).

**Dò lỗi theo số dây:** cuộn `-K1` không hút. Bản vẽ ghi dây số 3 nối `-S2` và `-K1 A1`. Đo áp giữa dây 3 và 0V khi đang nhấn Start:
- có 24 V mà `-K1` không hút: nghi cuộn dây hoặc dây 0V của nó;
- không có 24 V: dò ngược về dây 2, dây 1 để tìm chỗ hở.

## Lưu ý theo hãng
- Catalogue khởi động động cơ của ABB và manual contactor 3RT2 của Siemens có sơ đồ mẫu cho các cách khởi động (trực tiếp, đảo chiều, sao – tam giác). Khi vẽ mạch, đối chiếu sơ đồ mẫu của đúng loại thiết bị đã chọn.
- Cách đánh số trang, cột và mã tham chiếu chéo khác nhau giữa các phần mềm vẽ điện và các công ty; đọc trang hướng dẫn đầu bộ bản vẽ.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
