---
title: "Encoder tuyệt đối"
sources: [wiki-rotary-encoder, posital-incremental-interface, wiki-incremental-encoder]
terms: [absolute-encoder, incremental-encoder, gray-code, encoder, home-position]
verified: false
---

## Mục tiêu bài học
- Hiểu encoder tuyệt đối khác encoder tương đối ở đâu.
- Phân biệt encoder tuyệt đối một vòng và nhiều vòng.
- Hiểu vì sao encoder tuyệt đối dùng mã Gray.

## Lý thuyết

### Tuyệt đối và tương đối
| | Tương đối | Tuyệt đối |
|---|---|---|
| Đầu ra | Chuỗi xung, phải đếm | Một **mã số** ứng với từng vị trí |
| Mất điện | Mất vị trí, phải về gốc lại | **Giữ** thông tin vị trí khi mất điện |
| Cấu tạo, giá | Đơn giản, rẻ hơn | Phức tạp hơn |

Bài viết về encoder quay trên Wikipedia nhấn mạnh: encoder tuyệt đối **giữ được thông tin vị trí khi mất nguồn**. Còn POSITAL lưu ý encoder tương đối không cho ra vị trí tuyệt đối; khi mất điện hoặc đếm sót xung, vị trí đếm được sẽ sai.

### Một vòng và nhiều vòng
- **Một vòng (single-turn):** biết chính xác góc trong một vòng, nhưng không biết trục đã quay bao nhiêu vòng.
- **Nhiều vòng (multi-turn):** có thêm đĩa mã và bánh răng để đếm số vòng, nên lưu được vị trí qua nhiều vòng quay.
  - Wikipedia ghi thuật ngữ "tuyệt đối nhiều vòng" thường dùng cho encoder phát hiện được chuyển động của trục **kể cả khi không được cấp nguồn**.
  - Nhờ vậy, quay trục bằng tay lúc máy tắt điện thì vị trí vẫn đúng.

### Mã Gray
Đĩa mã của encoder tuyệt đối có nhiều rãnh, mỗi rãnh cho một bit. Nếu dùng mã nhị phân thường:
- đi từ 3 (011) sang 4 (100), **ba bit đổi cùng lúc**;
- Wikipedia lưu ý: nếu đĩa dừng giữa hai ô, hoặc các tiếp điểm đọc không thẳng hàng tuyệt đối, có thể không xác định được góc. Giữa chừng có thể đọc ra một số sai hẳn.

**Mã Gray** được thiết kế để hai vị trí liền nhau chỉ khác nhau **một bit**. Lúc chuyển, giá trị đọc được chỉ có thể là vị trí cũ hoặc vị trí mới. Wikipedia ghi mã Gray thường được dùng cho encoder tuyệt đối.

| Vị trí | Nhị phân | Gray |
|---|---|---|
| 0 | 000 | 000 |
| 1 | 001 | 001 |
| 2 | 010 | 011 |
| 3 | 011 | 010 |
| 4 | 100 | 110 |
| 5 | 101 | 111 |
| 6 | 110 | 101 |
| 7 | 111 | 100 |

![Đĩa mã 3 bit: nhị phân đổi nhiều bit cùng lúc, mã Gray chỉ đổi một bit](../images/c2-ma-gray.svg)

## Ví dụ trên máy thực tế
**Trục nâng hạ của thang máy hàng:**
- Dùng encoder tương đối: sau mỗi lần mất điện, trục phải chạy về công tắc gốc rồi mới làm việc tiếp, dù đang chở hàng.
- Dùng encoder tuyệt đối nhiều vòng: có điện lại là biết ngay vị trí, kể cả khi trục bị trôi lúc mất điện. Không cần chạy về gốc.

**Bàn xoay một vòng có 8 vị trí dừng:** encoder tuyệt đối một vòng là đủ, vì chỉ cần biết góc trong một vòng.

## Lưu ý theo hãng
- Cách encoder tuyệt đối gửi mã vị trí về bộ điều khiển (giao tiếp nối tiếp, bus công nghiệp…) khác nhau theo hãng và được học ở khóa T2, T3.
- Số bit một vòng và số vòng lưu được (ví dụ 12 bit × 16 bit) khác nhau theo từng mã encoder; tra datasheet.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
