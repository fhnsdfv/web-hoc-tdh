---
title: "Hiệu chuẩn mô hình động học (laser tracker, CMM)"
sources: [robodk-robot-calibration, wiki-robot-calibration, ur-dh-parameters, abb-rapid-reference]
terms: [kinematic-calibration, robot-calibration, laser-tracker, least-squares, dh-parameters, jacobian]
verified: false
---

## Mục tiêu bài học
- Nắm quy trình hiệu chuẩn động học: đo, nhận dạng tham số, bù sai số, kiểm chứng.
- Hiểu nguyên lý nhận dạng tham số bằng bình phương tối thiểu.
- Biết các cách đưa kết quả hiệu chuẩn vào sử dụng và mức cải thiện có thể đạt được.

## Lý thuyết

### Hiệu chuẩn động học là gì
Hiệu chuẩn động học (mức 2 ở bài 1) đi tìm giá trị thật của các tham số hình học của robot, gồm độ lệch góc và chiều dài khâu, thay cho giá trị danh định trong bản vẽ. Có tham số thật, vị trí đầu dụng cụ do mô hình tính ra sẽ khớp hơn với vị trí thật.

Ích lợi của hiệu chuẩn động học:
- Tăng cả độ chính xác tuyệt đối lẫn độ chính xác tương đối của robot.
- Đặc biệt có ích khi lập trình offline các ứng dụng cần chính xác, và khi thay robot này bằng robot khác mà vẫn muốn dùng lại chương trình cũ.

### Quy trình
![Đo bằng laser tracker và bốn bước hiệu chuẩn](../images/n3-do-hieu-chuan-dong-hoc.svg)

**1. Đo.** Một thiết bị đo ngoài (laser tracker hoặc camera đo quang học 3D) đo vị trí của một đích phản xạ (SMR) gắn trên dụng cụ, tại nhiều tư thế robot khác nhau. Quy trình của RoboDK gồm bốn nhóm phép đo:

| Nhóm | Số phép đo | Mục đích |
|---|---|---|
| Đặt gốc (base setup) | từ 6 trở lên, quay trục 1 và 2 | Xác định vị trí hệ đo so với robot |
| Dụng cụ (tool setup) | từ 7 trở lên, quay trục 5 và 6 | Xác định mặt bích và vị trí đích đo |
| Hiệu chuẩn | từ 60 trở lên (mặc định 80), rải ngẫu nhiên trong vùng làm việc | Dữ liệu để nhận dạng tham số |
| Kiểm chứng (không bắt buộc) | tùy chọn | Đánh giá độ chính xác sau hiệu chuẩn |

Một số lưu ý khi đo:
- Không gắn đích đo quá gần trục 6 (cách ít nhất 20 mm trên mặt phẳng XY của mặt bích). Nếu gắn quá gần, không xác định được mặt bích.
- Nên hiệu chuẩn với chính dụng cụ dùng khi sản xuất, để cùng tải và cùng trọng tâm.
- Các tư thế đo phải không va chạm và đích đo phải nằm trong tầm nhìn của thiết bị đo. Có thể kiểm tra trước trong mô phỏng (chương 6).

**2. Nhận dạng tham số.** Gọi π là vector các tham số cần tìm (lệch điểm không, chiều dài khâu, góc giữa các trục…). Tại tư thế thứ k, mô hình tính ra vị trí `f(q_k, π)`, còn thiết bị đo cho vị trí `p_đo,k`:

```
e_k = p_đo,k − f(q_k, π)          (k = 1 … N)
Tìm π sao cho Σ |e_k|² nhỏ nhất
```

Đây là bài toán bình phương tối thiểu phi tuyến. Bài toán được giải bằng phương pháp lặp, ví dụ một biến thể của phương pháp quasi-Newton. Phương pháp này cùng họ với Newton–Raphson ở chương 3.
- Mỗi phép đo cho 3 phương trình.
- Vì có sai số đo, số phương trình phải nhiều hơn hẳn số tham số. Ví dụ, 80 phép đo cho 240 phương trình, trong khi bộ tham số đầy đủ của RoboDK chỉ khoảng 30.

**3. Bù sai số.** RoboDK đưa ra hai cách dùng kết quả:
- **Lọc chương trình:** phần mềm sửa tọa độ từng điểm trong chương trình, dựa trên toàn bộ khoảng 30 tham số (gồm cả tham số độ cứng vững), để robot thật đến đúng chỗ mong muốn. Bộ điều khiển vẫn chạy mô hình danh định như cũ. Cách này chính xác nhất, nhưng mọi chương trình đều phải đi qua phần mềm lọc.
- **Nạp một phần tham số vào bộ điều khiển:** chỉ hiệu chuẩn lệch điểm không của 4 khớp, cộng 6 tham số hệ đế và 6 tham số dụng cụ. Kém chính xác hơn, nhưng có thể nhập thẳng vào bộ điều khiển và không phụ thuộc phần mềm.

**4. Kiểm chứng.** Đo một bộ điểm mới, không dùng lại bộ điểm đã dùng để hiệu chuẩn, rồi so sai số trước và sau hiệu chuẩn. Thống kê thường có:
- sai số trung bình, độ lệch chuẩn, sai số lớn nhất, và trung bình cộng 3 lần độ lệch chuẩn;
- **sai số vị trí:** robot đến một điểm so với hệ tọa độ tham chiếu lệch bao nhiêu;
- **sai số khoảng cách:** khoảng cách giữa từng cặp điểm do robot tính, so với khoảng cách thiết bị đo đo được.

### Chọn cách mô tả tham số
- **Trục khớp song song:** DH chuẩn bị suy biến khi hai trục khớp liên tiếp song song. Khi đó một hiệu chỉnh góc rất nhỏ cũng có thể cần một thay đổi rất lớn ở tham số d. UR nêu chính điều này để giải thích vì sao các giá trị `delta_d` trong bộ tham số của robot UR lại lớn. Đây là lý do cách mô tả PoE thuận lợi hơn cho bài toán nhận dạng tham số (chương 2).
- **Vì sao chỉ có 4 khớp:**
  - Lệch điểm không của khớp 1 không phân biệt được với một phép quay hệ đế quanh trục khớp 1.
  - Lệch điểm không của khớp 6 không phân biệt được với một phép quay hệ dụng cụ quanh trục khớp 6.

  Vì vậy, khi đã tính 6 tham số cho hệ đế và 6 cho dụng cụ, chỉ còn lệch điểm không của khớp 2–5 là xác định riêng được. RoboDK lưu ý rằng muốn khôi phục điểm không của trục 1 và 6 thì phải dựa vào phép đo ngoài: hệ tọa độ đế cho trục 1, tham chiếu TCP cho trục 6.

### Mức cải thiện
- **Theo Wikipedia:** hiệu chuẩn động học đưa sai số định vị xuống dưới 1 mm trong đa số trường hợp.
- **Theo RoboDK:** độ chính xác cải thiện từ 2 đến 10 lần. Với hệ thống của RoboDK, độ chính xác có thể đạt đến 0,050 mm với robot nhỏ và 0,150 mm với robot cỡ trung, tùy mẫu robot và cách bố trí đo.
- **Hiệu chuẩn cả cell:** ngoài robot, hiệu chuẩn dụng cụ và phôi cũng giúp giảm sai lệch tổng thể.

## Ví dụ trên máy thực tế
Xét lại tay máy phẳng 2 khâu ở chương 2, với L1 = 400 mm và L2 = 300 mm. Giả sử khớp 1 có lệch điểm không δ chưa biết, và mọi tham số khác đều đúng.

Robot được lệnh đến θ = (30°, 60°):
- Mô hình danh định tính ra (346,41; 500,00) mm.
- Thiết bị đo cho (343,79; 501,81) mm.
- Sai lệch đo được: Δp = (−2,62; 1,81) mm, dài khoảng 3,2 mm.

Với δ nhỏ, sai lệch xấp xỉ bằng cột Jacobian của khớp 1 nhân với δ (chương 4). Cột Jacobian của khớp 1 là đạo hàm vị trí theo θ1, bằng (−y, x):

```
J₁ = (−500,0; 346,4) mm/rad
Δp ≈ J₁ · δ
```

Giải theo bình phương tối thiểu với một phép đo:

```
δ = (J₁ · Δp) / |J₁|²
  = (−500,0 × (−2,62) + 346,4 × 1,81) / (500,0² + 346,4²)
  ≈ 1937 / 369 993 ≈ 0,00524 rad ≈ 0,30°
```

Sửa điểm không của khớp 1 đi 0,30° là sai lệch 3,2 mm biến mất.

Thực tế có hàng chục tham số cùng lúc và mọi phép đo đều có nhiễu. Vì vậy cần hàng chục phép đo rải khắp vùng làm việc, và phải giải lặp vì quan hệ giữa sai lệch và tham số là phi tuyến.

## Lưu ý theo hãng
- **ABB:** tài liệu lệnh `MToolTCPCalib` có nhắc trường hợp robot dùng tùy chọn absolute accuracy: khi đó phải khai báo tải và trọng tâm dụng cụ trước khi hiệu chuẩn TCP.
- **Universal Robots:** UR công bố bảng tham số DH cho từng mẫu robot. Trang này có mục giải thích vì sao các giá trị `delta_d` có thể rất lớn: DH chuẩn bị suy biến khi mô tả các khớp song song.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
