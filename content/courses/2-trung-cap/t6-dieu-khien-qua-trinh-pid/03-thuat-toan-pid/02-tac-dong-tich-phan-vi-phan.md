---
title: "Tác động tích phân (I) và vi phân (D)"
sources: [kuphaldt-lia-pid, wiki-pid-controller]
terms: [integral-action, derivative-action, integral-windup, offset-error, overshoot]
verified: false
---

## Mục tiêu bài học
- Hiểu tác dụng của I: khử sai lệch tĩnh.
- Hiểu tác dụng của D: "thận trọng" với thay đổi nhanh, và rủi ro với nhiễu.
- Đọc được đơn vị lặp lại mỗi phút, phút mỗi lần lặp, thời gian vi phân.

## Lý thuyết

### Tích phân (I, reset)
- Kuphaldt: tích phân **tích lũy sai lệch theo thời gian**, khử được cả sai lệch tĩnh nhỏ nhất.
- Hình ảnh: P là sai lệch bảo đầu ra **đi bao xa**; I là sai lệch bảo đầu ra **đi nhanh tới đâu**. Còn sai lệch thì đầu ra còn tăng (giảm) dần. I là sự "sốt ruột" của bộ điều khiển.
- Đơn vị:
  - **lặp lại mỗi phút** (repeats per minute): ví dụ 3 lặp/phút với sai lệch 5 % → đầu ra dốc 15 %/phút;
  - hoặc **phút mỗi lần lặp** (thời gian tích phân τi) = nghịch đảo: 3 lặp/phút ⇔ τi ≈ 0,333 phút.

### Bão hòa tích phân (windup)
Nếu PV không thể đạt SP dù đầu ra đã tới giới hạn (ví dụ van đã mở 100 % mà nhiệt độ vẫn thấp), tích phân **cứ tích lũy tiếp**. Khi điều kiện trở lại bình thường, bộ điều khiển phải "xả" phần tích lũy thừa này → PV vọt lố lớn. Kuphaldt gọi là **reset windup**; bộ điều khiển số có tính năng chống, ví dụ theo dõi đầu ra.

### Vi phân (D, rate)
- D tác động **tỉ lệ với tốc độ thay đổi**: PV đang lao nhanh về SP thì D giảm bớt đầu ra, làm chậm lại, giảm vọt lố. D là sự "thận trọng".
- Đơn vị thời gian vi phân τd: ví dụ τd = 4 phút, PV dốc 5 %/phút → đầu ra lệch ngay 20 % (Kuphaldt).
- **Cẩn thận với nhiễu:** tín hiệu nhiễu có tốc độ thay đổi rất lớn → D phản ứng dữ dội. Dùng D thận trọng hoặc không dùng với quá trình nhiễu (ví dụ lưu lượng).
- Nhiều bộ điều khiển cho tính D **theo PV** thay vì theo sai lệch, để tránh đầu ra giật mạnh khi người vận hành đổi SP đột ngột.

![Đóng góp của P, I, D khi PV đi về SP](../images/t6-pid.svg)

### Ghép lại: PID
Dạng song song (Kuphaldt):
```
m = Kp·e + (1/τi)·∫e dt + τd·(de/dt) + b
```
Không phải lúc nào cũng cần đủ ba: Wikipedia ghi nhiều ứng dụng chỉ cần một hoặc hai thành phần (P, PI, PD, I). Kuphaldt ghi không hiếm thấy điều khiển lưu lượng (quá trình tự cân bằng nhanh) chỉ dùng I.

## Ví dụ trên máy thực tế
**Bể gia nhiệt dùng PI:**
- Thêm I khử sai lệch tĩnh 3 °C của bài trước: nhiệt độ về đúng 60 °C.
- Lần khởi động sáng, nước nguội, van mở 100 % suốt 20 phút: nếu không chống windup, I tích lũy lớn → nhiệt độ vọt lên quá 60 °C nhiều trước khi ổn định.

## Lưu ý theo hãng
- Omron PIDAT nhập hằng số tích phân Tik, hằng số vi phân Tdk (W483); đơn vị và cách tính theo manual lệnh.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
