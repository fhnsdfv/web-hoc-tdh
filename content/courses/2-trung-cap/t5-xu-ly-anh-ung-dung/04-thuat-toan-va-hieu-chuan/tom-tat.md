## Ý chính
- **Định vị trước** (so khớp mẫu), **dời ROI** theo vị trí, rồi mới đo, kiểm, đọc.
- **Chọn công cụ:** có/không → đếm pixel; đếm, lỗ → ngưỡng + blob; kích thước → tìm cạnh + đổi mm; robot → so khớp mẫu; mã, chữ → đọc mã, OCR.
- **Data Matrix:** ô sáng tối là bit, biên chữ L và đường thời gian; tới 3116 byte; ECC 200 sửa lỗi Reed–Solomon.
- **OCR:** tiền xử lý (nhị phân hóa); kết quả so với giá trị đích.
- **Hiệu chuẩn mức 1:** hệ số mm/pixel bằng mẫu chuẩn; chỉ đúng khi cùng độ cao, camera vuông góc, méo nhỏ.
- **Hiệu chuẩn mức 2:** thông số nội (tiêu cự, pixel, gốc ảnh, méo) và ngoại (vị trí, hướng camera) bằng tấm mẫu; sửa méo, đổi pixel sang mm.
- Cố định camera, ống kính trước khi hiệu chuẩn; kiểm lại bằng chi tiết chuẩn khác, định kỳ.

## Công thức cần nhớ
```
Định vị → dời ROI → đo/kiểm/đọc → so chuẩn
mm/pixel = kích thước mẫu chuẩn / số pixel đo được
```

## Tự kiểm tra
1. Vì sao ROI cố định hay làm kiểm tra không ổn định trên băng tải?
2. Mã Data Matrix bị trầy một góc nhỏ vẫn đọc được. Nhờ đâu?
3. Sau khi chỉnh lại nét ống kính có cần hiệu chuẩn lại không?

<details><summary>Đáp án</summary>
1. Vật lệch, xoay mỗi lần; ROI cố định không còn nằm đúng chỗ cần kiểm.<br>2. Mã sửa lỗi Reed–Solomon của ECC 200.<br>3. Có: thông số nội (và hệ số mm/pixel) thay đổi khi chỉnh ống kính.
</details>
