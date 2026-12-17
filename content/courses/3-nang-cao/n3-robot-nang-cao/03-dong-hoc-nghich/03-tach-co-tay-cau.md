---
title: "Robot 6 trục có cổ tay cầu: tách bài toán vị trí và hướng"
sources: [lynch-park-modern-robotics, uhh-intro-robotics, abb-rapid-reference]
terms: [spherical-wrist, wrist-center, inverse-kinematics, closed-form-solution, euler-angles]
verified: false
---

## Mục tiêu bài học
- Hiểu cổ tay cầu và tâm cổ tay.
- Nắm cách tách động học nghịch robot 6 trục thành bài toán vị trí và bài toán hướng.
- Biết vì sao có tối đa 8 nghiệm.

## Lý thuyết

### Cổ tay cầu
Phần lớn robot công nghiệp 6 trục có **cổ tay cầu**: ba trục 4, 5, 6 cắt nhau tại một điểm gọi là **tâm cổ tay**. Hệ quả rất quan trọng:
- Quay trục 4, 5, 6 chỉ đổi **hướng** của dụng cụ.
- Vị trí tâm cổ tay chỉ phụ thuộc vào 3 khớp đầu θ1, θ2, θ3.

Nhờ vậy, bài toán 6 ẩn tách được thành hai bài toán 3 ẩn, và có **lời giải dạng đóng** (giải tích): tính thẳng bằng công thức, không phải lặp. Lynch & Park giải robot kiểu PUMA theo đúng cách này.

![Tách tâm cổ tay để giải riêng vị trí và hướng](../images/n3-tam-co-tay.svg)

### Bước 1: tìm tâm cổ tay
Cho tư thế TCP gồm hướng R và vị trí p. Tâm cổ tay nằm phía sau TCP một đoạn d dọc trục z của dụng cụ. Đoạn d gồm khoảng cách từ tâm cổ tay tới mặt bích cộng chiều dài dụng cụ (giả sử TCP nằm đúng trên trục z của mặt bích):

```
p_c = p − d · R · (0, 0, 1)
```

### Bước 2: giải θ1, θ2, θ3 theo vị trí p_c
- **θ1:** nhìn từ trên xuống, θ1 = atan2(p_cy, p_cx), hoặc thêm 180° cho nghiệm "vai phía sau". Nếu robot có độ lệch vai thì phải hiệu chỉnh thêm.
- **θ2, θ3:** trong mặt phẳng của cánh tay, bài toán trở thành tay máy phẳng 2 khâu (bài 3.2). Định lý cos cho 2 nghiệm: khuỷu trên và khuỷu dưới.

Lynch & Park chỉ ra robot kiểu PUMA có độ lệch vai cho **4 nghiệm vị trí**: vai trái hoặc phải, mỗi bên có khuỷu trên hoặc dưới.

### Bước 3: giải θ4, θ5, θ6 theo hướng
Biết θ1, θ2, θ3 thì tính được hướng R_03 của cẳng tay. Hướng mà cổ tay phải tạo thêm là:

```
R_36 = (R_03)ᵀ · R
```

Ba khớp cổ tay tạo thành một bộ 3 góc Euler. Giải 3 góc từ R_36 giống như đổi ma trận quay sang góc Euler ở bài 1.2. Bộ góc Euler luôn có **2 nghiệm**: θ5 dương hoặc âm, tương ứng cổ tay "lật" hoặc "không lật".

### Tổng số nghiệm
4 nghiệm vị trí × 2 nghiệm cổ tay = **8 cấu hình** cho cùng một tư thế TCP. Đó chính là lý do ABB đánh số cấu hình `cfx` từ 0 đến 7.

Khi θ5 = 0, trục 4 và trục 6 thẳng hàng, có vô số nghiệm cho θ4 và θ6. Đây là kỳ dị cổ tay (bài 4.2).

## Ví dụ trên máy thực tế
Robot cần đặt TCP tại p = (600, 200, 300) mm, dụng cụ chĩa thẳng xuống nên trục z dụng cụ hướng (0, 0, −1). Khoảng cách từ tâm cổ tay tới TCP là d = 250 mm (100 mm tới mặt bích cộng 150 mm dụng cụ).

- **Tâm cổ tay:** p_c = (600, 200, 300) − 250·(0, 0, −1) = **(600, 200, 550) mm**.
- **θ1:** nếu robot không có độ lệch vai, θ1 = atan2(200, 600) ≈ **18,4°** (nghiệm vai phía trước).
- **θ2, θ3:** giải tam giác trong mặt phẳng cánh tay.
- **θ4, θ5, θ6:** giải từ hướng còn thiếu.

Bộ điều khiển làm đúng chuỗi phép tính này cho mọi điểm theo hệ Đề-các, hàng trăm lần mỗi giây khi chạy đường thẳng.

## Lưu ý theo hãng
- ABB RAPID lưu cấu hình robot của mỗi điểm trong dữ liệu `confdata` của `robtarget` để bộ điều khiển chọn đúng nghiệm động học nghịch (nguồn ABB ở trên).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
