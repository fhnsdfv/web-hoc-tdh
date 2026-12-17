Khóa N4 nâng vision lên các bài toán khó: dẫn đường cho robot qua hiệu chuẩn tay – mắt, đo 3D bằng tam giác laser, ánh sáng cấu trúc, stereo, ToF, đo chính xác với ống telecentric, kiểm bề mặt liên tục bằng camera line-scan, và dùng deep learning khi thuật toán truyền thống bó tay.

## Mạch kiến thức của khóa
| Chương | Trả lời câu hỏi | Công cụ chính |
|---|---|---|
| 1. Vision dẫn robot | Đổi kết quả vision sang tọa độ robot thế nào? | Eye-to-hand, eye-in-hand, AX = XB, quy trình hiệu chuẩn |
| 2. 3D vision | Đo hình dạng 3D bằng gì? | Tam giác laser, ánh sáng cấu trúc, stereo, ToF, đám mây điểm |
| 3. Telecentric | Đo kích thước không phụ thuộc độ cao thế nào? | Phóng đại không đổi, bi-telecentric, đèn nền |
| 4. Line-scan | Kiểm vật chạy liên tục, khổ rộng thế nào? | Tần số dòng, encoder, Frequency Converter |
| 5. Deep learning | Khi nào và triển khai ra sao? | Khác biệt đơn giản, CNN, phát hiện bất thường, quy trình |

Mấy mối nối quan trọng giữa các chương:
- **Hiệu chuẩn camera** (khóa T5) là nền của hiệu chuẩn tay – mắt (chương 1) và đo 3D (chương 2).
- **Đồng bộ encoder** dùng cho cả tam giác laser (chương 2) và line-scan (chương 4).
- **Ảnh tốt vẫn là nền tảng**: chiếu sáng, telecentric (chương 3) quyết định cả thuật toán truyền thống lẫn deep learning (chương 5).

## Bài tập tổng hợp
Cell robot gắp chi tiết đúc nhôm xếp lộn xộn trong thùng, đặt vào trạm đo đường kính lỗ ±0,02 mm, rồi kiểm vết nứt bề mặt đúc trước khi xếp ra.
1. **Robot (chương 1):** camera đặt đâu cho bước gắp? Cần hiệu chuẩn gì?
2. **3D (chương 2):** chọn công nghệ 3D cho gắp trong thùng; vì sao?
3. **Đo (chương 3):** cấu hình camera, ống kính, chiếu sáng cho trạm đo.
4. **Kiểm nứt (chương 5):** truyền thống hay deep learning? Kế hoạch dữ liệu?
5. Nếu chi tiết chạy liên tục trên băng tải khổ rộng thay vì robot đặt từng cái, đổi gì (chương 4)?

<details><summary>Gợi ý</summary>
1. Camera 3D cố định trên thùng (robot ra khỏi vùng nhìn khi chụp); hiệu chuẩn camera – đế robot (tay – mắt dạng camera cố định), kiểm bằng TCP chạm điểm.<br>2. Ánh sáng cấu trúc: vật đứng yên trong thùng, cần chi tiết để so khớp mô hình 3D.<br>3. Telecentric + đèn nền đơn sắc, tìm cạnh dưới pixel, hiệu chuẩn bằng mẫu chuẩn.<br>4. Bề mặt đúc có vân tự nhiên → deep learning; giai đoạn đầu học từ hàng tốt (bất thường), lưu ảnh bị loại để QC gán nhãn, sau đó phân loại có giám sát.<br>5. Dùng camera line-scan đồng bộ encoder cho kiểm bề mặt; tam giác laser cho kiểm 3D trên băng tải.
</details>

## Học tiếp
- **N3 Robot nâng cao:** động học, quỹ đạo, hiệu chuẩn robot (ảnh hưởng độ chính xác khi robot đi theo vision).
- **N5 Hệ thống và an toàn máy:** đưa kết quả vision lên MES, an toàn cell robot.
