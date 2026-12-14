---
title: "CB và cầu chì"
sources: [caothang-khi-cu-dien, abb-mcb-trip-curves, abb-mcb-catalogue, kuphaldt-liec, abb-starting-combinations]
terms: [circuit-breaker, miniature-circuit-breaker, fuse, overload, short-circuit, trip-curve, starting-current]
verified: false
---

## Mục tiêu bài học
- Biết khí cụ điện được chia nhóm thế nào và nhóm nào làm nhiệm vụ bảo vệ.
- Phân biệt quá tải và ngắn mạch, hiểu CB và cầu chì bảo vệ chúng ra sao.
- Đọc được đường cong tác động B, C, D… và chọn đúng loại cho tải.

## Lý thuyết

### Khí cụ điện
Giáo trình Khí cụ điện của Trường Cao đẳng Kỹ thuật Cao Thắng định nghĩa khí cụ điện là thiết bị dùng để **đóng, cắt, điều khiển và bảo vệ** mạch điện. Theo công dụng có các nhóm:
- **đóng cắt:** cầu dao, CB (áp tô mát)… Tần số thao tác thấp;
- **bảo vệ:** bảo vệ người, máy điện, lưới điện khi quá tải, ngắn mạch, dòng rò, sụt áp;
- **mở máy, điều khiển:** công tắc tơ, khởi động từ… Tần số thao tác cao, có thể tới 1500 lần/giờ;
- **tự động điều chỉnh** và **đo lường** (biến dòng, biến áp đo lường).

Theo điện áp, khí cụ điện **hạ thế** dùng dưới 1000 V, **cao thế** từ 1000 V trở lên. Khóa này chỉ xét khí cụ hạ thế trong tủ điện máy.

### Quá tải và ngắn mạch
| | Quá tải | Ngắn mạch |
|---|---|---|
| Dòng điện | Lớn hơn định mức một chút (ví dụ 1,2 đến vài lần) | Rất lớn, có thể hàng chục lần định mức trở lên |
| Nguyên nhân | Động cơ bị kẹt, tải nặng, mất pha | Chạm pha, chạm vỏ, dây chập |
| Nguy hiểm | Dây và cuộn dây nóng dần, giảm tuổi thọ cách điện | Phát hồ quang, cháy nổ ngay lập tức |
| Cần cắt | Sau một thời gian, tùy mức quá tải | Gần như tức thời |

### Cầu chì
Theo sách của Kuphaldt, cầu chì là một đoạn dây được thiết kế để **chảy đứt** khi dòng vượt quá mức cho phép:
- cầu chì luôn mắc **nối tiếp** với phần cần bảo vệ;
- đứt rồi phải **thay mới**, nên đặt trong đế dễ thay;
- loại **cháy chậm** (slow-blow) có phần tử nóng chảy nặng hơn, chịu được dòng khởi động của động cơ mà không đứt ngay. Kuphaldt nêu dòng khởi động động cơ có thể tới khoảng 10 lần dòng làm việc.

### CB tép (MCB)
CB đóng cắt được bằng tay và **tự cắt** khi có sự cố, rồi đóng lại được, không phải thay như cầu chì. Bài viết kỹ thuật của ABB giải thích MCB có **hai cơ cấu cắt**:
- **cơ cấu nhiệt** (thanh lưỡng kim): phản ứng chậm, dùng cho **quá tải**;
- **cơ cấu điện từ** (cuộn dây): phản ứng trong vài mili giây, dùng cho **ngắn mạch**.

Đường cong tác động (trip curve) được định nghĩa trong IEC 60898-1 và IEC 60947-2. Các chữ cái cho biết ngưỡng cắt tức thời của cơ cấu điện từ, theo bội số dòng định mức In:

| Đường cong | Cắt tức thời ở | Dùng cho (theo ABB) |
|---|---|---|
| Z | 2–3 × In | Tải rất nhạy, ví dụ linh kiện bán dẫn |
| B | 3–5 × In | Tải ít dòng khởi động |
| C | 5–10 × In | Tải có dòng khởi động vừa phải |
| K | 10–14 × In | Tải dòng khởi động lớn: động cơ, máy biến áp |
| D | 10–20 × In | Tải có dòng khởi động rất lớn |

Tiêu chuẩn chỉ quy định khoảng; mỗi hãng tự đặt điểm cắt cụ thể trong khoảng đó.

![Đường cong tác động vẽ minh họa, không theo số liệu của hãng nào: phần nhiệt (quá tải) và vùng cắt tức thời (ngắn mạch) của CB B, C, D](../images/c1-duong-cong-cb.svg)

### Khả năng cắt
Ngoài dòng định mức In, CB còn có **khả năng cắt ngắn mạch**: dòng ngắn mạch lớn nhất mà nó cắt được an toàn. Catalogue MCB của ABB ghi hai cách:
- **Icn** theo IEC/EN 60898 (in ở mặt trước CB);
- **Icu/Ics** theo IEC/EN 60947-2 (in ở mặt bên).

Khả năng cắt phải lớn hơn dòng ngắn mạch có thể xảy ra tại chỗ lắp. Trong catalogue của ABB, Icn của các dòng MCB khác nhau, từ 3 kA đến 10 kA.

## Ví dụ trên máy thực tế
**Chọn đường cong CB:**
- CB cho mạch đèn chiếu sáng tủ, ổ cắm: dòng khởi động nhỏ → đường cong B hoặc C.
- CB cho biến áp điều khiển: biến áp có dòng xung lúc đóng điện → ABB khuyên K hoặc D để không cắt nhầm.
- Theo ABB, nếu CB B hay cắt nhầm lúc khởi động là dấu hiệu nên đổi sang đường cong cắt chậm hơn. Đổi lại, ngưỡng cắt cao hơn thì dây và tải chịu nóng nhiều hơn trước khi CB cắt, nên vẫn phải kiểm tra tiết diện dây.

**Bảo vệ động cơ:** catalogue khởi động động cơ của ABB chia bộ khởi động thành ba chức năng:
1. cách ly và bảo vệ ngắn mạch: cầu chì, cầu dao cầu chì hoặc CB;
2. đóng, cắt động cơ: contactor;
3. bảo vệ quá tải: rơ-le nhiệt.

Khi khởi động trực tiếp, dòng khởi động bằng 5,5 đến 7 lần dòng định mức. Vì vậy CB trước động cơ không dùng đường cong B. Thường dùng CB bảo vệ động cơ chuyên dụng (bài 3).

## Lưu ý theo hãng
- **ABB System pro M compact:** MCB có các đường cong B, C, D, K, Z. Trên CB có hai nhãn khả năng cắt: Icn ở mặt trước (theo IEC/EN 60898), Icu/Ics ở mặt bên (theo IEC/EN 60947-2).
- Các hãng khác (Schneider, Siemens, LS, Omron…) dùng cùng ký hiệu đường cong, vì ký hiệu này lấy từ tiêu chuẩn IEC. Thông số chi tiết thì xem catalogue từng hãng.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
