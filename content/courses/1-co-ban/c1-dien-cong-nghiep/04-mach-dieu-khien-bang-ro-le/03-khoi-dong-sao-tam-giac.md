---
title: "Khởi động sao – tam giác"
sources: [abb-starting-combinations, siemens-3rt2-manual, kuphaldt-lia]
terms: [star-delta-starting, starting-current, contactor, thermal-overload-relay, timer, interlock, three-phase, induction-motor]
verified: false
---

## Mục tiêu bài học
- Hiểu vì sao khởi động sao – tam giác giảm dòng khởi động và nó hợp với loại máy nào.
- Đọc được mạch ba contactor và trình tự chuyển sao sang tam giác.
- Chọn được contactor, rơ-le nhiệt và đấu đúng đầu dây động cơ.

## Lý thuyết

### Nguyên lý
Động cơ có sáu đầu dây (U1-U2, V1-V2, W1-W2), tức ba cuộn dây tách rời. Khi khởi động, đấu ba cuộn thành **sao**: mỗi cuộn chỉ nhận điện áp dây chia √3 (chương 1, bài 3). Khi động cơ đã gần đủ tốc độ, đổi sang **tam giác**: mỗi cuộn nhận đủ điện áp dây.

Theo catalogue của ABB, so với khởi động trực tiếp:
- dòng khởi động giảm còn **một phần ba**;
- mômen khởi động cũng giảm còn **một phần ba**;
- lúc chuyển từ sao sang tam giác thường xuất hiện xung dòng lớn.

### Dùng cho máy nào
Vì mômen khởi động chỉ còn một phần ba, ABB khuyên chỉ dùng cho máy **khởi động không tải, quán tính nhỏ**: máy công cụ, máy nén ly tâm, máy chế biến gỗ… Mômen cản của máy phải luôn nhỏ hơn mômen động cơ khi đấu sao, cho tới lúc chuyển. Để xung dòng lúc chuyển không quá lớn, động cơ phải đạt **ít nhất 80 % tốc độ định mức** trước khi đổi sang tam giác.

**Điều kiện về động cơ:** điện áp định mức khi đấu **tam giác** phải bằng điện áp lưới. ABB lấy ví dụ: lưới 380 V thì dùng động cơ ghi "380 V/660 V" (380 V tam giác, 660 V sao), có 6 đầu dây.

### Ba contactor và trình tự chuyển
| Contactor | Nhiệm vụ |
|---|---|
| `-K1` nguồn (line) | Cấp điện lưới vào đầu U1, V1, W1 |
| `-K2` sao | Nối chụm U2, V2, W2 lại thành điểm sao |
| `-K3` tam giác | Nối U2, V2, W2 vào lưới để thành tam giác |

![Mạch động lực sao – tam giác và trình tự đóng các contactor](../images/c1-sao-tam-giac.svg)

Trình tự theo catalogue của ABB:
1. Nhấn Start: `-K2` (sao) đóng, rồi `-K1` (nguồn) đóng, động cơ khởi động ở chế độ sao. Rơ-le thời gian bắt đầu đếm, thường đặt **6 đến 10 s**.
2. Hết thời gian: `-K2` mở.
3. Sau khoảng **50 ms**, `-K3` (tam giác) đóng, động cơ tăng tốc tới tốc độ định mức.

Khoảng 50 ms giữa lúc `-K2` mở và `-K3` đóng để tránh **ngắn mạch do hồ quang**: `-K2` phải cắt xong hẳn trước khi `-K3` đóng. `-K2` và `-K3` còn được khóa chéo với nhau như mạch đảo chiều (bài 2).

### Chọn thiết bị
Bảng chọn của Siemens cho khởi động bình thường:

| Thiết bị | Chọn theo |
|---|---|
| Contactor sao `-K2` | Ie động cơ × 0,33 |
| Contactor nguồn `-K1` và tam giác `-K3` | Ie động cơ × 0,58 |
| Rơ-le nhiệt | Ie động cơ × 0,58 |

Rơ-le nhiệt đặt ở nhánh contactor nguồn nên đo **dòng trong cuộn dây**, bằng dòng dây chia √3 ≈ 0,58 lần dòng dây. Vì vậy nó được chỉnh ở 0,58 lần dòng định mức trên nhãn động cơ, không phải đúng bằng dòng định mức.

### Đấu đúng đầu dây
Manual Siemens chỉ ra cách đấu **ưu tiên** cho chiều quay thuận: L1 vào U1 và V2, L2 vào V1 và W2, L3 vào W1 và U2.
- Trong lúc chuyển không có dòng, rô-to vẫn quay và sinh ra điện áp dư. Đấu theo cách ưu tiên thì điện áp dư này gần cùng pha với điện áp lưới lúc đóng tam giác, nên xung dòng nhỏ.
- Đấu theo cách khác, ví dụ L1 vào U1 và W2, động cơ vẫn quay đúng chiều nhưng xung dòng lúc chuyển lớn hơn.
- Muốn quay ngược, Siemens lưu ý **không được** đổi hai pha tùy chỗ, vì sẽ thành cách đấu bất lợi. Phải đấu lại theo sơ đồ dành cho chiều ngược trong manual.

## Ví dụ trên máy thực tế
**Máy nén ly tâm 22 kW, 400 V**, khởi động không tải. Bảng tham khảo của ABB cho dòng khoảng 44 A; giả sử nhãn động cơ cũng ghi 44 A, đấu tam giác 400 V.
- Contactor nguồn và tam giác: AC-3 ≥ 0,58 × 44 ≈ 25,5 A.
- Contactor sao: AC-3 ≥ 0,33 × 44 ≈ 14,5 A.
- Rơ-le nhiệt (đặt ở nhánh contactor nguồn): chỉnh ≈ 25,5 A.
- Rơ-le thời gian: bắt đầu từ 6 s. Khi chạy thử, dùng ampe kìm xem dòng đã giảm gần mức ổn định chưa lúc chuyển, rồi chỉnh thời gian sao cho động cơ đạt khoảng 80 % tốc độ.

## Lưu ý theo hãng
- **Siemens 3RA24:** bộ sao – tam giác lắp sẵn gồm ba contactor 3 cực (nguồn, sao, tam giác), có dây nối mạch động lực và module chức năng cho mạch điều khiển. Có bản lắp sẵn và thử nghiệm đủ khóa chéo điện và cơ khí, và bản kit để tự lắp.
- **ABB:** catalogue ghi rõ trình tự `-K2` → `-K1` → hết thời gian → `-K2` mở → 50 ms → `-K3` đóng. Ký hiệu trong catalogue ABB là KM1 (nguồn), KM2 (sao), KM3 (tam giác).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
