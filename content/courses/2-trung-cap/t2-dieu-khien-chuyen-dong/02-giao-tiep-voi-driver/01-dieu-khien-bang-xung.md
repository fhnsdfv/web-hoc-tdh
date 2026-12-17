---
title: "Điều khiển bằng chuỗi xung"
sources: [ad-motion-handbook, abb-e530-pti-guide, inovance-h5u-guide, inovance-h5u-app-guidance]
terms: [pulse-train, pulse-direction, servo-drive, stepper-motor, servo-on]
verified: false
---

## Mục tiêu bài học
- Hiểu các kiểu tín hiệu xung: xung + hướng, CW/CCW, A/B.
- Tính được tốc độ động cơ từ tần số xung, và tần số xung cần cho tốc độ mong muốn.
- Biết giới hạn của điều khiển bằng xung.

## Lý thuyết

### Nguyên lý
PLC dùng đầu ra tốc độ cao phát **chuỗi xung** (PTO) tới driver:
- **Số xung** quyết định **quãng đường**.
- **Tần số xung** quyết định **tốc độ**.

Ba kiểu tín hiệu (Motion Handbook):
- **Xung + hướng** (phổ biến nhất): một đầu ra phát xung, một đầu ra chọn chiều.
- **CW/CCW:** một đầu ra phát xung cho chiều thuận, một đầu ra cho chiều nghịch.
- **A/B lệch pha:** giống tín hiệu encoder, hay dùng khi cho driver bám theo encoder.

![Hai kiểu tín hiệu xung thường gặp: xung + hướng và CW/CCW](../images/t2-kieu-xung.svg)

Kiểu tín hiệu chọn ở **cả hai phía**: PLC phát kiểu nào thì driver phải cài nhận đúng kiểu đó. Ví dụ driver ABB e530: tham số P04.01 = 0 chọn kiểu "xung + dấu" (Pulse + Sign).

### Tần số và tốc độ
App note ABB e530 cho công thức:

```
Tốc độ động cơ (v/ph) = 60 × Tần số xung (xung/s) / Số xung mỗi vòng
```

Số xung mỗi vòng là thông số đặt trên driver (e530: P04.14). Ví dụ trong app note: 2000 xung/vòng, PLC phát 40 000 xung/s → 60 × 40 000 / 2000 = **1200 v/ph**.

### Giới hạn tần số
Cả PLC lẫn driver đều có tần số xung tối đa:
- **Inovance H5U:** 4 trục đầu ra tốc độ cao, **200 kHz**.
- **ABB e530:** cổng vào xung tốc độ thấp tối đa 200 kHz.

Từ đó tính tốc độ tối đa: với 200 kHz,
- 2000 xung/vòng → 60 × 200 000 / 2000 = 6000 v/ph;
- 10 000 xung/vòng → 1200 v/ph.

Số xung mỗi vòng càng lớn thì mỗi xung càng nhỏ (mịn hơn) nhưng tốc độ tối đa càng thấp. Đây là lý do driver servo có **tỉ số bánh răng điện tử** (chương 3): encoder có hàng triệu đơn vị mỗi vòng, nhưng PLC chỉ cần phát vài nghìn xung mỗi vòng.

### Giới hạn của điều khiển bằng xung
Motion Handbook nêu:
- Đi dây phức tạp dần khi số trục tăng.
- Driver servo tự đóng vòng kín bên trong, nhưng **PLC không nhận lại vị trí thực** qua đường xung; muốn biết phải đi thêm dây encoder hoặc tín hiệu.
- Phối hợp nhiều trục chỉ khả thi với số trục ít (khoảng 2 đến 4 trục).

Ngoài đường xung, driver còn cần các tín hiệu I/O: **bật servo** (servo ON), báo lỗi, reset lỗi, đã tới vị trí. Ví dụ e530: đầu vào DI1 cài chức năng SON (servo ON).

## Ví dụ trên máy thực tế
**Trục vít me bước 10 mm, servo xung, PLC 200 kHz, cần chạy 500 mm/s:**
- Tốc độ động cơ: 500 / 10 = 50 v/s = 3000 v/ph.
- Nếu đặt 10 000 xung/vòng: cần 50 × 10 000 = 500 000 xung/s = 500 kHz → **vượt 200 kHz**.
- Đặt 2000 xung/vòng: cần 100 kHz → đạt. Mỗi xung ứng với 10 / 2000 = 0,005 mm, đủ mịn cho phần lớn ứng dụng gắp đặt.

## Lưu ý theo hãng
- **Inovance H5U:** 4 trục xung 200 kHz (H5U user guide). Trục xung nội cài trong AutoShop và điều khiển bằng **cùng bộ FB MC_** như trục EtherCAT (MC_Power, MC_Home, MC_MoveAbsolute…); dạng xung ra là một thông số cấu hình trục, đổi được bằng MC_SetAxisConfigPara (H5U Application Guidance).
- Kiểu đầu ra (NPN, PNP, vi sai) của PLC phải khớp đầu vào xung của driver; tra sơ đồ đấu dây của cả hai.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
