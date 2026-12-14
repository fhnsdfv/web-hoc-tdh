---
title: "Động cơ không đồng bộ ba pha"
sources: [kuphaldt-lia, kuphaldt-liec, inovance-md200-guide]
terms: [induction-motor, synchronous-speed, slip, nameplate, three-phase, starting-current]
verified: false
---

## Mục tiêu bài học
- Hiểu từ trường quay và vì sao rô-to quay chậm hơn từ trường một chút.
- Tính được tốc độ đồng bộ và hệ số trượt.
- Đọc được các thông số chính trên nhãn động cơ.

## Lý thuyết

### Từ trường quay
Theo Kuphaldt, động cơ không đồng bộ ba pha là loại động cơ phổ biến nhất trong công nghiệp:
- ba dòng điện xoay chiều lệch pha nhau chạy qua các cuộn dây stato đặt quanh một vòng tròn;
- tổng từ trường của chúng trông như một **từ trường quay** quanh vòng tròn, với độ lớn không đổi;
- giống một dãy đèn nhấp nháy lần lượt: bóng đèn đứng yên nhưng "ánh sáng" như đang chạy.

Rô-to lồng sóc (thanh dẫn ngắn mạch hai đầu) nằm trong từ trường quay. Từ trường cắt qua thanh dẫn, **cảm ứng** ra dòng điện trong rô-to, dòng này sinh mômen kéo rô-to quay theo từ trường.

### Tốc độ đồng bộ và hệ số trượt
**Tốc độ đồng bộ** là tốc độ quay của từ trường. Stato có càng nhiều cực thì từ trường quay càng chậm:

```
n_đb = 120 × f / p        (vòng/phút; f: tần số, p: số cực)
```

| Số cực | n_đb ở 50 Hz | n_đb ở 60 Hz |
|---|---|---|
| 2 | 3000 | 3600 |
| 4 | 1500 | 1800 |
| 6 | 1000 | 1200 |

Kuphaldt giải thích: rô-to **không bao giờ tự đạt** tốc độ đồng bộ. Nếu đạt được, giữa rô-to và từ trường không còn chuyển động tương đối, sẽ không còn cảm ứng, không còn mômen. Rô-to luôn quay **chậm hơn một chút**. Phần chậm hơn đó là **độ trượt**:

```
s = (n_đb − n) / n_đb
```

Ví dụ trong sách: động cơ 4 cực, lưới 60 Hz, tốc độ đồng bộ 1800 vòng/phút, rô-to quay khoảng 1760 vòng/phút. Tải càng nặng, rô-to càng chậm (trượt càng lớn), dòng stato càng tăng, giống như máy biến áp khi tải tăng.

Nếu một nguồn cơ khí kéo rô-to quay **nhanh hơn** tốc độ đồng bộ, động cơ thành **máy phát**, đẩy năng lượng ngược về lưới hoặc về biến tần.

![Từ trường quay của stato và rô-to lồng sóc quay chậm hơn một chút](../images/c2-dong-co-kdb.svg)

### Dòng khởi động
Lúc rô-to đứng yên, động cơ giống máy biến áp có cuộn thứ cấp ngắn mạch, nên dòng khởi động rất lớn (khóa C1, chương 4). Khi tốc độ tăng, dòng giảm về mức bình thường.

### Nhãn động cơ
Các thông số trên nhãn dùng để chọn thiết bị bảo vệ (khóa C1) và để cài biến tần (bài 3). Manual biến tần Inovance MD200 yêu cầu nhập đúng các thông số này:

| Thông số | Ý nghĩa | Tham số MD200 |
|---|---|---|
| Công suất định mức (kW) | Công suất cơ trên trục | F1-01 |
| Điện áp định mức (V) | Ví dụ 380 V tam giác | F1-02 |
| Dòng định mức (A) | Dòng khi chạy đủ tải | F1-03 |
| Tần số định mức (Hz) | 50 Hz | F1-04 |
| Tốc độ định mức (vòng/phút) | Tốc độ thật khi đủ tải, nhỏ hơn tốc độ đồng bộ | F1-05 |

## Ví dụ trên máy thực tế
**Nhãn ghi 50 Hz, 1440 vòng/phút:**
- Tốc độ định mức gần 1500 nhất → động cơ **4 cực**, n_đb = 1500 vòng/phút.
- Hệ số trượt: (1500 − 1440) / 1500 = 0,04 = **4 %**.

**Động cơ chạy chậm hơn hẳn tốc độ định mức và nóng:** tải quá nặng (trượt lớn, dòng lớn) hoặc mất pha. Kiểm tra dòng ba pha bằng ampe kìm, so với dòng định mức trên nhãn.

## Lưu ý theo hãng
- **Inovance MD200:** thông số động cơ ở nhóm F1; nên chạy dò thông số động cơ (auto-tuning, tĩnh hoặc quay) để biến tần tự đo các thông số mà nhãn không ghi.
- Cách đấu sao hay tam giác trên hộp cực tùy điện áp lưới và điện áp ghi trên nhãn (khóa C1, chương 4).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
