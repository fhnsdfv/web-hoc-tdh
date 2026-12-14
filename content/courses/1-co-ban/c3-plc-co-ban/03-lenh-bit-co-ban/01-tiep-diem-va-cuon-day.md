---
title: "Tiếp điểm và cuộn dây"
sources: [omron-w483-cp1e-instructions, kuphaldt-lia]
terms: [ladder-diagram, normally-open-contact, normally-closed-contact, coil, rung, mnemonic]
verified: false
---

## Mục tiêu bài học
- Hiểu ladder là "mạch ảo": tiếp điểm ảo, cuộn dây ảo, dòng điện ảo.
- Dùng được các lệnh LD, AND, OR, NOT, OUT của Omron.
- Viết đúng nút Stop đấu dây thường đóng và tránh lỗi trùng cuộn dây.

## Lý thuyết

### Ladder là mạch ảo
Kuphaldt hướng dẫn nghĩ về sơ đồ ladder như **mạch ảo**: "dòng điện ảo" chạy qua các **tiếp điểm ảo** (khi chúng đóng) để làm **cuộn dây ảo** có điện.
- **Tiếp điểm thường mở** (khoảng trống giữa hai vạch): "đóng" khi bit của nó là ON.
- **Tiếp điểm thường đóng** (có gạch chéo): "đóng" khi bit của nó là OFF.
- **Cuộn dây:** ghi kết quả của nhánh vào một bit. Nhánh thông thì bit ON, không thông thì bit OFF.

Một bit có thể dùng cho **bao nhiêu tiếp điểm cũng được**. Manual Omron ghi không giới hạn số lần dùng bit I/O, bit nội, timer làm tiếp điểm trong chương trình.

![Nối tiếp là VÀ, song song là HOẶC, tiếp điểm thường đóng là ĐẢO](../images/c3-tiep-diem-cuon-day.svg)

### Các lệnh của Omron
Bảng lệnh của CP1E (W483):

| Lệnh | Ý nghĩa |
|---|---|
| `LD` / `LD NOT` | Bắt đầu một nhánh logic từ tiếp điểm thường mở / thường đóng |
| `AND` / `AND NOT` | Nối tiếp thêm một tiếp điểm thường mở / thường đóng |
| `OR` / `OR NOT` | Nối song song thêm một tiếp điểm thường mở / thường đóng |
| `AND LD` / `OR LD` | Nối tiếp / song song hai khối logic |
| `NOT` | Đảo điều kiện thực hiện |
| `OUT` / `OUT NOT` | Ghi điều kiện (hoặc điều kiện đảo) ra bit |

Viết ladder trên phần mềm thì không cần gõ các lệnh này. Nhưng khi đọc chương trình dạng **mã lệnh** (mnemonic) hoặc in ra, sẽ gặp chúng. Ví dụ nhánh "A nối tiếp B ra Y1":

```
LD   0.00
AND  0.01
OUT  100.00
```

### Nút Stop đấu thường đóng
Đây là chỗ người mới học hay nhầm nhất, và Kuphaldt dành hẳn một đoạn để giải thích:
- Nút Stop thật được đấu **thường đóng**, để đứt dây hay hỏng nút thì máy dừng (khóa C1).
- Khi không ai nhấn, dòng đi qua nút vào đầu vào PLC → bit đầu vào **ON**.
- Vì vậy trong chương trình, Stop được viết bằng **tiếp điểm thường mở**: bit ON (không nhấn) thì tiếp điểm đóng, cho phép chạy; nhấn Stop thì bit OFF, tiếp điểm mở, dừng máy.

Kuphaldt cho rằng sự nhầm lẫn đến từ việc hiểu sai chữ "thường": tiếp điểm ảo thường mở hay thường đóng chỉ nói về **bit**, không nói về nút nhấn thật.

![Nút Stop đấu dây thường đóng, viết trong chương trình bằng tiếp điểm thường mở](../images/c3-nut-stop.svg)

### Không dùng một cuộn dây hai lần
Nếu bit `100.00` được ghi bằng `OUT` ở hai nhánh khác nhau, nhánh viết **sau** sẽ quyết định giá trị cuối cùng của chu kỳ (bài chu kỳ quét). Nhánh đầu coi như vô tác dụng, và các nhánh đọc bit này ở giữa hai chỗ ghi sẽ thấy giá trị không nhất quán. Muốn nhiều điều kiện cùng bật một đầu ra, gộp các điều kiện song song vào **một** nhánh.

## Ví dụ trên máy thực tế
**Đèn báo động sáng khi quá tải HOẶC cửa mở, nhưng chỉ khi máy đang bật nguồn điều khiển:**
- Điều kiện: (quá tải `0.02` HOẶC cửa mở `0.04`) VÀ nguồn điều khiển `0.05`.
- Ladder: hai tiếp điểm `0.02`, `0.04` song song, rồi nối tiếp `0.05`, ra cuộn `100.03`.

Mã lệnh:

```
LD   0.02
OR   0.04
AND  0.05
OUT  100.03
```

## Lưu ý theo hãng
- **Omron CP1E:** mỗi lệnh LD, AND, OR có thêm các biến thể bắt sườn (`@`, `%`) và làm tươi tức thời (`!`), xem bài 2. Lệnh `!` đọc ghi thẳng ra đầu nối, không đợi lần làm tươi I/O của chu kỳ.
- Các hãng khác (Inovance, Mitsubishi, Siemens) có lệnh tương đương với tên khác nhau; ladder vẽ thì giống nhau về ý nghĩa.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
