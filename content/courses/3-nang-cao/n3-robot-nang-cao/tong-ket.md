Khóa N3 đi từ toán học mô tả vị trí đến các kỹ thuật làm cho robot chạy đúng trên cell thật. Mỗi chương dùng kết quả của chương trước.

## Mạch kiến thức của khóa
| Chương | Trả lời câu hỏi | Công cụ chính |
|---|---|---|
| 1. Biểu diễn vị trí và hướng | Một vật nằm ở đâu, quay theo hướng nào? | Ma trận quay, quaternion, vector quay, ma trận 4×4 |
| 2. Động học thuận | Biết góc khớp, dụng cụ ở đâu? | Bảng DH, PoE |
| 3. Động học nghịch | Muốn dụng cụ đến đây thì góc khớp bằng bao nhiêu? | Hình học, tách cổ tay cầu, Newton–Raphson |
| 4. Jacobian và điểm kỳ dị | Khớp quay nhanh bao nhiêu, chịu lực bao nhiêu? Chỗ nào robot "kẹt"? | Ma trận Jacobian, elip độ linh hoạt |
| 5. Quy hoạch quỹ đạo | Đi từ điểm này đến điểm kia theo đường nào, trong bao lâu? | Đa thức bậc 3, bậc 5, hình thang, chữ S, vùng bo |
| 6. Lập trình offline | Làm sao viết chương trình mà không chiếm robot? | Cell ảo, post-processor, mô phỏng |
| 7. Hiệu chuẩn robot | Vì sao robot đến lệch, sửa bằng cách nào? | ISO 9283, bình phương tối thiểu, mastering |

Mấy mối nối quan trọng giữa các chương:
- **Chuỗi biến đổi T_BT = T_BW · T_WT** (chương 1) là lý do lập trình offline chỉ cần đo lại hệ tọa độ phôi (chương 6), và là nền của phương pháp dựng hệ tọa độ từ 3 điểm (chương 7).
- **Động học thuận** (chương 2) là hàm `f` mà động học nghịch (chương 3) phải đảo ngược. Hiệu chuẩn động học (chương 7) cũng xoay quanh hàm này, nhưng sửa tham số của chính `f` cho khớp với robot thật.
- **Jacobian** (chương 4) có mặt ở nhiều nơi:
  - trong vòng lặp Newton–Raphson (chương 3);
  - trong lý do đi thẳng bị điểm kỳ dị còn đi khớp thì không (chương 4, 5, 6);
  - trong bài toán nhận dạng sai lệch điểm không (chương 7).

## Bài tập tổng hợp
Một cell robot 6 trục bôi keo lên nắp nhựa đặt trên đồ gá. Hãy trả lời theo thứ tự:
1. **Hệ tọa độ (chương 1):** vẽ chuỗi hệ tọa độ đế → đồ gá → phôi → điểm keo, và mặt bích → đầu keo. Viết công thức tính tư thế mặt bích cần đạt cho một điểm keo.
2. **Hướng dụng cụ (chương 1):** đầu keo chĩa thẳng xuống. Ghi hướng này theo kiểu ABB (quaternion) và kiểu UR (vector quay).
3. **Cấu hình và điểm kỳ dị (chương 3, 4):** đồ gá đặt sát đế, có một cạnh nắp chạy ngang qua gần phía trên trục 1. Đường keo dễ gặp loại điểm kỳ dị nào? Nêu hai cách tránh.
4. **Quỹ đạo (chương 5):** đoạn từ điểm chờ đến điểm bắt đầu bôi keo nên đi khớp hay đi thẳng? Đường keo nên dùng điểm dừng chính xác hay vùng bo?
5. **Lập trình offline (chương 6):** đường keo lấy từ CAD gồm khoảng 300 điểm. Trước khi nạp xuống robot, cần kiểm tra những gì trong mô phỏng?
6. **Hiệu chuẩn (chương 7):** sau khi thay đầu keo mới, làm gì trước tiên? Nếu chạy thử thấy cả đường keo lệch đều 2 mm theo một hướng, nghi ngờ điều gì trước: TCP, hệ tọa độ phôi hay điểm không?

<details><summary>Gợi ý</summary>
1. T_BF = T_BW · T_WP · (T_FT)⁻¹.<br>2. ABB [0, 0, 1, 0]; UR (0, π, 0).<br>3. Kỳ dị vai, vì tâm cổ tay đi qua gần trục 1. Ngoài ra, nếu hướng đầu keo trùng phương với cẳng tay thì trục 4 và trục 6 thẳng hàng, gây kỳ dị cổ tay. Cách tránh: dời đồ gá ra xa trục 1, dùng đầu keo gá nghiêng.<br>4. Đến điểm bắt đầu thì đi khớp rồi đi thẳng xuống; đường keo dùng vùng bo nhỏ để tốc độ đều.<br>5. Tầm với, cấu hình xuất phát, điểm kỳ dị và giới hạn khớp trên các đoạn thẳng, va chạm, thời gian chu kỳ.<br>6. Hiệu chuẩn lại TCP. Lệch đều theo một hướng thường do hệ tọa độ phôi hoặc TCP; điểm không bị lệch thì sai lệch thường đổi theo tư thế.
</details>

## Học tiếp
- **N4 Xử lý ảnh nâng cao:** hiệu chuẩn tay–mắt dùng lại toàn bộ kiến thức về hệ tọa độ và chuỗi biến đổi của chương 1.
- **N2 Chuyển động nâng cao:** quy luật thời gian và nội suy ở chương 5 được mở rộng sang đồng bộ nhiều trục, cam và gear điện tử.
- **Có trong sách Lynch & Park nhưng khóa này chưa học:**
  - động lực học tay máy (chương 8), liên quan đến khai báo tải;
  - động học chuỗi kín như robot delta (chương 7);
  - quy hoạch chuyển động tránh vật cản (chương 10);
  - điều khiển lực (chương 11).
