---
title: "PID trong PLC: dạng phương trình và tính năng thực tế"
sources: [kuphaldt-lia-pid, omron-w483-cp1e-instructions, inovance-h5u-app-guidance]
terms: [pid-control, autotuning, operating-mode, integral-windup, controller-output]
verified: false
---

## Mục tiêu bài học
- Biết có nhiều dạng phương trình PID và vì sao phải biết bộ điều khiển dùng dạng nào.
- Hiểu chế độ tay, tự động và chuyển chế độ không giật.
- Đọc được thông số lệnh PID của một PLC.

## Lý thuyết

### Ba dạng phương trình
Kuphaldt: bộ điều khiển hiện nay dùng ít nhất ba dạng: **song song**, **lý tưởng** và **nối tiếp**. Chúng kết hợp hệ số P, I, D khác nhau, nên **cùng bộ số Kp, τi, τd cho kết quả khác nhau** trên hai bộ điều khiển khác dạng. Khi chép thông số từ máy này sang máy khác, hoặc dùng công thức chỉnh, phải biết bộ điều khiển dùng dạng nào.

### Chế độ tay và tự động
- **Tự động:** bộ điều khiển liên tục tính đầu ra từ PV, SP.
- **Tay:** người vận hành đặt đầu ra trực tiếp. Dùng khi bảo trì cảm biến: tháo bộ truyền mà để tự động thì bộ điều khiển phản ứng với tín hiệu sai (Kuphaldt).
- Có thể thêm chế độ **cascade**: SP lấy từ thiết bị khác.

Chuyển từ tay sang tự động có thể làm đầu ra **nhảy** đột ngột. Kuphaldt coi **theo dõi đầu ra** (output tracking) là tính năng thiết yếu của bộ điều khiển có chế độ tay: mỗi khi ở chế độ tay và người vận hành chỉnh đầu ra, bias tự dịch theo, nên chuyển về tự động không bị giật. Tính năng này cũng dùng để xử lý windup.

### Giới hạn và cảnh báo
Bộ điều khiển số thường có giới hạn đầu ra, cảnh báo PV, phân quyền truy cập (Kuphaldt).

### Ví dụ: lệnh PIDAT của Omron CP1E
Lệnh **PIDAT(191)** chạy PID theo bộ tham số và **tự chỉnh định** được hằng số PID. Một số tham số (W483):

| Tham số | Ý nghĩa |
|---|---|
| SV | Giá trị đặt |
| P | Dải tỉ lệ |
| Tik | Hằng số tích phân |
| Tdk | Hằng số vi phân |
| τ | Chu kỳ lấy mẫu |
| Chọn thuận/nghịch | Chiều tác động |
| Giới hạn dưới, trên của đầu ra | Kẹp giá trị MV |
| Trễ chu trình giới hạn | Dùng khi tự chỉnh định |

Tự chỉnh định của PIDAT dùng phương pháp **chu trình giới hạn** (limit cycle). Cờ lỗi (P_ER) bật khi tham số ngoài dải, hoặc khi chu kỳ lấy mẫu thực tế lớn hơn hai lần chu kỳ đặt.

![Khối PID trong PLC: PV, SP, chế độ, giới hạn đầu ra](../images/t6-pid-plc.svg)

## Ví dụ trên máy thực tế
**Bể gia nhiệt trên CP1E:**
- PV: kênh analog nhiệt độ (đã đổi thang đo, khóa T1). SP từ HMI.
- PIDAT tác động nghịch, giới hạn đầu ra 0–100 %, chu kỳ lấy mẫu phù hợp tốc độ quá trình (nhiệt độ chậm).
- Nút tay/tự động trên HMI; khi tay, người vận hành đặt % van.
- Chạy tự chỉnh định một lần khi vận hành thử, rồi tinh chỉnh (chương 4).

## Lưu ý theo hãng
- Tên lệnh, dạng phương trình, đơn vị thông số khác nhau theo hãng và đời PLC; luôn tra manual lệnh PID trước khi nhập số.
- **Inovance H5U:** lệnh **PID** dạng FB, vào giá trị đặt và giá trị phản hồi, ra giá trị điều khiển; một vùng thông số bắt đầu từ địa chỉ S4. Chọn chế độ: 0 = PID gia số (incremental), 1 = PID vị trí, 2 = PID chuyên dụng, 3 = PID nhiệt độ, 4 = MPC (máy nén khí), 5 = nhiệt độ quán tính lớn. Thông số mỗi chế độ khác nhau; H5U dùng FB còn H3U dùng lệnh ladder, ngoài ra cách cài gần như giống nhau (H5U Application Guidance).
- **H5U, chế độ 0:** thời gian lấy mẫu TS 1–32767 ms (phải lớn hơn chu kỳ quét); chiều tác động (thuận/nghịch) ở bit 0 của ACT; lọc đầu vào α 0–99 %; Kp 1–32767 %; thời gian tích phân TI tính theo 100 ms (0 = bỏ I); hệ số vi phân KD 0–100 %, thời gian vi phân tính theo 10 ms; giới hạn trên/dưới đầu ra bật bằng bit 5 của ACT. Phải xóa vùng nội bộ S4+7 … S4+19 trước lần chạy đầu.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
