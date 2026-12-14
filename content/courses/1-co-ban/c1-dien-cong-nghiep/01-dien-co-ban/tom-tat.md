## Ý chính
- **Điện áp** đo giữa hai điểm (V), **dòng điện** chạy qua dây (A), **điện trở** cản dòng (Ω). Đo áp thì mắc song song, đo dòng thì mắc nối tiếp hoặc dùng ampe kìm.
- **Nguồn** đưa năng lượng vào mạch, **tải** lấy năng lượng ra. Theo chiều dòng quy ước, dòng ra khỏi cực + của nguồn và đi vào cực + của tải.
- **Định luật Ohm và công suất** dùng để tính dòng cuộn dây, chọn bộ nguồn và kiểm tra sụt áp trên dây dài.
- **Mạch nối tiếp:** cùng dòng, áp chia nhau. **Mạch song song:** cùng áp, dòng chia nhau. Trong tủ điện, các tải mắc song song vào nguồn.
- **Kirchhoff:** dòng vào một nút bằng dòng ra (KCL); tổng điện áp quanh một vòng kín bằng 0 (KVL). Hai định luật này dùng để dò chỗ hở mạch.
- **Tiếp điểm nối tiếp là phép VÀ, song song là phép HOẶC.** Đây là nền của sơ đồ thang.
- **Điện xoay chiều:** giá trị hiệu dụng bằng giá trị đỉnh chia √2 (chỉ đúng với dạng sin). Lưới 50 Hz có chu kỳ 20 ms.
- **Ba pha:** đấu sao thì U_dây = √3·U_pha; đấu tam giác thì I_dây = √3·I_pha. Công suất P = √3·U·I·cos φ.
- **Nam châm điện** là nguyên lý của rơ-le và contactor. Cuộn dây chống lại thay đổi dòng, nên khi ngắt điện sinh quá áp. Dập quá áp bằng diode, varistor hoặc mạch RC mắc song song với cuộn dây.
- **Máy biến áp:** tỉ số điện áp bằng tỉ số vòng dây. Mạch điều khiển dùng điện áp thấp lấy từ biến áp điều khiển hoặc bộ nguồn 24 VDC.

## Công thức cần nhớ
```
U = I·R        P = U·I = I²·R = U²/R        R_dây = ρ·l/A   (đồng: ρ ≈ 0,0168 Ω·mm²/m)
Nối tiếp: R = R₁ + R₂ + …        Song song: 1/R = 1/R₁ + 1/R₂ + …
U_RMS = U_đỉnh / √2              Sao: U_dây = √3·U_pha        Tam giác: I_dây = √3·I_pha
S = √3·U·I      P = √3·U·I·cos φ      U₂/U₁ = N₂/N₁
```

## Tự kiểm tra
1. Rơ-le 24 VDC có cuộn dây 600 Ω. Dòng qua cuộn dây và công suất của nó là bao nhiêu?
2. Mạch Stop – Start – cuộn dây mắc nối tiếp, nhấn Start mà cuộn dây không hút. Đo thấy 24 V giữa hai đầu nút Stop. Kết luận gì?
3. Lưới có điện áp dây 400 V. Điện áp giữa một pha và trung tính khoảng bao nhiêu?
4. Vì sao dòng định mức của động cơ 7,5 kW ở 400 V (khoảng 15,5 A) lại lớn hơn 7 500 / (√3 × 400) ≈ 10,8 A?
5. Contactor cần nhả nhanh. Nên tránh loại bộ dập nào cho cuộn hút DC?

<details><summary>Đáp án</summary>
1. I = 24 / 600 = 0,04 A = 40 mA; P = 24 × 0,04 ≈ 0,96 W.<br>2. Nút Stop (thường đóng) đang hở: toàn bộ điện áp dồn lên chỗ hở. Kiểm tra nút Stop hoặc dây nối của nó.<br>3. 400 / √3 ≈ 230 V.<br>4. 7,5 kW là công suất cơ trên trục; còn phải tính hiệu suất và cos φ của động cơ (cả hai đều nhỏ hơn 1), nên dòng thật lớn hơn.<br>5. Diode bánh xe tự do: theo Siemens, nó làm contactor nhả chậm hơn rất nhiều (6 đến 9 lần).
</details>
