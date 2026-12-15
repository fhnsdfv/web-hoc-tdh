---
title: "Máy trạng thái bằng ST và thanh ghi dịch"
sources: [wiki-finite-state-machine, wiki-structured-text, omron-w483-cp1e-instructions, plcopen-coding-guidelines]
terms: [state-machine, structured-text, shift-register, rising-edge, step-timeout]
verified: false
---

## Mục tiêu bài học
- Viết trình tự máy bằng biến số bước và câu lệnh CASE trong ST.
- Hiểu nguyên lý trình tự bằng thanh ghi dịch trong ladder.
- Biết các quy tắc để trình tự không bị kẹt hai bước cùng lúc.

## Lý thuyết

### Máy trạng thái bằng biến số bước
Máy trạng thái hữu hạn luôn ở **đúng một** trong số hữu hạn trạng thái, đổi trạng thái khi có đầu vào phù hợp. Trong PLC, cách đơn giản nhất là một biến số nguyên `Step` lưu bước hiện tại và câu `CASE` trong ST:

```
CASE Step OF
  0:  (* Chờ *)
      IF Ready AND StartPulse AND PartIn THEN Step := 10; END_IF;
  10: (* Kẹp ra *)
      IF ClampEnd THEN Step := 20; END_IF;
  20: (* Ép xuống *)
      IF PressEnd THEN Step := 30; END_IF;
  30: (* Ép lên *)
      IF PressOrg THEN Step := 40; END_IF;
  40: (* Nhả kẹp *)
      IF ClampOrg THEN Count := Count + 1; Step := 0; END_IF;
END_CASE;

(* Đầu ra tính một chỗ, sau CASE *)
Clamp     := (Step >= 10) AND (Step <= 30);
PressDown := (Step = 20);
```

Ghi chú:
- Đánh số bước cách 10 (0, 10, 20…) để sau này chèn bước 15 mà không đánh số lại.
- CASE trong ST không rơi xuống nhánh sau: mỗi chu kỳ quét chỉ chạy đúng nhánh của bước hiện tại.
- `Step` chỉ có một giá trị nên **không thể** có hai bước cùng active.
- Đầu ra không ghi trong từng nhánh mà tính **một lần** sau CASE từ giá trị `Step`: đọc một dòng là biết xi lanh bật ở những bước nào.
- Timer quá thời gian: chạy khi `Step` không đổi và `Step <> 0`; reset mỗi khi `Step` đổi.

![Máy trạng thái: mỗi vòng là một bước, mũi tên là điều kiện chuyển](../images/t1-may-trang-thai.svg)

### Thanh ghi dịch trong ladder
Với PLC lập trình bằng ladder, một cách gọn là dùng **thanh ghi dịch**: một word mà **mỗi bit là một bước**, luôn chỉ có **một bit bằng 1**. Bit 1 dịch sang bit kế tiếp mỗi khi bước hiện tại xong.

Lệnh SFT(010) của Omron CP1E (manual W483) có ba đầu vào:
- **Data input:** giá trị đưa vào bit thấp nhất khi dịch.
- **Shift input:** mỗi lần chuyển từ OFF sang ON (sườn lên), toàn bộ dữ liệu từ word đầu `St` tới word cuối `E` dịch trái một bit; bit cao nhất bị mất.
- **Reset input:** xóa toàn bộ thanh ghi.

Manual lưu ý: không dùng nhiều lệnh SFT có vùng word chồng lên nhau, kết quả sẽ không tin cậy.

![Thanh ghi dịch: bit 1 chạy từ bước 1 (bit 0) sang bước 4 (bit 3)](../images/t1-thanh-ghi-dich.svg)

Cách tổ chức thường dùng:
1. **Một rung tạo xung dịch** chứa tất cả điều kiện chuyển: (bit bước 1 AND kẹp ra) OR (bit bước 2 AND ép xuống) OR … Đọc một rung là biết bước nào chờ cảm biến nào.
2. **Data input** chỉ bằng 1 khi bắt đầu chu trình (máy ở bước chờ, nhấn Start).
3. **Lỗi hoặc Stop chỉ cần chặn xung dịch:** bit đứng yên ở bước hiện tại; xử lý xong lỗi, cho dịch tiếp là máy chạy tiếp đúng chỗ.
4. **Xóa thanh ghi** khi hết chu trình và khi khởi tạo, để không bao giờ có hai bit 1.
5. Các rung đầu ra dùng bit bước: ví dụ `Clamp` bật khi bit bước 1, 2 hoặc 3 bằng 1.

### So sánh
| | Biến số bước + CASE (ST) | Thanh ghi dịch (LD) |
|---|---|---|
| Ngôn ngữ | ST | Ladder |
| Hai bước cùng active | Không thể | Không, nếu tuân thủ quy tắc xóa và data input |
| Chèn bước | Dễ (đánh số cách 10) | Phải dịch lại các bit phía sau |
| Theo dõi online | Xem giá trị `Step` | Xem word thanh ghi, bit nào bằng 1 |

### Quy tắc chung (PLCopen)
PLCopen Coding Guidelines có hai quy tắc liên quan trực tiếp:
- **Đầu ra vật lý chỉ ghi một lần mỗi chu kỳ** (CP12): đừng bật `Clamp` ở bước 1 bằng một rung và tắt ở bước 4 bằng rung khác ghi thẳng ra đầu ra; gom điều kiện vào một chỗ.
- **Mỗi instance FB chỉ gọi một lần mỗi chu kỳ** (CP20): timer quá thời gian của trình tự nên là một instance gọi một chỗ.

## Ví dụ trên máy thực tế
**Máy dừng ở bước 2 vì cảm biến ép xuống lỏng:**
- ST: `Step = 20`, timer quá thời gian chạy hết 2 s → báo "Bước 20: chờ cảm biến ép xuống quá thời gian".
- Thanh ghi dịch: bit bước 2 đang bằng 1, xung dịch bị chặn do lỗi; sửa cảm biến, nhấn Reset, nhấn Start → xung dịch có lại, bit dịch sang bước 3.

## Lưu ý theo hãng
- **Omron CP1E:** lệnh SFT(010), dịch trên sườn lên của shift input (W483).
- **Omron NJ/NX:** viết máy trạng thái bằng ST với CASE.
- **Inovance H5U:** có lệnh dịch bit trong bộ lệnh ứng dụng; tên lệnh và toán hạng tra manual lệnh của H5U.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
