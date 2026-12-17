## Ý chính
- **Cam điện tử:** quan hệ vị trí tùy ý trục chủ → trục tớ, lưu trong **bảng cam** (pha, dịch chuyển). Pha tăng dần; giữa hai điểm nội suy tuyến tính, nhiều điểm thì mượt hơn.
- **MC_CamIn / MC_CamOut:** bắt đầu, kết thúc cam; tuần hoàn hoặc một lần; đổi bảng khi chạy được (Omron: Blending; CODESYS: đổi CamTableID).
- **Vào đồng bộ:** tức thời (có thể nhảy) hoặc đuổi (ramp-in), hoặc đuổi để khớp đúng vị trí trục chủ định trước.
- **Thiết kế biên dạng:** đi lên, đứng yên, đi về; mỗi đoạn một **quy luật chuyển động** (VDI 2143). Đoạn nối hai lần đứng yên dùng hàm RR (tốc độ, gia tốc = 0 ở hai đầu), không dùng đường thẳng.
- **Kiểm tra:** tốc độ, gia tốc đỉnh tính với trục chủ chạy đều; gia tốc tăng theo bình phương tốc độ máy.
- **MC_MoveLink:** định vị hình thang đồng bộ, không cần bảng cam. **MC_CombineAxes:** tớ = chủ ± phụ.
- **MC_Phasing:** dời pha trục chủ nhìn từ trục tớ. **MC_OffsetPosition, MC_SyncOffsetPosition:** bù vị trí trục tớ.

## Công thức cần nhớ
```
Đa thức bậc 5 (RR): s = h(10x³ − 15x⁴ + 6x⁵),  x = 0 → 1
Tốc độ đỉnh = 1,875 h / T ;  Gia tốc đỉnh ≈ 5,77 h / T²
Tốc độ máy × k  →  gia tốc đỉnh × k²
```

## Tự kiểm tra
1. Bảng cam có pha 0, 60, 50, 120. Chuyện gì xảy ra khi chạy MC_CamIn?
2. Vì sao không nối đoạn đứng yên với đoạn đi lên bằng một đường thẳng?
3. Đoạn đi lên 40 mm trong 0,2 s, đa thức bậc 5. Tính tốc độ đỉnh.
4. Dao cắt luôn cắt sớm 2 mm so với vạch in. Dùng dời pha hay bù vị trí?

<details><summary>Đáp án</summary>
1. Pha không tăng dần → bảng không hợp lệ, lệnh cam báo lỗi.<br>2. Tốc độ nhảy bậc ở điểm nối → gia tốc rất lớn, gây sốc, rung.<br>3. 1,875 × 40 / 0,2 = 375 mm/s.<br>4. Dời pha (MC_Phasing): lệch về thời điểm so với trục chủ.
</details>
