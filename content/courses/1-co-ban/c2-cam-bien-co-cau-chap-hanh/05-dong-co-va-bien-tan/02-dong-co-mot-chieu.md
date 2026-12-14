---
title: "Động cơ một chiều"
sources: [kuphaldt-lia, kuphaldt-liec, wiki-incremental-encoder]
terms: [dc-motor, direct-current, electromagnet, sensor]
verified: false
---

## Mục tiêu bài học
- Hiểu cấu tạo và nguyên lý tạo mômen của động cơ một chiều.
- Biết cách điều khiển tốc độ động cơ một chiều: điện áp phần ứng, từ trường kích từ, PWM.
- So sánh động cơ một chiều với động cơ không đồng bộ khi bảo trì.

## Lý thuyết

### Cấu tạo
Theo Kuphaldt, động cơ một chiều sinh mômen nhờ **hai từ trường tác động lên nhau**:
- từ trường **đứng yên** do cuộn **kích từ** (field) tạo ra, hoặc do **nam châm vĩnh cửu** ở động cơ không có cuộn kích từ;
- từ trường của cuộn dây **phần ứng** (armature) quay.

Dòng vào phần ứng đang quay qua **cổ góp** (commutator) và **chổi than** (brush). Chổi than và cổ góp **mòn dần**, phải thay định kỳ. Đây là nhược điểm lớn khi bảo trì so với động cơ không đồng bộ lồng sóc (không có chổi than).

![Động cơ một chiều: cuộn kích từ, phần ứng, cổ góp và chổi than; điều khiển bằng PWM](../images/c2-dong-co-dc.svg)

### Điều khiển tốc độ
Kuphaldt mô tả các cách:
- **Điều chỉnh điện áp và dòng phần ứng:** đây là cách chính để điều khiển công suất ra của động cơ.
- **Điều chỉnh từ trường kích từ** (với động cơ có cuộn kích từ):
  - tăng dòng kích từ → từ trường mạnh hơn → **mômen lớn hơn** với cùng dòng phần ứng, tốc độ giảm;
  - giảm dòng kích từ (từ trường yếu đi) → **tốc độ tăng**, mômen giảm.
- **PWM (điều chế độ rộng xung):** mạch điện tử đóng cắt transistor rất nhanh để cấp điện cho phần ứng. Tỉ lệ thời gian đóng (duty cycle) quyết định công suất trung bình đưa vào động cơ.

### Phản hồi tốc độ
Bộ điều khiển tốc độ cần biết tốc độ thật. Kuphaldt nêu một cách là dùng **máy phát tốc** (tachometer): một máy phát một chiều nhỏ gắn trên trục, cho ra điện áp tỉ lệ với tốc độ (thang 0–10 V là phổ biến). Bộ điều khiển so sánh tốc độ thật với tốc độ đặt rồi điều chỉnh công suất cấp cho động cơ. Encoder (chương 2) cũng cho biết tốc độ: bài viết về encoder tương đối trên Wikipedia nêu tốc độ được xác định bằng cách đếm số xung hoặc đo thời gian giữa các xung.

## Ví dụ trên máy thực tế
**Băng tải nhỏ dùng động cơ một chiều 24 V nam châm vĩnh cửu và bộ điều tốc PWM:**
- Duty cycle 50 % → điện áp trung bình trên phần ứng khoảng một nửa → băng tải chạy chậm lại tương ứng.
- Đảo chiều quay: đảo cực tính điện áp cấp cho phần ứng.

**Bảo trì động cơ một chiều trên máy cũ:** lịch bảo trì phải có mục kiểm tra và thay chổi than, kiểm tra cổ góp, vì đây là hai bộ phận mòn theo thời gian.

## Lưu ý theo hãng
- Mỗi bộ điều tốc động cơ một chiều có cách đấu và cài đặt riêng (nguồn đặt tốc độ, giới hạn dòng, phản hồi tốc độ); cần manual của đúng bộ điều tốc đi kèm máy.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
