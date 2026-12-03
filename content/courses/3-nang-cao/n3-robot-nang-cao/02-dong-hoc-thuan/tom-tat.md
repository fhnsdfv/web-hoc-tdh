## Ý chính
- **Cấu tạo:** robot là chuỗi khâu nối với nhau bằng khớp quay hoặc khớp tịnh tiến. Muốn đặt dụng cụ ở vị trí và hướng tùy ý thì cần 6 bậc tự do. Cơ cấu có vòng kín (như robot delta) phải tính bậc tự do bằng công thức Grübler.
- **Quy ước DH:** mô tả mỗi khâu bằng 4 tham số θ, d, a, α. DH có hai biến thể là DH chuẩn và DH cải tiến, nên khi đọc tài liệu phải biết tài liệu dùng loại nào.
- **Động học thuận:** nhân lần lượt các ma trận khâu từ đế ra đến mặt bích.
- **PoE:** mô tả mỗi khớp bằng một trục vít trong hệ tọa độ cố định, không cần gắn hệ tọa độ cho từng khâu. PoE ổn định hơn DH khi các trục khớp gần song song.

## Công thức cần nhớ
```
DH chuẩn:  A_i = Rot(z, θ_i) · Trans(z, d_i) · Trans(x, a_i) · Rot(x, α_i)
           T_0n = A_1 · A_2 · … · A_n
PoE:       T(θ) = e^[S1]θ1 · e^[S2]θ2 · … · e^[Sn]θn · M
2 khâu:    x = L1·cos θ1 + L2·cos(θ1 + θ2)
           y = L1·sin θ1 + L2·sin(θ1 + θ2)
```

## Tự kiểm tra
1. Với khớp quay, tham số DH nào là biến khớp?
2. Tay máy 2 khâu có L1 = 400 mm, L2 = 300 mm, θ = (30°, 60°). TCP ở đâu?
3. Vì sao DH khó dùng khi hai trục khớp liên tiếp song song?

<details><summary>Đáp án</summary>
1. θ.<br>2. (346,4; 500) mm.<br>3. Khi hai trục song song, đường vuông góc chung không xác định duy nhất. Vì vậy chỉ cần trục lệch đi một chút là tham số d có thể nhảy rất lớn.
</details>
