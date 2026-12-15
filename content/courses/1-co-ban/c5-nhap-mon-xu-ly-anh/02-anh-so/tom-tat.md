## Ý chính
- **Ảnh số** là lưới pixel; mỗi pixel là một số (ảnh xám) hoặc ba số R, G, B (ảnh màu). Phần mềm vision chỉ tính trên các con số đó.
- **Số bit trên pixel** quyết định số mức: 1 bit = 2 mức, 8 bit = 256 mức; ảnh màu 24 bit = 8 bit cho mỗi R, G, B.
- **Ảnh xám 8 bit:** 0 là đen, 255 là trắng. **Độ tương phản** là độ chênh giá trị giữa vật và nền.
- **Camera màu** phần lớn dùng bộ lọc Bayer: hai điểm lục cho mỗi điểm đỏ và điểm lam.
- **CCD:** điện tích dồn về vài bộ khuếch đại. **CMOS:** mỗi pixel một bộ khuếch đại, có vi thấu kính; ít linh kiện, tốn ít điện, đọc nhanh hơn.
- **Số pixel** (cột × hàng, megapixel) khác **độ phân giải không gian** (LP/mm, phụ thuộc cả ống kính).
- **Tiêu cự và kích thước cảm biến** cố định quan hệ giữa trường nhìn và khoảng cách làm việc.

## Công thức cần nhớ
```
Số mức = 2^(số bit)          8 bit → 256 mức (0…255)
Megapixel = cột × hàng / 1 000 000
mm/pixel = FOV (mm) / số pixel theo chiều đó
```

## Tự kiểm tra
1. Ảnh 12 bit có bao nhiêu mức xám?
2. Camera 1920 × 1200 có bao nhiêu megapixel?
3. FOV ngang 60 mm, camera 1920 pixel ngang: một pixel ứng với bao nhiêu mm?
4. Muốn thấy chi tiết nhỏ hơn mà không đổi camera thì làm gì?

<details><summary>Đáp án</summary>
1. 2¹² = 4096 mức.<br>2. 1920 × 1200 = 2 304 000 pixel ≈ 2,3 MP.<br>3. 60 / 1920 ≈ 0,031 mm/pixel.<br>4. Thu nhỏ trường nhìn: đổi ống kính hoặc khoảng cách làm việc; khi đó vật phải được đặt vào vùng chụp chính xác hơn.
</details>
