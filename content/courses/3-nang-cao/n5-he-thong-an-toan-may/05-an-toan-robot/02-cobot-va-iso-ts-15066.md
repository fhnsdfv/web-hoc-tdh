---
title: "Cobot và ISO/TS 15066: bốn kiểu vận hành cộng tác"
sources: [ur-collaborative-safety-functions, wiki-iso-10218, wiki-cobot]
terms: [collaborative-robot, safety-rated-monitored-stop, hand-guiding, speed-separation-monitoring, power-force-limiting]
verified: false
---

## Mục tiêu bài học
- Biết bốn kiểu vận hành cộng tác.
- Hiểu yêu cầu chính của từng kiểu.
- Biết vì sao cobot vẫn phải đánh giá rủi ro theo ứng dụng.

## Lý thuyết

### ISO/TS 15066
ISO/TS 15066 xuất bản năm **2016** để giải quyết yêu cầu an toàn cho cobot (Wikipedia). Tài liệu UR: robot UR e-Series đáp ứng ISO 10218-1:2011 và phần áp dụng được của ISO/TS 15066; **ISO 10218-1:2011 mục 5.10** mô tả **4 kỹ thuật vận hành cộng tác**.

### Bốn kiểu vận hành cộng tác (theo tài liệu UR)
| Kiểu | Nội dung |
|---|---|
| **Dừng có giám sát an toàn** | Robot dừng, vị trí được giữ và giám sát như một chức năng an toàn khi người vào vùng chung. Được phép dừng loại 2 và tự khởi động lại. UR ghi: trong tương lai có thể kiểu này không còn được coi là vận hành cộng tác |
| **Dẫn hướng bằng tay** | Người điều khiển trực tiếp robot khi robot ở chế độ tự động; thiết bị dẫn hướng đặt gần dụng cụ cuối, có giới hạn tốc độ giám sát an toàn. (UR không cung cấp kiểu này cho vận hành cộng tác; chức năng kéo tay "free drive" của UR là để dạy điểm ở chế độ tay) |
| **Giám sát tốc độ và khoảng cách** (SSM) | Robot luôn giữ **khoảng cách bảo vệ tối thiểu** với người; thường dùng thiết bị bảo vệ cảm nhận như **máy quét laser an toàn**. Khi người lại gần: robot chuyển sang giới hạn thấp hơn hoặc dừng |
| **Giới hạn công suất và lực** (PFL) | Robot được phép chạm người; thiết kế và chức năng an toàn của robot giới hạn năng lượng truyền sang người; vượt giới hạn thì robot dừng |

![Bốn kiểu vận hành cộng tác: dừng giám sát, dẫn hướng tay, SSM, PFL](../images/n5-cobot.svg)

### Phải xét cả ứng dụng
- Tài liệu UR: với PFL phải xét **cả ứng dụng**, gồm **dụng cụ cuối và phôi**, để mọi va chạm không gây chấn thương. Phụ lục A của ISO/TS 15066 dựa trên nghiên cứu áp lực **bắt đầu gây đau**, không phải gây chấn thương.
- Một ứng dụng có thể **kết hợp** nhiều kiểu, ví dụ robot UR chuyển giữa hai bộ giới hạn (bình thường, giảm) theo vùng phát hiện bởi máy quét.
- Khi khởi động lại sau dừng có giám sát, phải theo ISO 10218-2 và ISO/TS 15066 để không gây nguy hiểm.
- Cobot vẫn cần **đánh giá rủi ro** cho ứng dụng cụ thể (khóa C4): dao, kéo, phôi nặng, cạnh sắc làm thay đổi rủi ro dù robot là cobot.

## Ví dụ trên máy thực tế
**Cobot lắp ráp cạnh người, đặt chi tiết nhựa nhẹ:**
- PFL: giới hạn lực, tốc độ của robot; tay gắp bo tròn; kiểm chứng lực tiếp xúc theo phụ lục ISO/TS 15066.
- Thêm SSM: máy quét laser chia hai vùng; người vào vùng ngoài → robot chạy giới hạn giảm; vào vùng trong → robot dừng có giám sát.
- Nếu đổi sang gắp chi tiết kim loại sắc cạnh: đánh giá lại rủi ro; có thể không còn hợp vận hành cộng tác.

## Lưu ý theo hãng
- Mỗi hãng cobot có bộ chức năng an toàn riêng (giới hạn lực, tốc độ, động lượng, vùng); tra manual an toàn của robot. Bản ISO 10218:2025 đã thay bản 2011; kiểm tra yêu cầu theo phiên bản áp dụng cho dự án.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
