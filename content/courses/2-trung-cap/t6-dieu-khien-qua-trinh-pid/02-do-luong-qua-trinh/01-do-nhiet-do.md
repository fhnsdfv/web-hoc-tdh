---
title: "Đo nhiệt độ: RTD và cặp nhiệt điện"
sources: [kuphaldt-lia-measurement, omron-w479-cp1e-hardware]
terms: [rtd, thermocouple, cold-junction-compensation, analog-signal]
verified: false
---

## Mục tiêu bài học
- Hiểu nguyên lý RTD (Pt100) và cặp nhiệt điện.
- Biết vì sao RTD đấu 3 dây, 4 dây.
- Hiểu bù mối nối lạnh của cặp nhiệt điện.

## Lý thuyết

### RTD (nhiệt điện trở kim loại)
- Điện trở kim loại tăng theo nhiệt độ. RTD công nghiệp thường dùng **bạch kim**; loại phổ biến có điện trở **100 Ω ở 0 °C** (Pt100).
- Công thức gần đúng tuyến tính:

```
R_T ≈ R_ref × (1 + α × (T − T_ref))
```

- Hệ số α của bạch kim công nghiệp thường là **0,00385** (giá trị "châu Âu", dùng phổ biến nhất) hoặc 0,00392. Công thức tuyến tính chỉ gần đúng; chính xác hơn dùng công thức Callendar–van Dusen.

Ví dụ Pt100, α = 0,00385, ở 50 °C: R ≈ 100 × (1 + 0,00385 × 50) ≈ 119,25 Ω.

### Điện trở dây dẫn
Dây nối dài có điện trở, cộng vào điện trở đo được → đọc sai nhiệt độ.
- **2 dây:** điện trở dây cộng thẳng vào kết quả.
- **4 dây** (phương pháp Kelvin): hai dây cấp dòng, hai dây đo áp; loại được điện trở dây.
- **3 dây:** phương án trung gian giữa 2 dây và 4 dây.

![RTD 2 dây, 3 dây, 4 dây và cặp nhiệt điện với mối nối lạnh](../images/t6-nhiet-do.svg)

### Cặp nhiệt điện
- Hai kim loại khác nhau nối với nhau sinh ra điện áp nhỏ phụ thuộc nhiệt độ mối nối.
- Kuphaldt nhấn mạnh: mạch cặp nhiệt điện luôn có **hai** chỗ sinh điện áp: **mối nối đo** (đầu nóng) và **mối nối tham chiếu** (chỗ dây cặp nhiệt nối vào thiết bị đo, "đầu lạnh"). Cặp nhiệt điện vì vậy đo **chênh lệch** nhiệt độ giữa hai mối nối.
- Muốn biết nhiệt độ đầu nóng, thiết bị đo phải biết nhiệt độ đầu lạnh và **bù mối nối lạnh**.
- Có nhiều loại theo cặp kim loại; ví dụ loại K dùng Chromel và Alumel.

### So sánh
| | RTD (Pt100) | Cặp nhiệt điện |
|---|---|---|
| Tín hiệu | Điện trở | Điện áp rất nhỏ (mV) |
| Đấu dây | 3 hoặc 4 dây để giảm ảnh hưởng điện trở dây | Dây nối dài (extension wire) đúng loại; cần bù mối nối lạnh |
| Mạch đo | Đơn giản hơn | Phức tạp hơn vì có hai mối nối |

## Ví dụ trên máy thực tế
**Bể gia nhiệt 60 °C, cảm biến cách tủ điện 30 m:**
- Dùng Pt100 3 dây, đấu vào mô-đun đọc nhiệt độ của PLC, hoặc qua bộ chuyển đổi ra 4–20 mA (khóa T1) để truyền xa.
- Nếu dùng cặp nhiệt điện: dùng dây nối dài đúng loại cặp nhiệt, đấu vào mô-đun có bù mối nối lạnh.

## Lưu ý theo hãng
- Mô-đun đọc nhiệt độ của PLC hỗ trợ loại cảm biến nào (Pt100, loại K, J…), dải đo, cách bù mối nối lạnh: tra manual mô-đun (ví dụ danh sách mô-đun mở rộng trong manual phần cứng Omron CP1E).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
