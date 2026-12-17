---
title: "Tác động tỉ lệ (P) và sai lệch tĩnh"
sources: [kuphaldt-lia-pid, wiki-pid-controller, inovance-h5u-app-guidance]
terms: [pid-control, proportional-gain, proportional-band, offset-error, process-load, setpoint]
verified: false
---

## Mục tiêu bài học
- Tính đầu ra bộ điều khiển P từ sai lệch, hệ số, bias.
- Đổi qua lại giữa hệ số tỉ lệ và dải tỉ lệ.
- Hiểu vì sao điều khiển P để lại sai lệch tĩnh khi có nhiễu tải.

## Lý thuyết

### Công thức
```
Sai lệch e = SP − PV   (hoặc PV − SP, tùy chiều tác động)
Đầu ra m = Kp × e + b
```
- **Kp:** hệ số tỉ lệ. Kuphaldt: Kp = 4 thì sai lệch đổi 10 % làm đầu ra đổi 40 %.
- **b (bias):** đầu ra khi sai lệch bằng 0. Không có bias thì cứ PV = SP là van về 0 %.

### Dải tỉ lệ
Một số bộ điều khiển dùng **dải tỉ lệ** (PB, %) thay cho hệ số:
```
PB (%) = 100 / Kp
```
Kuphaldt: Kp = 2,5 tương đương PB = 40 %: sai lệch phải đổi 40 % thì đầu ra mới đổi đủ 100 %. **Kp lớn = PB nhỏ** = điều khiển mạnh hơn. Lệnh PIDAT của Omron CP1E nhập theo **dải tỉ lệ (P)**.

### Sai lệch tĩnh
Kuphaldt: sai lệch tĩnh (offset) là chênh lệch giữa SP và giá trị PV ổn định cuối cùng, thường do **nhiễu tải**.

Lý do: khi tải đổi (ví dụ chất lỏng vào lạnh hơn), van phải mở nhiều hơn để giữ nhiệt độ. Bộ điều khiển P chỉ mở thêm van khi **còn sai lệch** (m = Kp·e + b). Vậy để có đầu ra mới, phải tồn tại một sai lệch giữ lại.
- Kp nhỏ: sai lệch tĩnh lớn.
- Kp lớn: sai lệch tĩnh nhỏ hơn, nhưng dễ **vọt lố, dao động**.

![Đáp ứng điều khiển P: PV ổn định lệch SP một khoảng sau khi tải thay đổi](../images/t6-p-offset.svg)

### Chiều tác động
Bộ điều khiển phải chọn đúng **chiều**: PV tăng thì đầu ra tăng (tác động thuận) hay giảm (tác động nghịch). Ví dụ van hơi làm nóng: nhiệt độ tăng thì phải **đóng bớt** van → tác động nghịch. Chọn sai chiều thì vòng tự đẩy PV ra xa SP. PIDAT của Omron có thông số chọn thuận/nghịch.

## Ví dụ trên máy thực tế
**Bể gia nhiệt, Kp = 5, bias 40 %:**
- SP 60 °C, PV 58 °C → e = 2 % thang đo (giả sử thang 0–100 °C) → đầu ra = 5 × 2 + 40 = 50 %.
- Bổ sung nước lạnh liên tục → cần đầu ra 55 % để giữ nhiệt. Với P thuần, đầu ra 55 % chỉ có khi 5 × e + 40 = 55, tức e = 3 % → PV ổn định ở khoảng 57 °C, **sai lệch tĩnh 3 °C**.
- Tăng Kp lên 10 thì e = (55 − 40) / 10 = 1,5 % → sai lệch còn 1,5 °C: Kp lớn giảm sai lệch tĩnh nhưng không khử hết, và dễ dao động hơn.

Số liệu minh họa; sai lệch thực phụ thuộc quá trình.

## Lưu ý theo hãng
- Có bộ điều khiển nhập Kp, có bộ nhập PB (%); đổi bằng PB = 100 / Kp. Xem manual lệnh PID của PLC đang dùng.
- **Inovance H5U:** chế độ 0 nhập Kp theo %; chế độ 3 (nhiệt độ) nhập **dải tỉ lệ**: dải càng nhỏ thì tác động tỉ lệ càng mạnh (H5U Application Guidance).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
