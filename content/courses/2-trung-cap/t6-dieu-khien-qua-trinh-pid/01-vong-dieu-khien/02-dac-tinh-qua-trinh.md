---
title: "Đặc tính quá trình"
sources: [kuphaldt-lia-pid, wiki-pid-controller]
terms: [self-regulating-process, integrating-process, dead-time, process-variable, controller-output]
verified: false
---

## Mục tiêu bài học
- Phân biệt quá trình tự cân bằng, tích phân và tự tăng.
- Hiểu thời gian chết và hằng số thời gian.
- Biết làm thử nghiệm vòng hở để nhận biết quá trình.

## Lý thuyết

### Ba loại quá trình
Kuphaldt phân loại quá trình theo đáp ứng khi **đổi đầu ra một bậc** (ví dụ mở van thêm 10 %) ở chế độ tay:

| Loại | Đáp ứng | Ví dụ |
|---|---|---|
| **Tự cân bằng** | PV tự ổn định ở giá trị mới; mỗi giá trị đầu ra ứng với một giá trị PV | Lưu lượng chất lỏng qua van |
| **Tích phân** | PV tăng (hoặc giảm) theo đường dốc, không tự dừng | Mức chất lỏng trong bể khi một dòng cố định, dòng kia thay đổi |
| **Tự tăng** (runaway) | PV rời xa trạng thái cân bằng ngày càng nhanh | Con lắc ngược (xe tự cân bằng hai bánh) |

Kuphaldt nhấn mạnh: thông số PID hợp với quá trình tự cân bằng **sẽ không** hợp với quá trình tích phân hay tự tăng, dù các đặc tính khác giống nhau.

![Đáp ứng bậc của quá trình tự cân bằng, tích phân và tự tăng](../images/t6-qua-trinh.svg)

### Thời gian chết và quán tính
Trong quy trình chỉnh PID, Kuphaldt yêu cầu trước hết làm **thử nghiệm vòng hở** (chế độ tay) để biết đặc tính tự nhiên của quá trình:
- tự cân bằng, tích phân hay tự tăng;
- **hệ số khuếch đại tĩnh** (PV đổi bao nhiêu khi đầu ra đổi 1 %);
- **thời gian chết:** khoảng từ lúc đổi đầu ra tới lúc PV bắt đầu thay đổi;
- **hằng số thời gian:** PV thay đổi nhanh hay chậm sau đó;
- tín hiệu có **nhiễu** nhiều hay ít.

Thời gian chết lớn làm vòng khó điều khiển: bộ điều khiển sửa mà mãi sau mới thấy kết quả. Wikipedia cũng ghi PID không bảo đảm điều khiển tốt khi có trễ đo hoặc trễ tác động lớn.

## Ví dụ trên máy thực tế
**Thử nghiệm vòng hở bể gia nhiệt:**
1. Chuyển bộ điều khiển sang tay, giữ công suất 40 % tới khi nhiệt độ ổn định ở 52 °C.
2. Đổi lên 50 %, ghi xu hướng nhiệt độ.
3. Sau khoảng 20 s nhiệt độ mới bắt đầu tăng (thời gian chết), rồi tăng dần và ổn định ở 58 °C → quá trình tự cân bằng, hệ số khoảng 0,6 °C/%.

Các con số là minh họa; thử nghiệm thật phải trong giới hạn an toàn của quá trình.

## Lưu ý theo hãng
- Trên HMI hoặc phần mềm PLC nên có xu hướng (trend) PV, SP, đầu ra để làm thử nghiệm và chỉnh PID.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
