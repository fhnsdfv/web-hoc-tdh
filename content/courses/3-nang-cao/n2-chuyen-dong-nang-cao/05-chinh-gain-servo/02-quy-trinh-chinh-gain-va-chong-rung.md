---
title: "Quy trình chỉnh gain và chống rung cộng hưởng"
sources: [omron-i586-1s-servo, ad-sureservo2-tuning, ad-motion-handbook, inovance-sv660n-flyer]
terms: [autotuning, inertia-ratio, resonance, notch-filter, stiffness]
verified: false
---

## Mục tiêu bài học
- Biết các cách chỉnh gain: tự động, bán tự động, thủ công.
- Nhận biết cộng hưởng và dùng notch filter, lọc chống rung.
- Làm theo một quy trình chỉnh gain có kiểm tra.

## Lý thuyết

### Độ cứng cơ khí quyết định gain tối đa
Omron 1S (I586): **dao động riêng (cộng hưởng)** của cơ khí ảnh hưởng lớn tới việc chỉnh gain; máy có tần số cộng hưởng thấp (cứng vững kém) thì **không thể** đặt đáp ứng servo cao. Muốn tăng độ cứng:
- Đặt máy trên đế chắc, không có độ rơ.
- Dùng khớp nối cứng, loại dành cho servo.
- Dây đai răng: chọn bản rộng, căng trong giới hạn tải trục cho phép.
- Bánh răng: chọn loại khe hở (backlash) nhỏ.

Chỉnh gain không bù được cơ khí yếu: cơ khí là việc phải xử lý **trước**.

### Các cách chỉnh
Omron 1S có ba chức năng chỉnh qua Sysmac Studio:

| Chức năng | Cách làm |
|---|---|
| **Easy Tuning** | Motor chạy lặp lại, driver tự chỉnh gain; có thể chỉnh nhiều driver đồng bộ cùng lúc |
| **Advanced Tuning** | Dùng **mô phỏng**, motor chạy ít nhất; chỉnh chi tiết từng gain, bộ lọc |
| **Manual Tuning** | Đặt **một** giá trị độ cứng máy; driver đổi nhiều gain cùng lúc theo giá trị đó |

Driver còn tự động: **ước lượng đặc tính tải** (tỉ số quán tính, bù ma sát) theo thời gian thực, và **notch filter thích nghi**.

SureServo2 có **Auto Tuning** (ước lượng quán tính thời gian thực rồi nạp gain) và chỉnh theo **mức băng thông**: với tỉ số quán tính cố định, tăng mức băng thông thì băng thông servo tăng; gặp cộng hưởng thì hạ một, hai mức. AutomationDirect lưu ý:
- Auto Tuning chạy tốt khi tốc độ thử **≥ 200 vòng/phút** (tốt hơn 500).
- Tỉ số quán tính **trên 50 : 1** dễ làm auto tuning thất bại; nên thêm hộp giảm tốc giữa motor và tải.

### Cộng hưởng và cách chống
- Cộng hưởng: cơ khí kém cứng (trục xoắn, đai dài…) dao động ở một tần số, gây **rung và tiếng kêu**, không tăng gain được (I586).
- **Notch filter:** giảm một dải tần hẹp quanh tần số cộng hưởng, nhờ đó đặt được gain cao hơn. Omron 1S có **4** notch filter, chỉnh được tần số, độ rộng, độ sâu. SureServo2 có **5** bộ notch.
- **Notch filter thích nghi** (Omron): ước lượng tần số cộng hưởng từ thành phần dao động trong tốc độ motor khi chạy thật, rồi tự đặt tần số notch.
- **Damping control** (Omron): giảm rung ở **đầu cơ cấu** của máy kém cứng, dải 0,5–300 Hz; Sysmac Studio tự dò tần số rung.
- Tìm tần số cộng hưởng: **FFT** đo đặc tính tần số vòng tốc độ (Omron), hoặc công cụ phân tích hệ của SureServo2 Pro.

![Đáp ứng tần số có đỉnh cộng hưởng và notch filter đặt tại đỉnh](../images/n2-notch.svg)

### Quy trình chỉnh
Theo lưu đồ của I586, gộp với khuyến nghị SureServo2:
1. **An toàn:** chỉnh gain phải cho motor chạy; có rung, tiếng lạ bất thường thì tắt servo hoặc nguồn ngay.
2. Kiểm cơ khí: độ cứng, độ rơ, tỉ số quán tính.
3. **Tự động trước** (Easy Tuning, Auto Tuning). Đạt thì xong.
4. Chưa đạt → Advanced Tuning (mô phỏng) hoặc Manual Tuning (một nấc độ cứng).
5. Còn rung → tìm tần số cộng hưởng, đặt notch filter, damping.
6. Còn sai lệch bám → feed-forward (bài trước).
7. Kiểm bằng **data trace**: lệnh, tốc độ, mô-men, sai lệch bám; Omron 1S trace đồng bộ được tới 4 driver.
8. **Ghi vào bộ nhớ không mất**; không đạt thì liên hệ hãng.

SureServo2: khi chưa biết tần số cộng hưởng, có thể tăng dần gain cho tới khi nghe tiếng cộng hưởng rồi hạ xuống.

## Ví dụ trên máy thực tế
**Trục X kéo đai dài 2 m, kêu rít khi tăng độ cứng lên cao:**
- Easy Tuning cho kết quả ổn nhưng thời gian ổn định 120 ms, chưa đạt nhịp máy.
- Tăng độ cứng (Manual Tuning) thì trục kêu: cộng hưởng. Chạy FFT thấy đỉnh quanh vài trăm Hz.
- Đặt notch filter tại đỉnh đó (hoặc bật notch thích nghi), tăng độ cứng thêm hai nấc: hết kêu, thời gian ổn định giảm.
- Đầu trục còn lắc sau khi dừng (tần số thấp) → dùng damping control.
- Dùng data trace so sánh trước và sau, rồi ghi thông số vào bộ nhớ không mất.

## Lưu ý theo hãng
- Tên chức năng (Easy, Advanced, Manual Tuning, Damping Control), số notch filter, dải damping là của Omron 1S (I586); thao tác chi tiết theo I589.
- Mức băng thông, ngưỡng 200 vòng/phút, 50 : 1 là khuyến nghị SureServo2; hãng khác có ngưỡng riêng.
- **Inovance SV660N** (brochure SV660N): chỉnh tinh bằng **STune** (tính gain theo mức độ cứng đặt) và **ETune** (tự động chỉnh gain). Thông số chi tiết em chưa có manual để đối chiếu; tra Advanced User Guide SV660N trên trang Inovance.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
