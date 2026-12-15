---
title: "Đo áp suất, mức và lưu lượng"
sources: [kuphaldt-lia-measurement, kuphaldt-lia]
terms: [strain-gauge, hydrostatic-level, differential-pressure-flow, analog-signal, current-loop]
verified: false
---

## Mục tiêu bài học
- Hiểu nguyên lý cảm biến áp suất dùng strain gauge.
- Đo mức bằng áp suất thủy tĩnh.
- Đo lưu lượng bằng chênh áp và hiểu quan hệ căn bậc hai.

## Lý thuyết

### Áp suất
Nhiều cảm biến áp suất dùng phần tử **áp điện trở** (piezoresistive): điện trở thay đổi theo lực ép. **Strain gauge** là ví dụ điển hình: dán lên một phần tử chịu lực (màng); khi màng biến dạng, dây dẫn của strain gauge dãn hoặc co, điện trở thay đổi theo tỉ số chiều dài trên tiết diện (R ∝ l/A).

Bộ truyền áp suất chuyển thay đổi này thành tín hiệu chuẩn, thường 4–20 mA (khóa T1).

### Mức theo áp suất thủy tĩnh
Cột chất lỏng tạo áp suất ở đáy:

```
P = ρ × g × h
```

Quan hệ giữa chiều cao cột và áp suất là **cố định cho một chất lỏng** (một khối lượng riêng), **không phụ thuộc** bề rộng hay hình dạng bể. Đo áp suất ở đáy suy ra được mức.

Ví dụ: nước (ρ ≈ 1000 kg/m³), h = 2 m → P ≈ 1000 × 9,81 × 2 ≈ 19,6 kPa.

Lưu ý: khối lượng riêng đổi (nhiệt độ, nồng độ) thì cùng áp suất ứng với mức khác.

![Đo mức bằng áp suất ở đáy bể; đo lưu lượng bằng chênh áp qua tấm tiết lưu](../images/t6-ap-suat-muc-luu-luong.svg)

### Lưu lượng theo chênh áp
Cho chất lỏng đi qua chỗ thắt (tấm tiết lưu, ống venturi): vận tốc tăng, áp suất sau chỗ thắt giảm. Chênh áp đo bằng bộ truyền chênh áp. Kuphaldt nêu quy luật chung của mọi phần tử loại này: **lưu lượng tỉ lệ với căn bậc hai của (chênh áp / khối lượng riêng)**:

```
Q ∝ √(ΔP / ρ)
```

Hệ quả: chênh áp giảm còn 1/4 thì lưu lượng chỉ giảm còn 1/2. PLC phải **lấy căn bậc hai** tín hiệu chênh áp (nếu bộ truyền chưa làm) trước khi dùng làm lưu lượng.

## Ví dụ trên máy thực tế
**Bể chứa dung dịch tẩy rửa:**
- Cảm biến áp suất 0–50 kPa ở đáy bể, 4–20 mA vào PLC.
- Dung dịch ρ ≈ 1050 kg/m³: mức (m) = P / (1050 × 9,81).
- Báo mức thấp để dừng bơm (chống chạy khô), mức cao để dừng cấp.

## Lưu ý theo hãng
- Dải đo, kiểu tín hiệu, cách bù nhiệt của bộ truyền tra datasheet. Mô-đun analog của PLC đổi tín hiệu ra số theo dải riêng (khóa T1).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
