## Ý chính
- **Hệ tọa độ:** mỗi vật trong cell được gắn một hệ tọa độ: đế robot, mặt bích, dụng cụ (TCP), phôi. **Tư thế** của một vật gồm vị trí và hướng của hệ tọa độ gắn với nó, so với một hệ tọa độ khác.
- **Cách ghi hướng:** có nhiều cách, mỗi cách có ưu và nhược riêng.
  - **Ma trận quay:** 9 số, không bao giờ suy biến.
  - **Góc Euler, roll–pitch–yaw:** 3 số, dễ đọc, nhưng gặp gimbal lock khi góc giữa bằng ±90°.
  - **Trục–góc (vector quay):** dùng ở robot UR.
  - **Quaternion đơn vị:** dùng ở ABB. Hai quaternion q và −q biểu diễn cùng một hướng.
- **Ma trận biến đổi thuần nhất 4×4:** gộp hướng và vị trí vào một ma trận. Muốn ghép chuỗi hệ tọa độ thì nhân các ma trận; muốn đổi chiều thì dùng công thức nghịch đảo riêng, không phải nghịch đảo ma trận tổng quát.

## Công thức cần nhớ
```
T = ⎡ R  p ⎤        T⁻¹ = ⎡ Rᵀ  −Rᵀ·p ⎤
    ⎣ 0  1 ⎦              ⎣ 0     1   ⎦

T_BF = T_BW · T_WP · (T_FT)⁻¹
```

## Tự kiểm tra
1. Cùng hướng "dụng cụ chĩa thẳng xuống", vì sao ABB ghi `[0, 0, 1, 0]` còn UR ghi `(0, π, 0)`?
2. Góc Euler gặp vấn đề gì khi góc giữa bằng ±90°?
3. Một điểm được cho theo hệ phôi. Muốn biết nó nằm ở đâu theo hệ đế thì nhân với ma trận nào?

<details><summary>Đáp án</summary>
1. ABB dùng quaternion, UR dùng vector quay; cả hai cùng mô tả phép quay 180° quanh trục y.<br>2. Gimbal lock: hai trục quay trùng nhau, mất một bậc tự do, và có vô số bộ góc cho cùng một hướng.<br>3. Nhân với T_BW, tức tư thế của hệ phôi so với hệ đế.
</details>
