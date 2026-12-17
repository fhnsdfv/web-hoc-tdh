---
title: "Bốn ngôn ngữ lập trình"
sources: [wiki-iec-61131-3, kuphaldt-lia, wiki-structured-text, wiki-function-block-diagram, omron-w501-nj-nx-software, inovance-h5u-guide, inovance-h5u-app-guidance]
terms: [ladder-diagram, function-block-diagram, structured-text, sequential-function-chart, iec-61131-3]
verified: false
---

## Mục tiêu bài học
- Biết bốn ngôn ngữ của IEC 61131-3 và đặc điểm từng ngôn ngữ.
- Viết được cùng một logic bằng LD, FBD, ST.
- Chọn được ngôn ngữ hợp cho từng phần chương trình.

## Lý thuyết

### Bốn ngôn ngữ hiện hành
Bản IEC 61131-3 hiện hành quy định ba ngôn ngữ đồ họa và một ngôn ngữ văn bản:

| Ngôn ngữ | Dạng | Đặc điểm |
|---|---|---|
| **LD** – Ladder Diagram | Đồ họa | Trông giống sơ đồ mạch điện rơ-le; tiếp điểm, cuộn dây |
| **FBD** – Function Block Diagram | Đồ họa | Các khối nối bằng đường dây; dữ liệu đi từ trái sang phải, hai đầu dây phải cùng kiểu dữ liệu |
| **ST** – Structured Text | Văn bản | Ngôn ngữ bậc cao, cú pháp giống Pascal; có IF, CASE, FOR, WHILE |
| **SFC** – Sequential Function Chart | Đồ họa | Tổ chức chương trình thành các bước tuần tự và song song (bài 2.3) |

**IL** (Instruction List, dạng văn bản) có trong các bản trước, bị **đánh dấu lỗi thời** ở bản 2013 và **bị bỏ** ở bản 2025.

### Độ "tự do" của ngôn ngữ
Kuphaldt dẫn cách phân loại của tiêu chuẩn an toàn ISA 84:
- **LD và FBD:** ngôn ngữ "biến thiên hạn chế" (limited variability).
- **IL và các ngôn ngữ máy tính như C:** "biến thiên đầy đủ" (full variability).

Kuphaldt giải thích: ngôn ngữ càng linh hoạt, không giới hạn thì càng dễ vô tình tạo lỗi lúc chạy phức tạp.

### Cùng một logic, ba cách viết
Logic: chạy băng tải khi nhấn `Start`, dừng khi nhấn `Stop` hoặc có lỗi `Fault` (tự giữ, khóa C3).

![Cùng mạch tự giữ viết bằng LD, FBD và ST](../images/t1-ld-fbd-st.svg)

```
(* ST *)
Conveyor := (Start OR Conveyor) AND NOT Stop AND NOT Fault;
```

Ở ST, câu `CASE` không "rơi" xuống nhánh sau: nhánh khớp đầu tiên được chạy rồi thoát khỏi CASE. Đây là điểm khác với `switch` trong C, cần nhớ khi viết máy trạng thái (bài 2.2).

### Chọn ngôn ngữ
Bảng dưới là gợi ý thường gặp, không phải quy định của tiêu chuẩn:

| Phần chương trình | Ngôn ngữ hợp | Lý do |
|---|---|---|
| Logic bit, khóa liên động, an toàn | LD | Dễ đọc, gần bản vẽ điện; thợ điện bảo trì quen |
| Nối các khối chức năng có sẵn (PID, scaling) | FBD | Thấy rõ dòng dữ liệu giữa các khối |
| Tính toán, xử lý mảng, chuỗi, máy trạng thái lớn | ST | Gọn hơn nhiều so với ladder |
| Trình tự máy nhiều bước | SFC (nếu PLC hỗ trợ), hoặc LD/ST theo bài chương 2 | Thấy được máy đang ở bước nào |

Một chương trình thường **trộn** nhiều ngôn ngữ: mỗi POU viết bằng ngôn ngữ hợp với nó.

## Ví dụ trên máy thực tế
**Máy chiết rót trên NJ/NX:**
- Program `P_IO` viết bằng ST: mỗi dòng ánh xạ một đầu vào, đầu ra; phép tính đổi thang đo cảm biến mức cũng viết bằng ST.
- Program trình tự và khóa liên động viết bằng LD để kỹ thuật viên dễ theo dõi online.

## Lưu ý theo hãng
- **Omron NJ/NX:** chỉ có **LD và ST**; ladder có thể chèn đoạn ST trực tiếp (inline ST) (W501).
- **Inovance H5U:** ngôn ngữ **LD và SFC**, FB/FC viết bằng LD (H5U user guide 2025). Tài liệu H5U Application Guidance (2021) có trang tính năng ghi "FBD + LD Programming"; hai tài liệu không khớp, nên kiểm tra lại trong phiên bản AutoShop đang dùng.
- Ngôn ngữ hỗ trợ khác nhau theo hãng và đời PLC; kiểm tra trước khi chọn PLC cho dự án.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
