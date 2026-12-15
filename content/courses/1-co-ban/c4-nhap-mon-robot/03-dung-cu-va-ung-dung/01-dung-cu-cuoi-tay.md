---
title: "Dụng cụ cuối tay"
sources: [wiki-end-effector, schmalz-vacuum-knowledge, wiki-industrial-robot]
terms: [end-effector, gripper, suction-cup, payload, tool-center-point]
verified: false
---

## Mục tiêu bài học
- Phân biệt bốn nhóm tay kẹp theo cách giữ vật.
- Biết khi nào dùng tay kẹp cơ khí, giác hút, kẹp từ.
- Hiểu vì sao dụng cụ cuối tay ảnh hưởng tới tải trọng và điểm TCP của robot.

## Lý thuyết

### Dụng cụ cuối tay là gì
Robot chỉ là "cánh tay". Việc nó làm được quyết định bởi thứ gắn ở mặt bích cuối: **dụng cụ cuối tay**. Có hai nhóm lớn:
- **tay kẹp** để cầm, giữ vật (gắp đặt, cấp phôi, xếp pallet);
- **dụng cụ gia công**: mỏ hàn, đầu phun sơn, đầu phun keo, trục chính mài…

### Bốn nhóm tay kẹp
Bài viết về dụng cụ cuối tay trên Wikipedia chia tay kẹp theo cách tạo lực giữ:

| Nhóm | Cách giữ | Ví dụ |
|---|---|---|
| **Kẹp va chạm** (impactive) | Hàm, móng ôm lấy vật | Tay kẹp hai ngón, ba ngón |
| **Kẹp xuyên** (ingressive) | Kim, móc đâm vào bề mặt vật | Gắp vải, sợi carbon, sợi thủy tinh |
| **Kẹp hút** (astrictive) | Lực hút lên bề mặt: chân không, từ, tĩnh điện | Giác hút, nam châm điện |
| **Kẹp dính** (contigutive) | Phải tiếp xúc trực tiếp để dính: keo, sức căng bề mặt, đóng băng | Kẹp đông lạnh trong ngành thực phẩm |

Wikipedia ghi tay kẹp công nghiệp thường dùng **cơ khí, giác hút hoặc nam châm**.

![Bốn nhóm tay kẹp: va chạm, xuyên, hút, dính](../images/c4-tay-kep.svg)

### Chọn tay kẹp
- **Lực giữ:** tay kẹp phải chịu được không chỉ trọng lượng vật mà còn **gia tốc** khi robot di chuyển nhanh (Wikipedia). Với giác hút, tính lực giữ theo trường hợp tải xấu nhất và hệ số an toàn của Schmalz (khóa C2).
- **Hình dạng mặt kẹp:** ví dụ gắp vật tròn thì làm mặt kẹp lõm theo hình vật để giữ chắc hơn.
- **Bề mặt vật:** vật phẳng, kín hợp với giác hút; vật xốp, nhám, dính dầu thì giác hút kém, cần hệ số an toàn lớn hơn hoặc đổi kiểu kẹp.
- **Vật liệu:** kẹp từ chỉ dùng cho vật sắt từ.

### Ảnh hưởng tới robot
- **Tải trọng:** khối lượng tay kẹp **cộng** khối lượng vật phải nằm trong tải trọng cho phép của robot.
- **TCP:** gắn dụng cụ thì điểm làm việc thật dời ra đầu dụng cụ. Phải khai báo **điểm TCP** (tâm dụng cụ) cho đúng thì robot mới đi đúng chỗ (khóa T4, N3).

## Ví dụ trên máy thực tế
| Vật | Chọn tay kẹp |
|---|---|
| Thùng carton kín, phẳng | Giác hút (kẹp hút) |
| Phôi trục thép tròn | Tay kẹp hai ngón khí nén, mặt kẹp hình chữ V |
| Tấm thép mỏng | Giác hút hoặc kẹp từ |
| Vải, sợi carbon | Kẹp kim (kẹp xuyên) |

## Lưu ý theo hãng
- **Schmalz:** catalogue ghi lực hút của từng giác; lực đó phải lớn hơn lực giữ lý thuyết đã tính kèm hệ số an toàn.
- Tay kẹp điện, tay kẹp khí nén và bộ thay dao tự động có nhiều hãng cung cấp; luôn kiểm tra khối lượng và mômen quán tính của tay kẹp so với thông số cho phép của robot.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
