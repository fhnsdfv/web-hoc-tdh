## Ý chính
- **Dòng điện qua người mới gây hại.** Điện trở cơ thể thay đổi rất nhiều (da khô hay ướt, cách tiếp xúc).
- **Ngưỡng tác hại (Kuphaldt, 60 Hz, nam giới):** khoảng 16 mA thì không buông tay ra được; khoảng 100 mA có thể rung tim. Điện xoay chiều tần số thấp nguy hiểm hơn điện một chiều.
- **Mốc 50 V:** dưới 50 V xoay chiều coi như chịu được lâu; ở 50 V chỉ chịu được 5 s. Điện áp tiếp xúc có thể vượt 50 V thì phải tự động cắt nguồn.
- **Sơ đồ nối đất (IEC 60364-3):**
  - TT: vỏ nối cọc đất riêng, dòng sự cố về nguồn qua đất;
  - TN: vỏ nối về điểm nối đất của nguồn qua dây PE (TN-S tách N/PE, TN-C gộp PEN);
  - IT: nguồn không nối đất trực tiếp.
- **RCD:**
  - so dòng đi và về, cắt khi chênh lệch vượt IΔn;
  - chỉ bảo vệ dòng rò xuống đất, phải đi kèm CB hoặc cầu chì;
  - ở hệ TT phải thỏa R_A · IΔn ≤ 50 V.
- **Ba loại dừng (IEC 60204-1):** loại 0 cắt ngay; loại 1 hãm rồi cắt; loại 2 hãm và vẫn giữ năng lượng. Chỉ loại 0 và 1 dùng được khi có nguy hiểm.
- **Nút dừng khẩn cấp:** đầu đỏ nền vàng, tự giữ ở vị trí dừng, nhả bằng tay, tiếp điểm thường đóng mở cưỡng bức. Nhả nút không làm máy chạy lại.
- **LOTO:** cắt nguồn → mỗi người một khóa và thẻ → khóa mọi nguồn năng lượng → đo kiểm không điện (thử đồng hồ trước và sau khi đo) → chỉ người gắn khóa được tháo khóa.

## Công thức cần nhớ
```
I_người = U_tiếp xúc / R_cơ thể
Hệ TT có RCD:  R_A · IΔn ≤ 50 V     ví dụ IΔn = 30 mA → R_A ≤ 1667 Ω
Loại dừng 0, 1: dùng được khi nguy hiểm;  loại 2: không
```

## Tự kiểm tra
1. Vì sao tay ướt nguy hiểm hơn tay khô khi chạm cùng một điện áp?
2. Hệ TN-S khác TT ở điểm nào về đường đi của dòng chạm vỏ?
3. RCD 30 mA có thay được CB bảo vệ quá tải cho động cơ không?
4. Nhấn Stop, động cơ qua biến tần hãm theo dốc rồi biến tần ngắt ra. Đây là loại dừng nào? Dùng làm dừng khẩn cấp được không?
5. Hai người cùng sửa một máy. Mỗi người khóa thế nào?

<details><summary>Đáp án</summary>
1. Điện trở cơ thể giảm mạnh, nên cùng điện áp thì dòng qua người lớn hơn.<br>2. TT: dòng về nguồn qua đất (qua R_A, R_B). TN-S: dòng về nguồn qua dây PE nối về điểm nối đất của nguồn.<br>3. Không: RCD thuần chỉ bảo vệ dòng rò xuống đất; vẫn cần CB hoặc rơ-le nhiệt bảo vệ quá dòng.<br>4. Loại 1. Được, loại 0 và loại 1 dùng được khi có nguy hiểm (cách thực hiện cụ thể theo đánh giá rủi ro).<br>5. Mỗi người gắn ổ khóa và thẻ riêng lên thiết bị cách ly; máy chỉ cấp điện lại khi cả hai đã tháo khóa của mình.
</details>
