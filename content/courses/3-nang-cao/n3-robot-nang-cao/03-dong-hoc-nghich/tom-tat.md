## Ý chính
- **Bài toán:** động học nghịch là cho tư thế dụng cụ, tìm góc các khớp. Bài toán có thể vô nghiệm, có một nghiệm hoặc nhiều nghiệm:
  - tay máy 2 khâu: 0, 1 hoặc 2 nghiệm;
  - robot 6 trục có cổ tay cầu kiểu PUMA: 4 nghiệm vị trí × 2 nghiệm cổ tay = 8 nghiệm;
  - robot 6 khớp quay tổng quát: tối đa 16 nghiệm.
- **Cấu hình robot:** vai trái hay phải, khuỷu trên hay dưới, cổ tay lật hay không lật. Đây là thứ phân biệt các nghiệm với nhau. Bộ điều khiển cần thông tin cấu hình để chọn nghiệm, ví dụ `confdata` của ABB.
- **Cổ tay cầu:** cho phép tách bài toán làm hai. Tâm cổ tay quyết định θ1–θ3, sau đó hướng dụng cụ quyết định θ4–θ6.
- **Phương pháp số Newton–Raphson:** dùng khi không có nghiệm dạng đóng.
  - Hội tụ nhanh nếu điểm đoán đầu gần nghiệm.
  - Mỗi lần chỉ cho một nghiệm, là nghiệm gần điểm đoán đầu, và có thể không hội tụ.

## Công thức cần nhớ
```
cos θ2 = (r² − L1² − L2²) / (2·L1·L2),   θ2 = ± arccos(...)
p_c = p − d · R · (0, 0, 1)          tâm cổ tay
R_36 = (R_03)ᵀ · R                    phần hướng cho θ4, θ5, θ6
θ_(i+1) = θ_i + J⁺(θ_i) · (x_d − f(θ_i))
```

## Tự kiểm tra
1. Tay máy 2 khâu có L1 = 400 mm, L2 = 300 mm. Điểm (346,4; 500) mm có mấy nghiệm, là những nghiệm nào?
2. Vì sao Newton–Raphson cần điểm đoán đầu tốt?
3. `confdata` trong điểm của ABB dùng để làm gì?

<details><summary>Đáp án</summary>
1. Hai nghiệm: (30°, 60°) và (80,57°, −60°).<br>2. Phương pháp hội tụ về nghiệm gần điểm đoán đầu; đoán xa có thể ra nghiệm khác (cấu hình khác) hoặc không hội tụ.<br>3. Để bộ điều khiển chọn đúng nghiệm động học nghịch, tức đúng cấu hình robot.
</details>
