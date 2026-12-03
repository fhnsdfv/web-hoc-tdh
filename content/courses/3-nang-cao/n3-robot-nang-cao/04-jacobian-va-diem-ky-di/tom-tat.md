## Ý chính
- **Jacobian J(θ):** cho biết vận tốc khớp sinh ra vận tốc dụng cụ như thế nào. Chuyển vị của nó, Jᵀ, cho biết lực ở dụng cụ đòi hỏi mô-men khớp bao nhiêu.
- **Elip độ linh hoạt:** cho thấy robot dễ di chuyển theo hướng nào. Elip càng dẹt thì robot càng gần điểm kỳ dị.
- **Điểm kỳ dị:** là tư thế mà J mất hạng. Tại đó dụng cụ không di chuyển được theo một số hướng, và muốn đi thẳng qua thì vận tốc khớp phải tăng vọt.
- **Ba loại điểm kỳ dị của robot 6 trục:**
  - cổ tay: góc trục 5 bằng 0, trục 4 và trục 6 thẳng hàng;
  - khuỷu: tay duỗi thẳng hoặc gập hẳn;
  - vai: tâm cổ tay nằm trên trục 1.
- **Đi khớp và đi thẳng:** đi khớp nội suy thẳng góc khớp nên không bị ảnh hưởng. Đi thẳng phải giải động học nghịch dọc đường đi nên bị ảnh hưởng.
- **Cách xử lý:** bố trí cell hợp lý, dùng dụng cụ gá nghiêng, chọn đi khớp, theo dõi khoảng cách tới điểm kỳ dị, và dùng chức năng của bộ điều khiển (ví dụ `SingArea \Wrist` của ABB).

## Công thức cần nhớ
```
V = J(θ) · θ̇          vận tốc
τ = Jᵀ(θ) · f          lực tĩnh
Tay máy 2 khâu: det J = L1 · L2 · sin θ2   → kỳ dị khi θ2 = 0° hoặc 180°
```

## Tự kiểm tra
1. Cho J = [[−500, −300], [346,4, 0]] (mm/rad). Muốn đầu tay đẩy lên một lực f = (0; 50) N thì mô-men các khớp là bao nhiêu?
2. Robot 6 trục có góc trục 5 bằng 0 là đang ở loại điểm kỳ dị nào?
3. Vì sao đi khớp qua vùng kỳ dị không sao, còn đi thẳng thì bị?

<details><summary>Đáp án</summary>
1. τ = Jᵀ·f = (17 320; 0) N·mm, tức khoảng 17,3 N·m ở khớp 1 và 0 ở khớp<br>2. 2. Kỳ dị cổ tay.<br>3. Đi khớp chỉ nội suy góc khớp, không cần nghịch đảo J. Đi thẳng phải tính góc khớp cho từng điểm trên đường thẳng, nên khi J gần suy biến thì vận tốc khớp tăng vọt.
</details>
