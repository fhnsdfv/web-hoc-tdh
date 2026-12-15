## Ý chính
- **Điều khiển bền vững:** ổn định khi tải đổi, nhanh khi đổi SP, ít dao động, ít sai lệch; các mục tiêu mâu thuẫn, phải cân bằng.
- **Dạng đáp ứng:** chậm, vọt lố, dao động tắt dần, dao động duy trì, sai lệch tĩnh. Không được "lắc lư" khi đổi SP hay tải.
- **Thử:** đổi SP bậc nhỏ, gây nhiễu tải (nếu an toàn); ghi PV, SP, MV.
- **Ziegler–Nichols vòng kín:** tăng Kp tới dao động duy trì → Ku, Pu. P: 0,5Ku; PI: 0,45Ku, Pu/1,2; PID: 0,6Ku, Pu/2, Pu/8. Kuphaldt: chủ yếu giá trị lịch sử, nguy cơ chỉnh mà không hiểu quá trình.
- **Quy trình kinh nghiệm:** thử vòng hở → tác động có hại → tác động chủ đạo → bắt đầu tối thiểu → tăng dần tới vọt lố → bổ sung tác động khác → lặp.
- **Tự chỉnh định** là điểm khởi đầu; vẫn phải kiểm và tinh chỉnh. Chỉnh một vòng phải nghĩ tới các vòng phía sau.

## Công thức cần nhớ
```
Z–N vòng kín:  P: Kp = 0,5·Ku
               PI: Kp = 0,45·Ku, τi = Pu/1,2
               PID: Kp = 0,6·Ku, τi = Pu/2, τd = Pu/8
```

## Tự kiểm tra
1. Ku = 4, Pu = 2 phút. Tính bộ số PI theo Ziegler–Nichols.
2. Đáp ứng vọt lố lớn và dao động lâu. Thử giảm gì?
3. Vì sao khi thử Ziegler–Nichols đỉnh dao động không được chạm giới hạn van?

<details><summary>Đáp án</summary>
1. Kp = 1,8; τi = 2/1,2 ≈ 1,67 phút.<br>2. Giảm Kp hoặc giảm tác động tích phân (tăng τi), từng bước một.<br>3. Chạm giới hạn thì dao động bị cắt, Ku và Pu đo được không phản ánh đúng quá trình.
</details>
