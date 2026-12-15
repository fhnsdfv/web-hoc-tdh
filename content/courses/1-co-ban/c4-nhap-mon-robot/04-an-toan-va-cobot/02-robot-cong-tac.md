---
title: "Robot cộng tác"
sources: [wiki-cobot, ifr-industrial-robots]
terms: [collaborative-robot, industrial-robot, safeguarded-space]
verified: false
---

## Mục tiêu bài học
- Hiểu cobot khác robot công nghiệp truyền thống ở đâu.
- Phân biệt bốn mức cộng tác người – robot theo IFR.
- Biết các tiêu chuẩn liên quan và vì sao cobot vẫn cần đánh giá rủi ro.

## Lý thuyết

### Cobot là gì
Theo Wikipedia, robot công nghiệp truyền thống làm việc tách khỏi người, sau hàng rào hoặc thiết bị bảo vệ. **Cobot** (robot cộng tác) bỏ sự tách biệt đó: người và robot làm việc cùng một không gian.

Cobot được J. Edward Colgate và Michael Peshkin (Đại học Northwestern) phát minh năm 1996.

### Bốn mức cộng tác (IFR)
| Mức | Mô tả |
|---|---|
| **Cùng tồn tại** | Người và robot làm cạnh nhau, không hàng rào, nhưng **không** dùng chung vùng làm việc |
| **Cộng tác tuần tự** | Dùng chung vùng làm việc, cùng làm trên một chi tiết nhưng **lần lượt**, không cùng lúc |
| **Hợp tác** | Cùng làm trên một chi tiết **cùng lúc**, cả hai đều chuyển động |
| **Cộng tác phản hồi** | Robot phản ứng **tức thời** theo chuyển động của người |

Wikipedia nhận xét: trong phần lớn ứng dụng công nghiệp, cobot và người dùng chung không gian nhưng làm việc **độc lập hoặc tuần tự**. Hợp tác và cộng tác phản hồi còn ít gặp, vẫn là mục tiêu tương lai.

![Bốn mức cộng tác người – robot theo IFR](../images/c4-cong-tac.svg)

### Tiêu chuẩn
Theo Wikipedia:
- **ISO 10218-1:** yêu cầu cho robot, kể cả robot có tính năng tùy chọn cho ứng dụng cộng tác;
- **ISO 10218-2:** yêu cầu cho việc tích hợp vào hệ thống;
- **ISO/TS 15066:2016:** đặc tả kỹ thuật về robot cộng tác, gồm yêu cầu và ứng dụng tích hợp;
- cả ISO 10218 hai phần đều dựa trên **đánh giá rủi ro** theo ISO 12100.

### Cobot không tự động an toàn
"Cobot" là tính năng của robot, còn **ứng dụng** có an toàn hay không còn tùy dụng cụ, vật mang, tốc độ, vị trí người. Một cobot cầm dao, hay cầm vật sắc cạnh, chạy nhanh ngang tầm đầu người vẫn nguy hiểm. Vì vậy ứng dụng cobot vẫn phải **đánh giá rủi ro** cho từng trường hợp, đúng như ISO 10218 yêu cầu.

## Ví dụ trên máy thực tế
| Ứng dụng | Mức cộng tác |
|---|---|
| Cobot gắp chi tiết bỏ vào máy CNC, người chỉ đến thay khay khi robot đã dừng ở vùng khác | Cộng tác tuần tự |
| Cobot vặn vít ở trạm bên cạnh, người lắp ráp ở trạm kế bên, không đụng vào nhau | Cùng tồn tại |
| Người đưa chi tiết, cobot giữ chi tiết trong khi người lắp | Hợp tác |

**Câu hỏi phải trả lời trước khi bỏ hàng rào:** robot có thể chạm vào người ở đâu, bằng bộ phận nào, với tốc độ và lực bao nhiêu? Kết quả đánh giá rủi ro quyết định có cần rào, cảm biến vùng hay giới hạn tốc độ không.

## Lưu ý theo hãng
- Mỗi hãng cobot có hướng dẫn riêng về các chức năng an toàn và cách cấu hình giới hạn (tốc độ, lực, vùng). Đọc manual an toàn của đúng model; tiêu chuẩn chi tiết học ở khóa N5.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
