## Ý chính
- **Đường đi và quỹ đạo:** đường đi chỉ là hình học. Quỹ đạo là đường đi cộng với quy luật thời gian.
- **Hai không gian quy hoạch:**
  - **Không gian khớp (MoveJ):** nhanh, không bị điểm kỳ dị, nhưng đường đi của dụng cụ không thẳng.
  - **Không gian Descartes (MoveL, MoveC):** đường đi đúng hình học, nhưng có thể vướng điểm kỳ dị và giới hạn khớp.
- **Quy luật thời gian:**
  - **Đa thức bậc 3:** vận tốc ở hai đầu bằng 0, nhưng gia tốc bị nhảy.
  - **Đa thức bậc 5:** gia tốc ở hai đầu cũng bằng 0.
  - **Hình thang:** giới hạn vận tốc và gia tốc.
  - **Chữ S:** giới hạn thêm độ giật (jerk), gồm 7 đoạn.
- **Nội suy cung tròn:** cần 3 điểm. Một lệnh đi cung tròn không đi được cả vòng tròn.
- **Vùng bo:** robot không dừng ở điểm trung gian nên tiết kiệm thời gian, đổi lại không đi qua đúng điểm đó. Chỗ cần đúng vị trí (gắp, đặt) thì dùng điểm dừng chính xác.

## Công thức cần nhớ
```
Bậc 3:     s(t) = 3·(t/T)² − 2·(t/T)³
           θ̇max = 1,5·Δθ / T        θ̈max = 6·Δθ / T²
Hình thang: ta = v / a              T = D / v + v / a   (khi D ≥ v²/a)
```

## Tự kiểm tra
1. Một khớp quay 90° trong 2 s theo đa thức bậc 3. Vận tốc lớn nhất và gia tốc lúc đầu bằng bao nhiêu?
2. Profile hình thang có D = 120°, v = 180°/s, a = 360°/s². Thời gian chuyển động là bao lâu?
3. Khi nào nên dùng điểm dừng chính xác thay cho vùng bo?

<details><summary>Đáp án</summary>
1. θ̇max = 1,5 × 90 / 2 = 67,5°/s; gia tốc lúc đầu = 6 × 90 / 4 = 135°/s².<br>2. v²/a = 90° ≤ 120°, nên T = 120/180 + 180/360 ≈ 1,17 s.<br>3. Tại điểm gắp, điểm đặt, và những chỗ cần đúng vị trí hoặc phải đồng bộ với tín hiệu I/O.
</details>
