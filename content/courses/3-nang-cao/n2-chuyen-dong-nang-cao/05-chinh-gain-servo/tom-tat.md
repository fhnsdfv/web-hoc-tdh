## Ý chính
- **Gain vòng vị trí (KPP):** lớn → sai lệch bám nhỏ, ổn định nhanh; quá lớn → rung, vọt lố.
- **Gain vòng tốc độ (KVP, KVI):** lớn → đáp ứng nhanh; quá lớn → cộng hưởng, rung. Vòng tốc độ nhanh hơn vòng vị trí 4–6 lần (SureServo2).
- **Tỉ số quán tính:** cao làm giảm đáp ứng; nên dưới 10 : 1 (AutomationDirect); trên 50 : 1 auto tuning dễ thất bại (SureServo2). Khai báo đúng thì công thức băng thông mới đúng.
- **Feed-forward:** cộng trước tốc độ, mô-men cần thiết từ lệnh; giảm sai lệch bám; quá cao → vọt lố.
- **Độ cứng cơ khí** giới hạn gain tối đa; xử lý cơ khí trước.
- **Chỉnh:** tự động trước (Easy/Auto Tuning) → mô phỏng hoặc một nấc độ cứng → notch filter, damping cho cộng hưởng → kiểm bằng data trace → lưu.

## Công thức cần nhớ
```
f_P (Hz) = KPP / 2π
f_V (Hz) = KVP / 2π     (khi khai báo đúng tỉ số quán tính)
f_V ≈ 4–6 × f_P ;  KVI ≤ 1,5 × f_V      (SureServo2)
```

## Tự kiểm tra
1. KPP = 60 rad/s. Vòng tốc độ nên có băng thông khoảng bao nhiêu?
2. Tăng gain thì trục kêu rít ở một tần số. Làm gì?
3. Tỉ số quán tính 80 : 1, auto tuning liên tục thất bại. Hướng xử lý?
4. Trục chạy đều mà sai lệch bám vẫn lớn dù gain đã cao nhất có thể. Dùng chức năng gì?

<details><summary>Đáp án</summary>
1. f_P = 60 / 2π ≈ 9,5 Hz → f_V khoảng 38–57 Hz.<br>2. Cộng hưởng: tìm tần số (FFT), đặt notch filter hoặc bật notch thích nghi; xem lại độ cứng cơ khí.<br>3. Giảm tỉ số quán tính bằng hộp giảm tốc hoặc chọn motor quán tính lớn hơn.<br>4. Feed-forward (vị trí hoặc tốc độ, mô-men).
</details>
