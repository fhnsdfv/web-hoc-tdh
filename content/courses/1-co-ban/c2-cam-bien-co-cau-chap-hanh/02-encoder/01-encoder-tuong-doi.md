---
title: "Encoder tương đối"
sources: [posital-incremental-interface, wiki-incremental-encoder, inovance-h5u-guide]
terms: [incremental-encoder, encoder, pulses-per-revolution, sensor, home-position]
verified: false
---

## Mục tiêu bài học
- Hiểu tín hiệu A, B, Z của encoder tương đối và cách xác định chiều quay.
- Tính được độ phân giải, hiểu cách đếm nhân 4.
- Phân biệt các kiểu ngõ ra HTL, TTL và tín hiệu vi sai.

## Lý thuyết

### Encoder tương đối là gì
Theo tài liệu của POSITAL, encoder tương đối phát ra **một xung mỗi khi trục quay được một góc nhất định**. Số xung mỗi vòng là **độ phân giải** của encoder (ví dụ 1000 xung/vòng).

Encoder tương đối **không biết vị trí tuyệt đối**: bộ điều khiển chỉ đếm xung từ một điểm bắt đầu. Đổi lại, bên trong encoder đơn giản nên giá rẻ hơn encoder tuyệt đối.

### Tín hiệu A, B, Z
- **A và B:** hai chuỗi xung vuông lệch nhau **90°**.
  - Quay theo một chiều thì A đi trước B 90°; quay chiều ngược lại thì B đi trước.
  - Nhờ vậy bộ đếm biết được **chiều quay**.
- **Z** (xung chỉ số): mỗi vòng chỉ lên **một lần**, ở đúng một vị trí. Dùng làm điểm tham chiếu chính xác, ví dụ khi tìm điểm gốc.

![Tín hiệu A, B lệch 90° và xung Z mỗi vòng một lần; bốn sườn trong một chu kỳ](../images/c2-encoder-abz.svg)

### Đếm nhân 4
Bài viết về encoder tương đối trên Wikipedia giải thích:
- **mỗi sườn** (lên hoặc xuống) của A hoặc B ứng với một bước thay đổi vị trí;
- một chu kỳ của A có **bốn sườn**: A lên, B lên, A xuống, B xuống.

Vì vậy, nếu đếm cả bốn sườn (**đếm nhân 4**), độ phân giải đo được bằng **một phần tư** khoảng cách của một chu kỳ.

```
Encoder 1000 xung/vòng, đếm nhân 4 → 4000 bước/vòng → 360° / 4000 = 0,09° mỗi bước
```

### Kiểu ngõ ra
Theo POSITAL:

| Kiểu | Mức tín hiệu | Ghi chú |
|---|---|---|
| **Push-pull (HTL)** | Bằng điện áp cấp, thường 8–30 VDC | Hợp với đầu vào 24 V của PLC |
| **RS422 (TTL)** | Cố định 5 V, không phụ thuộc điện áp cấp | Logic: trên 2 V là mức 1, dưới 0,8 V là mức 0 |
| **Thay thế open collector** | Kiểu NPN (nhận dòng) hoặc PNP (cấp dòng) | Đấu như cảm biến NPN/PNP (chương 1, bài 4) |

**Tín hiệu vi sai:** một số encoder có thêm /A, /B, /Z là tín hiệu **đảo** của A, B, Z.
- Bộ nhận so sánh từng cặp (A phải bằng đảo của /A) để phát hiện lỗi truyền.
- Đi trên cáp xoắn đôi, tín hiệu chống nhiễu tốt hơn.

## Ví dụ trên máy thực tế
**Đo chiều dài băng tải bằng encoder gắn trên con lăn:**
- Encoder 600 xung/vòng gắn vào con lăn có chu vi 200 mm.
- Đếm nhân 4: 2400 bước/vòng → mỗi bước ≈ 200 / 2400 ≈ 0,083 mm.
- Tần số xung khi băng tải chạy 1 m/s: 1000 / 200 = 5 vòng/s → A có 5 × 600 = 3000 xung/s (3 kHz).

**Nối vào PLC Inovance H5U:**
- Theo manual, đầu vào X0–X3 là đầu vào tốc độ cao, đếm được tới 200 kHz.
- Encoder HTL 24 V (hoặc kiểu open collector) đấu vào X0, X1 cho A, B. Nhóm X0–X3 dùng chân chung SS0, chọn nối 24 V hay 0 V theo encoder là NPN hay PNP.
- Tần số 3 kHz ở ví dụ trên nằm xa dưới giới hạn 200 kHz. Đầu vào thường X10–X17 có bộ lọc RC khoảng 15 ms, không dùng để đếm encoder.

## Lưu ý theo hãng
- **POSITAL:** có encoder lập trình được: chỉnh độ phân giải, chọn ngõ ra HTL hay TTL bằng phần mềm, giúp giảm số mã phải trữ kho.
- **Inovance H5U:** X0–X3 hỗ trợ đếm tốc độ cao và ngắt; cách cấu hình bộ đếm (chế độ A/B pha, nhân tần) xem phần đếm tốc độ cao trong manual lập trình của PLC.
- Encoder TTL 5 V vi sai không đấu thẳng vào đầu vào 24 V của PLC; cần module đếm hoặc bộ chuyển đổi phù hợp. Xem datasheet của cả encoder và PLC.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
