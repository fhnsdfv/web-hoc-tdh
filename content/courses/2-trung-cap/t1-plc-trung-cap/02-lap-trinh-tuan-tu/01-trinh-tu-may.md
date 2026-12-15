---
title: "Trình tự máy: bước và điều kiện chuyển"
sources: [wiki-sfc, wiki-finite-state-machine, codesys-sfc-help]
terms: [sfc-step, sfc-transition, sfc-action, state-machine, step-timeout]
verified: false
---

## Mục tiêu bài học
- Mô tả trình tự máy bằng các bước và điều kiện chuyển bước.
- Vẽ được sơ đồ trình tự trước khi viết chương trình.
- Hiểu vì sao bước nào chờ cảm biến cũng cần thời gian chờ tối đa.

## Lý thuyết

### Vì sao không viết trình tự bằng các rung rời rạc
Ở khóa C3, mỗi đầu ra có một rung riêng với điều kiện bật, tắt. Với máy nhiều bước, cách này nhanh rối: một xi lanh đi ra ở bước 2 và bước 5 với điều kiện khác nhau, phải chèn thêm cờ phụ, rất khó biết máy **đang ở đâu** khi dừng.

Cách làm có cấu trúc: chia chu trình máy thành các **bước** nối tiếp.
- Tại mỗi thời điểm máy ở **đúng một bước** (giống máy trạng thái: luôn ở đúng một trong số hữu hạn trạng thái).
- Mỗi bước có **hành động** (bật van, chạy động cơ…).
- Giữa hai bước có **điều kiện chuyển**: thường là cảm biến báo hành động đã xong.

Đây cũng là ý tưởng của SFC: bước có thể active hoặc không; hành động chỉ chạy khi bước active; bước sau active khi bước trước active **và** điều kiện chuyển đúng, lúc đó bước trước tắt.

![Sơ đồ trình tự trạm ép chốt: bước, hành động, điều kiện chuyển](../images/t1-trinh-tu.svg)

### Lập sơ đồ trình tự
Trước khi viết chương trình, lập bảng:

| Bước | Hành động | Điều kiện chuyển sang bước sau | Thời gian chờ tối đa |
|---|---|---|---|
| 0. Chờ | – | Máy sẵn sàng, nhấn Start, có phôi | – |
| 1. Kẹp | Xi lanh kẹp ra | Cảm biến kẹp ra (END) | 2 s |
| 2. Ép | Xi lanh ép xuống | Cảm biến ép xuống | 2 s |
| 3. Nhả ép | Xi lanh ép lên | Cảm biến ép lên (ORG) | 2 s |
| 4. Nhả kẹp | Xi lanh kẹp về | Cảm biến kẹp về (ORG) | 2 s |
| → 0 | Tăng bộ đếm sản phẩm | – | – |

Bảng này là đầu vào cho mọi cách lập trình ở các bài sau: máy trạng thái bằng ST, thanh ghi dịch bằng ladder, hay SFC.

### Hành động giữ hay hành động một lần
- **Hành động giữ:** đầu ra bật suốt khi bước active, tắt khi rời bước. Trong SFC gọi là qualifier N.
- **Hành động đặt/xóa:** đầu ra được đặt ở một bước và giữ tới khi bước khác xóa. Trong SFC là S và R.
- **Hành động một lần:** chạy một lần khi vào bước, ví dụ tăng bộ đếm. CODESYS gọi là entry action.

Với van đơn (một cuộn dây), xi lanh kẹp phải giữ suốt bước 1, 2, 3; dùng hành động đặt ở bước 1 và xóa ở bước 4 thì gọn hơn bật trong ba bước.

### Quá thời gian chờ
Nếu cảm biến hỏng hoặc xi lanh kẹt, điều kiện chuyển không bao giờ đúng, máy **đứng im mà không báo gì**. Vì vậy mỗi bước chờ cảm biến cần một **timer quá thời gian**: hết thời gian mà chưa chuyển bước thì báo lỗi, ghi rõ bước nào bị treo (alarm học ở chương 4).

## Ví dụ trên máy thực tế
**Gỡ lỗi khi máy dừng giữa chu trình:**
- Có chương trình theo bước: nhìn số bước hiện tại trên HMI, ví dụ "bước 2, chờ cảm biến ép xuống". Kiểm tra ngay cảm biến đó.
- Không có cấu trúc bước: phải dò từng rung online xem điều kiện nào thiếu.

Hiển thị **số bước** và **điều kiện đang chờ** lên HMI là việc nên làm với mọi máy.

## Lưu ý theo hãng
- Cách hiện thực trình tự phụ thuộc ngôn ngữ PLC hỗ trợ: Omron NJ/NX không có SFC (dùng ST hoặc LD), Inovance H5U có SFC (bài 2.3).

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
