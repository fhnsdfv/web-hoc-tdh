---
title: "Xi lanh và lực đẩy"
sources: [nwtc-pneumatics, kuphaldt-lia]
terms: [single-acting-cylinder, double-acting-cylinder, pneumatic-cylinder, flow-control-valve, compressed-air]
verified: false
---

## Mục tiêu bài học
- Phân biệt xi lanh tác động đơn và tác động kép.
- Tính lực đẩy ra và kéo về của xi lanh.
- Hiểu cách điều chỉnh tốc độ xi lanh bằng van tiết lưu.

## Lý thuyết

### Xi lanh tác động đơn
Theo giáo trình NWTC:
- khí nén chỉ vào **một cửa**, đẩy piston theo một chiều (hành trình làm việc);
- chiều về nhờ **lò xo**, trọng lực hoặc lực bên ngoài;
- đơn giản, tiết kiệm khí, hợp với việc chỉ cần lực ở một chiều (ví dụ kẹp).

### Xi lanh tác động kép
- Có **hai cửa** khí, một ở mỗi đầu.
- Khí vào cửa này thì piston đi một chiều, khí ở buồng bên kia thoát ra qua cửa còn lại.
- Có lực ở **cả hai chiều**.

Kuphaldt lưu ý: xi lanh không có lò xo hồi thì van điều khiển nó phải có hai cửa ra (A và B) để cấp khí cho từng phía (bài 3).

![Xi lanh tác động kép: diện tích piston khi đẩy ra, diện tích vành khăn khi kéo về](../images/c2-xi-lanh.svg)

### Lực của xi lanh
Giáo trình NWTC: lực ra của xi lanh bằng **áp suất nhân diện tích** mà áp suất tác dụng lên:

```
F = p · A          A_piston = 0,7854 · D²   (0,7854 = π/4)
```

- **Đẩy ra:** khí tác dụng lên toàn bộ mặt piston, đường kính D.
- **Kéo về:** khí ở phía có cần piston, chỉ tác dụng lên phần **vành khăn** (diện tích piston trừ diện tích cần, đường kính d):

```
A_vành khăn = 0,7854 · (D² − d²)
```

Vì vậy, cùng áp suất, **lực kéo về luôn nhỏ hơn lực đẩy ra**.

Đây là lực **lý thuyết**. Lực thực tế nhỏ hơn vì ma sát của phớt; xi lanh tác động đơn còn mất thêm phần lực để nén lò xo. Khi chọn xi lanh, nên chọn dư so với lực cần.

### Điều chỉnh tốc độ
Tốc độ xi lanh phụ thuộc lưu lượng khí vào hoặc ra, chỉnh bằng **van tiết lưu**. Giáo trình NWTC phân biệt:
- **Tiết lưu đầu vào (meter-in):** hạn chế khí **vào** xi lanh.
- **Tiết lưu đầu ra (meter-out):** hạn chế khí **ra** khỏi xi lanh, tạo áp suất ngược ở buồng xả. Cách này điều khiển được tốc độ **dù tải hỗ trợ hay cản** chuyển động, nên hợp với trường hợp tải có xu hướng kéo xi lanh chạy nhanh hơn.

## Ví dụ trên máy thực tế
**Xi lanh D = 50 mm, cần d = 20 mm, áp suất 6 bar (0,6 MPa = 0,6 N/mm²):**
- Diện tích piston: 0,7854 × 50² ≈ 1963 mm² → lực đẩy ≈ 0,6 × 1963 ≈ **1178 N** (khoảng 120 kgf).
- Diện tích vành khăn: 0,7854 × (50² − 20²) ≈ 1649 mm² → lực kéo về ≈ 0,6 × 1649 ≈ **990 N**.

**Xi lanh đẩy hàng xuống máng nghiêng chạy giật:** hàng kéo xi lanh chạy nhanh hơn khí cấp vào. Dùng tiết lưu đầu ra để giữ tốc độ đều.

## Lưu ý theo hãng
- Catalogue xi lanh của các hãng (SMC, Festo, Airtac…) có bảng lực lý thuyết theo đường kính và áp suất, Dùng bảng của đúng hãng khi chọn.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
