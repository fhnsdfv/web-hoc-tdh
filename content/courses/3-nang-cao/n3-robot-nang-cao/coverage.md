# Ma trận phủ nội dung – N3 Robot nâng cao

Nguồn dùng cho khóa (id trong `content/sources.json`):
- **S1** `lynch-park-modern-robotics`
- **S2** `craig-intro-robotics`
- **S3** `modern-robotics-coursera`
- **S4** `ur-what-is-singularity`
- **S5** `beckhoff-tf5240-singularities`
- **S6** `robodk-getting-started`
- **S7** `robodk-robot-calibration`
- **S8** `iso-9283`
- **S9** `csdn-dh-zh`

Dấu ✓ lấy theo mục lục hoặc nội dung trang nguồn em đã mở được khi lập đề cương.

| Chủ đề | S1 | S2 | S3 | S4 | S5 | S6 | S7 | S8 | S9 | Bài trong đề cương | Ghi chú |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Hệ tọa độ và tư thế (vị trí và hướng) | ✓ | ✓ | ✓ |  |  | ✓ |  |  |  | `01-bieu-dien-vi-tri-va-huong/01-he-toa-do-va-tu-the` |  |
| Ma trận quay và các cách biểu diễn hướng | ✓ | ✓ | ✓ |  |  |  |  |  |  | `01-bieu-dien-vi-tri-va-huong/02-ma-tran-quay-va-cach-bieu-dien-huong` | Cần manual ABB, FANUC, KUKA để đối chiếu cách ghi hướng |
| Ma trận biến đổi thuần nhất | ✓ | ✓ | ✓ |  |  |  |  |  |  | `01-bieu-dien-vi-tri-va-huong/03-ma-tran-bien-doi-thuan-nhat` |  |
| Khâu, khớp, bậc tự do và không gian làm việc | ✓ |  | ✓ | ✓ |  |  |  |  |  | `02-dong-hoc-thuan/01-khau-khop-va-bac-tu-do` |  |
| Quy ước Denavit–Hartenberg (DH chuẩn và DH cải tiến) | ✓ | ✓ |  |  |  |  |  |  | ✓ | `02-dong-hoc-thuan/02-quy-uoc-denavit-hartenberg` |  |
| Động học thuận robot 6 trục bằng bảng DH | ✓ | ✓ | ✓ |  |  |  |  |  | ✓ | `02-dong-hoc-thuan/03-dong-hoc-thuan-robot-6-truc` |  |
| Tích các hàm mũ (PoE): cách biểu diễn hiện đại | ✓ |  | ✓ |  |  |  |  |  |  | `02-dong-hoc-thuan/04-tich-cac-ham-mu-poe` |  |
| Bài toán động học nghịch: số nghiệm và cấu hình robot | ✓ | ✓ |  |  |  |  |  |  |  | `03-dong-hoc-nghich/01-so-nghiem-va-cau-hinh-robot` | Cần manual hãng về cách ghi cấu hình robot |
| Giải hình học cho tay máy phẳng 2 khâu | ✓ | ✓ |  |  |  |  |  |  |  | `03-dong-hoc-nghich/02-giai-hinh-hoc-tay-may-phang` |  |
| Robot 6 trục có cổ tay cầu: tách bài toán vị trí và hướng | ✓ | ✓ |  |  |  |  |  |  |  | `03-dong-hoc-nghich/03-tach-co-tay-cau` |  |
| Phương pháp số Newton–Raphson | ✓ |  | ✓ |  |  |  |  |  |  | `03-dong-hoc-nghich/04-phuong-phap-so-newton-raphson` |  |
| Ma trận Jacobian: vận tốc và lực | ✓ | ✓ | ✓ |  |  |  |  |  |  | `04-jacobian-va-diem-ky-di/01-ma-tran-jacobian` |  |
| Điểm kỳ dị và 3 loại điểm kỳ dị của robot 6 trục | ✓ |  |  | ✓ | ✓ |  |  |  |  | `04-jacobian-va-diem-ky-di/02-ba-loai-diem-ky-di` |  |
| Tránh và xử lý điểm kỳ dị khi lập trình |  |  |  | ✓ |  |  |  |  |  | `04-jacobian-va-diem-ky-di/03-xu-ly-diem-ky-di` | Mới có 1 nguồn; cần thêm manual hãng trước khi viết |
| Đường đi và quỹ đạo; không gian khớp và không gian Đề-các | ✓ | ✓ | ✓ |  |  |  |  |  |  | `05-quy-hoach-quy-dao/01-duong-di-va-quy-dao` |  |
| Quy luật thời gian: đa thức bậc 3, bậc 5, hình thang, chữ S | ✓ | ✓ | ✓ |  |  |  |  |  |  | `05-quy-hoach-quy-dao/02-quy-luat-thoi-gian` |  |
| Nội suy đường thẳng và cung tròn | ✓ | ✓ |  | ✓ |  |  |  |  |  | `05-quy-hoach-quy-dao/03-noi-suy-thang-va-cung-tron` | Lệnh nội suy cung tròn cần manual hãng |
| Điểm trung gian và vùng bo (blending) | ✓ | ✓ |  |  |  |  |  |  |  | `05-quy-hoach-quy-dao/04-diem-trung-gian-va-vung-bo` | Cách ghi vùng bo cần manual hãng |
| Lập trình offline so với dạy điểm trực tiếp |  | ✓ |  |  |  | ✓ |  |  |  | `06-lap-trinh-offline/01-lap-trinh-offline-va-day-diem` |  |
| Quy trình lập trình offline và post-processor |  | ✓ |  |  |  | ✓ |  |  |  | `06-lap-trinh-offline/02-quy-trinh-va-post-processor` |  |
| Kiểm tra trong mô phỏng: tầm với, va chạm, thời gian chu kỳ |  | ✓ |  |  |  | ✓ |  |  |  | `06-lap-trinh-offline/03-kiem-tra-trong-mo-phong` |  |
| Nguồn sai số, độ chính xác tuyệt đối và độ lặp lại |  |  |  |  |  |  | ✓ | ✓ |  | `07-hieu-chuan-robot/01-nguon-sai-so-va-do-chinh-xac` |  |
| Toán học của hiệu chuẩn TCP và hệ tọa độ phôi |  |  |  |  |  | ✓ | ✓ |  |  | `07-hieu-chuan-robot/02-hieu-chuan-tcp-va-he-toa-do-phoi` |  |
| Hiệu chuẩn mô hình động học (laser tracker, CMM) |  |  |  |  |  |  | ✓ |  |  | `07-hieu-chuan-robot/03-hieu-chuan-mo-hinh-dong-hoc` | Mới có 1 nguồn; cần thêm sách hoặc manual hãng |
| Hiệu chuẩn điểm không (mastering) sau va chạm, thay motor |  |  |  |  |  |  | ✓ |  |  | `07-hieu-chuan-robot/04-hieu-chuan-diem-khong` | Mới có 1 nguồn; cần manual FANUC, ABB, KUKA |

## Kết luận
- **Bổ sung so với mục tiêu ban đầu:** tích các hàm mũ (PoE, cách S1 và S3 dùng làm chính), phương pháp số Newton–Raphson, kiểm tra trong mô phỏng, hiệu chuẩn điểm không (mastering).
- **Có trong nguồn nhưng chưa đưa vào** (ngoài mục tiêu đã duyệt, anh quyết có thêm hay không):
  - Động lực học tay máy (S1 chương 8, S2): liên quan khai báo tải trọng (payload).
  - Động học chuỗi kín, robot song song như delta (S1 chương 7): hay gặp ở máy gắp–đặt.
  - Quy hoạch chuyển động tránh vật cản (S1 chương 10).
  - Điều khiển robot, điều khiển lực (S1 chương 11, S2).
- **Còn thiếu nguồn trước khi viết:** các bài có ghi chú ở bảng trên; phần riêng của hãng phải đối chiếu manual chính hãng.
- **Nguồn không dùng được:** QUT Robot Academy và khóa FutureLearn "Making Robots Move" chặn truy cập tự động (lỗi 403). Chưa tìm được giáo trình tiếng Việt mở được trực tuyến.
