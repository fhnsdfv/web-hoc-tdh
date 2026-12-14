---
title: "Rơ-le nhiệt và bảo vệ động cơ"
sources: [abb-thermal-overload, siemens-ic10-protection, abb-starting-combinations, kuphaldt-liec]
terms: [thermal-overload-relay, trip-class, motor-protection-circuit-breaker, overload, short-circuit, contactor, induction-motor]
verified: false
---

## Mục tiêu bài học
- Hiểu rơ-le nhiệt bảo vệ quá tải cho động cơ thế nào và đấu vào mạch ra sao.
- Chỉnh đúng dòng cho rơ-le nhiệt, hiểu cấp ngắt (trip class).
- Biết CB bảo vệ động cơ gộp những chức năng nào.

## Lý thuyết

### Một bộ khởi động động cơ gồm gì
Catalogue khởi động động cơ của ABB chia làm ba chức năng:

| Chức năng | Thiết bị |
|---|---|
| Cách ly, bảo vệ ngắn mạch | Cầu chì, cầu dao cầu chì hoặc CB |
| Đóng, cắt động cơ | Contactor |
| Bảo vệ quá tải | Rơ-le nhiệt |

![Một nhánh động cơ: bảo vệ ngắn mạch, contactor, rơ-le nhiệt; tiếp điểm 95-96 cắt cuộn hút khi quá tải](../images/c1-nhanh-dong-co.svg)

### Rơ-le nhiệt hoạt động thế nào
Theo catalogue rơ-le nhiệt của ABB:
- Mỗi pha có một **thanh lưỡng kim**, được dòng động cơ đốt nóng gián tiếp. Nóng quá thì thanh lưỡng kim cong lên, làm rơ-le tác động.
- Khi tác động, các tiếp điểm phụ đổi trạng thái:
  - **95-96** (thường đóng) mắc nối tiếp với cuộn hút contactor, mở ra để cắt contactor;
  - **97-98** (thường mở) đóng lại để báo lỗi về PLC hoặc đèn.
  
  Hai tiếp điểm này cách điện với nhau, nên dùng được cho hai mạch khác nhau.
- **Dòng chỉnh định là dòng định mức của động cơ, không phải dòng cắt:** rơ-le không cắt ở 1,05 lần dòng chỉnh định và cắt ở 1,2 lần.
- **Cơ cấu cắt tự do:** nhấn giữ nút Reset cũng không ngăn được rơ-le cắt khi có sự cố.
- **Bù nhiệt độ môi trường**, để tủ nóng hay lạnh thì ngưỡng cắt không đổi nhiều.
- **Bảo vệ mất pha:** khi mất một pha, thời gian cắt được rút ngắn.

Rơ-le nhiệt **không bảo vệ ngắn mạch**. ABB ghi rơ-le được thiết kế để tự chịu được dòng sự cố cho tới khi thiết bị bảo vệ ngắn mạch mắc nối tiếp phía trước cắt. Vì vậy luôn phải có cầu chì hoặc CB trước nó.

### Cấp ngắt
Động cơ khởi động nặng, thời gian khởi động dài cần rơ-le cắt chậm hơn để không cắt nhầm lúc khởi động. Cấp ngắt (trip class) cho biết rơ-le cắt nhanh hay chậm:
- ABB: rơ-le nhiệt loại thường có cấp **10 A**, dùng cho thời gian khởi động bình thường; loại cho khởi động nặng có cấp **30**.
- Rơ-le điện tử của ABB và Siemens chỉnh được cấp 5, 10, 20, 30.

Số càng lớn thì rơ-le cắt càng chậm. Thời gian cắt cụ thể ứng với từng cấp xem trên đường cong tác động trong catalogue của hãng.

### CB bảo vệ động cơ
CB bảo vệ động cơ (MPCB) gộp bảo vệ ngắn mạch và bảo vệ quá tải vào một thiết bị. Ví dụ dòng SIRIUS 3RV2 của Siemens:
- **phần nhiệt chỉnh được** bảo vệ quá tải, cấp 10 (một số cỡ lớn có cấp 20);
- **phần điện từ** cắt tức thời ngắn mạch ở **13 lần** dòng định mức;
- dùng được làm cầu dao chính và công tắc dừng khẩn cấp, có chức năng cách ly.

Siemens nhấn mạnh: dù cùng công suất, các động cơ có dòng làm việc, dòng khởi động khác nhau. Bảng công suất trong catalogue chỉ để tham khảo, **thông số trên nhãn động cơ mới là căn cứ chọn**.

## Ví dụ trên máy thực tế
**Bảo vệ bơm 7,5 kW, 400 V, nhãn ghi 15,5 A, khởi động trực tiếp.**

*Cách 1: CB + contactor + rơ-le nhiệt*
- Chọn rơ-le nhiệt có dải chỉnh định chứa 15,5 A, ví dụ dải 13 đến 18 A; vặn núm về 15,5 A.
- Nối 95-96 vào mạch cuộn hút, 97-98 về đầu vào PLC báo "quá tải bơm".
- Phía trước đặt CB hoặc cầu chì đúng loại theo bảng phối hợp của hãng.

*Cách 2: MPCB + contactor*
- Chọn MPCB có dải chỉnh định chứa 15,5 A, chỉnh về 15,5 A.
- Tiếp điểm phụ của MPCB báo trạng thái về PLC.

**Khi rơ-le nhiệt cắt:** đừng reset ngay. Kiểm tra trước:
- bơm có bị kẹt không;
- dòng ba pha có cân bằng không, có mất pha không;
- rơ-le có chỉnh đúng dòng trên nhãn động cơ không.

## Lưu ý theo hãng
- **ABB TA..DU:** cấp 10 A; tiếp điểm phụ 95-96 (thường đóng) và 97-98 (thường mở); chọn được reset bằng tay hoặc tự động. Có cuộn reset từ xa, khi đó rơ-le phải đặt ở chế độ reset bằng tay.
- **Siemens 3RV2:** cấp 10 (cỡ S2, S3 có thêm cấp 20); cắt tức thời ở 13 lần dòng định mức với loại bảo vệ động cơ.
- Ở mạch khởi động sao – tam giác, rơ-le nhiệt không chỉnh theo dòng định mức động cơ mà theo dòng trong dây pha của cuộn dây (chương 4, bài 3).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
