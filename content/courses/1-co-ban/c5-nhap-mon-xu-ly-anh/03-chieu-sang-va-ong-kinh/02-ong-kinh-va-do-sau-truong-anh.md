---
title: "Ống kính và độ sâu trường ảnh"
sources: [keyence-what-is-mv, wiki-field-of-view, wiki-angle-of-view, wiki-depth-of-field]
terms: [focal-length, field-of-view, working-distance, aperture, f-number, depth-of-field]
verified: false
---

## Mục tiêu bài học
- Hiểu tiêu cự ảnh hưởng tới góc nhìn và trường nhìn thế nào.
- Hiểu khẩu độ, số f và độ sâu trường ảnh.
- Biết các đánh đổi khi chỉnh khẩu độ.

## Lý thuyết

### Ống kính làm gì
Keyence: ống kính (quang học) hội tụ ánh sáng lên cảm biến ảnh. Chọn ống kính ảnh hưởng tới **trường nhìn**, **tiêu cự** và **độ sâu trường ảnh**. Tiêu cự quyết định mức chi tiết thấy được; độ sâu trường ảnh là khoảng khoảng cách mà vật còn nét.

### Tiêu cự và góc nhìn
Góc nhìn α của ống kính theo một chiều của cảm biến:

```
α = 2 · arctan( d / (2f) )
d: kích thước cảm biến theo chiều đó, f: tiêu cự
```

- **Tiêu cự dài → góc nhìn hẹp**: ở cùng khoảng cách, trường nhìn nhỏ, chi tiết to hơn.
- **Tiêu cự ngắn → góc nhìn rộng**: trường nhìn lớn, nhưng ảnh méo phối cảnh nhiều hơn.

Wikipedia ví dụ: cảm biến 36 × 24 mm với tiêu cự 50 mm có góc nhìn ngang 2·arctan(36 / 100) ≈ 39,6°.

Như bài trước: trong machine vision, tiêu cự và kích thước cảm biến tạo quan hệ cố định giữa **trường nhìn** và **khoảng cách làm việc**. Biết hai trong ba đại lượng (tiêu cự, FOV, khoảng cách) là suy ra được đại lượng còn lại.

![Tiêu cự dài cho góc nhìn hẹp, tiêu cự ngắn cho góc nhìn rộng](../images/c5-tieu-cu.svg)

### Khẩu độ và số f
- **Khẩu độ:** độ mở của lỗ cho ánh sáng đi qua ống kính.
- **Số f** = tiêu cự / đường kính khẩu độ. Ống kính ghi f/1.8, f/8, f/22…: **số f càng lớn, lỗ càng nhỏ**.

### Độ sâu trường ảnh (DOF)
**Độ sâu trường ảnh** là khoảng cách giữa vật gần nhất và vật xa nhất còn **nét chấp nhận được** trong ảnh.

- **Thu nhỏ khẩu độ (tăng số f) → DOF tăng.** Lỗ nhỏ làm chùm sáng từ mỗi điểm hẹp lại, vết mờ của điểm ngoài mặt phẳng nét nhỏ đi. Với cùng khung hình, DOF tăng tỉ lệ thuận với số f.
- Giữ nguyên khung hình (cùng FOV) thì cùng số f cho DOF gần như nhau dù tiêu cự khác nhau; muốn DOF lớn hơn, chỉnh số f.
- **Đánh đổi:**
  - lỗ nhỏ thì ít ánh sáng tới cảm biến hơn, cần đèn mạnh hơn hoặc thời gian phơi sáng dài hơn;
  - số f quá lớn thì **nhiễu xạ** làm ảnh mất nét, nên DOF cũng có giới hạn.

![Khẩu độ nhỏ cho độ sâu trường ảnh lớn hơn](../images/c5-dof.svg)

### Vì sao DOF quan trọng với vision
- Vật trên băng tải có thể **cao thấp khác nhau** hoặc nằm **lệch độ cao**; nếu ngoài DOF, cạnh vật bị nhòe, phép đo và đọc mã sai.
- Vật có nhiều mặt ở độ cao khác nhau (ví dụ chữ trên nắp và trên thân chai) cần DOF đủ để cả hai cùng nét.

## Ví dụ trên máy thực tế
**Đọc mã trên thùng carton kích thước khác nhau:**
- Thùng cao thấp lệch nhau vài chục mm → mặt trên thùng cách camera khác nhau.
- Cách xử lý: tăng số f để DOF đủ phủ khoảng chênh, rồi bù sáng bằng đèn mạnh hơn.
- Bẫy hay gặp: đổi sang ống kính tiêu cự dài hơn và lùi camera ra xa để giữ nguyên FOV **không** làm DOF tăng. Wikipedia: với cùng kích thước ảnh của vật, cùng số f thì ống kính tiêu cự nào cũng cho DOF gần như nhau.
- Kiểm tra bằng thùng cao nhất và thấp nhất: cả hai đều phải đọc được.

## Lưu ý theo hãng
- Datasheet ống kính ghi tiêu cự, dải số f và khoảng cách làm việc tối thiểu; đối chiếu với camera trước khi chọn (khóa T5).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
