---
title: "Giác hút và chân không"
sources: [schmalz-vacuum-knowledge, schmalz-suction-cup-design, schmalz-holding-force, nwtc-pneumatics]
terms: [suction-cup, vacuum-ejector, compressed-air, solenoid-valve]
verified: false
---

## Mục tiêu bài học
- Hiểu giác hút giữ vật nhờ chênh lệch áp suất.
- Tính lực giữ lý thuyết của giác hút và áp dụng hệ số an toàn.
- Biết các trường hợp tải cần xét khi thiết kế tay gắp chân không.

## Lý thuyết

### Nguyên lý
Giác hút tạo một vùng áp suất thấp hơn áp suất khí quyển giữa giác và mặt vật. Không khí bên ngoài ép vật vào giác. Theo Schmalz, lực giữ bằng **chênh lệch áp suất nhân diện tích hút hiệu dụng**:

```
F = Δp × A
```

Đây chính là công thức "áp suất nhân diện tích" giống lực của xi lanh ở bài 2 (giáo trình NWTC), chỉ khác là áp suất ở đây là phần chênh lệch so với khí quyển.

Lực giữ của giác phụ thuộc **đường kính hiệu dụng** của nó, ngoài ra còn phụ thuộc tình trạng bề mặt vật và số lượng giác.

Chân không trong máy công nghiệp thường được tạo bằng bộ tạo chân không dùng khí nén (ejector) hoặc bơm chân không. Van điện từ đóng ngắt khí cấp cho bộ tạo chân không giống như cấp khí cho xi lanh (bài 3).

![Giác hút: chênh áp giữa không khí bên ngoài và vùng chân không tạo lực giữ; ba trường hợp tải](../images/c2-giac-hut.svg)

### Ba trường hợp tải
Schmalz yêu cầu tính theo **trường hợp tải xấu nhất**, tức trường hợp cần lực giữ lý thuyết lớn nhất:

| Trường hợp | Giác | Hướng lực | Lực giữ chủ yếu nhờ |
|---|---|---|---|
| I | Nằm ngang | Thẳng đứng | Lực hút vuông góc mặt vật |
| II | Nằm ngang | Nằm ngang (gia tốc khi di chuyển ngang) | **Ma sát** giữa giác và vật |
| III | Thẳng đứng | Thẳng đứng | **Ma sát** giữa giác và vật |

Với trường hợp I (nâng vật thẳng đứng với gia tốc a):

```
F_TH = m × (g + a) × S
```

Ở trường hợp II và III, lực phải truyền qua **ma sát**, nên công thức có thêm hệ số ma sát μ và lực giữ cần lớn hơn nhiều. Schmalz nhấn mạnh không có giá trị μ dùng chung cho mọi trường hợp; phải **đo thử** μ giữa giác và vật thật.

### Hệ số an toàn
Theo Schmalz:
- tối thiểu **1,5** cho vật phẳng, kín, không xốp;
- **2,0 trở lên** cho vật khó: không đồng nhất, xốp, nhám hoặc dính dầu;
- **2,5 trở lên** khi phải **xoay** vật trong lúc gắp;
- Schmalz khuyên dùng ít nhất 2. Quy định phòng tai nạn của Đức (UVV) bắt buộc tối thiểu 1,5.

## Ví dụ trên máy thực tế
**Nâng tấm thép 20 kg bằng 4 giác, nâng thẳng đứng, gia tốc 5 m/s², tấm phẳng, khuyên dùng S = 2:**
- F_TH = 20 × (9,81 + 5) × 2 ≈ **592 N** cho cả tay gắp.
- Mỗi giác cần chịu ≈ 592 / 4 ≈ 148 N.
- Với độ chân không 0,6 bar (Δp = 0,06 N/mm²), diện tích hiệu dụng cần ≈ 148 / 0,06 ≈ 2470 mm², tức đường kính hiệu dụng khoảng 56 mm.
- Chọn giác có đường kính lớn hơn một chút, rồi kiểm tra lực hút ghi trong catalogue lớn hơn 148 N.

Nếu tay gắp còn **di chuyển ngang nhanh** (trường hợp II), phải tính thêm theo hệ số ma sát đo được; thường lực cần lớn hơn hẳn so với chỉ nâng thẳng.

**An toàn:** vật treo bằng giác có thể rơi khi mất khí hoặc mất điện. Không cho người đứng dưới vật đang gắp. Thiết kế mạch để biết khi chân không không đủ (dùng công tắc hoặc cảm biến chân không).

## Lưu ý theo hãng
- **Schmalz:** catalogue ghi sẵn lực hút của từng giác; lực đó phải lớn hơn lực giữ lý thuyết đã tính (kèm hệ số an toàn). Trang "Vacuum knowledge" có ví dụ tính chi tiết cho tấm thép.
- Với các hãng khác (SMC, Festo, Piab…), nguyên tắc tính giống nhau; số liệu giác hút và bộ tạo chân không lấy từ catalogue của đúng hãng.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
