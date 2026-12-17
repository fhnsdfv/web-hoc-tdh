## Ý chính
- **P:** m = Kp·e + bias. PB (%) = 100/Kp. P thuần để lại **sai lệch tĩnh** khi có nhiễu tải; Kp lớn thì offset nhỏ nhưng dễ vọt lố, dao động.
- **Chiều tác động** (thuận/nghịch) phải đúng, nếu sai vòng tự đẩy PV ra xa SP.
- **I:** tích lũy sai lệch, khử sai lệch tĩnh; đơn vị lặp/phút hoặc phút/lần lặp (τi). **Windup:** đầu ra chạm giới hạn mà I vẫn tích lũy → vọt lố lớn.
- **D:** theo tốc độ thay đổi, giảm vọt lố; rất nhạy nhiễu; nhiều bộ tính D theo PV để tránh giật khi đổi SP.
- **Dạng phương trình:** song song, lý tưởng, nối tiếp; cùng bộ số cho kết quả khác nhau.
- **Tay/tự động;** theo dõi đầu ra để chuyển chế độ không giật, xử lý windup.
- **Omron PIDAT:** SV, dải tỉ lệ P, Tik, Tdk, chu kỳ mẫu, thuận/nghịch, giới hạn đầu ra, tự chỉnh định (chu trình giới hạn).

## Công thức cần nhớ
```
m = Kp·e + (1/τi)∫e dt + τd·de/dt + b      (dạng song song)
PB = 100 / Kp        lặp/phút = 1 / τi
```

## Tự kiểm tra
1. Kp = 4 tương ứng PB bao nhiêu?
2. Bộ điều khiển P giữ nhiệt độ lệch SP 3 °C khi tải tăng. Thêm gì để hết lệch?
3. Vì sao không dùng D cho vòng lưu lượng nhiễu nhiều?
4. Chép bộ số PID từ máy A sang máy B khác hãng, đáp ứng khác hẳn. Nguyên nhân có thể?

<details><summary>Đáp án</summary>
1. 25 %.<br>2. Tác động tích phân (I).<br>3. D phản ứng với tốc độ thay đổi; nhiễu có tốc độ thay đổi rất lớn làm đầu ra giật mạnh.<br>4. Hai bộ điều khiển dùng dạng phương trình hoặc đơn vị khác nhau (Kp hay PB, lặp/phút hay phút/lặp).
</details>
