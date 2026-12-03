---
title: "Làm việc nhóm, gộp thay đổi và phát hành"
sources: [pro-git, omron-w589-version-control, beckhoff-tc3-sourcecontrol]
terms: [branch, merge, merge-conflict, commit, version-control, library]
verified: false
---

## Mục tiêu bài học
- Tổ chức nhánh cho một nhóm cùng làm một dự án PLC.
- Biết phần nào của dự án PLC gộp được, phần nào không, và cách xử lý xung đột.
- Phát hành và đánh dấu đúng bản chương trình đã nạp xuống máy.

## Lý thuyết

### Làm việc bằng nhánh
Cách tổ chức đơn giản, phù hợp nhóm nhỏ:
- **Nhánh chính** (`main` hoặc `master`) luôn là bản chạy được.
- **Mỗi việc một nhánh**: thêm trạm mới, sửa lỗi, đổi sản phẩm. Làm xong, thử xong mới gộp vào nhánh chính.
- **Gộp thường xuyên**: nhánh càng sống lâu càng dễ xung đột.

Trên Sysmac Studio, các thao tác tạo nhánh, chuyển nhánh, commit, gộp đều làm qua menu TortoiseGit trong cửa sổ Version Control Projects (manual W589).

![Mỗi việc một nhánh, gộp vào nhánh chính và gắn nhãn khi phát hành](../images/n1-git-nhanh-phat-hanh.svg)

### Phần nào gộp được
Gộp được hay không phụ thuộc vào hãng và loại dữ liệu.

**Omron Sysmac Studio** (manual W589):
- Chỉ gộp được dữ liệu trong thư mục **Programming** (chương trình, function, FB…) của bộ điều khiển và thư mục **Page** của HMI.
- Dữ liệu khác trong cây dự án, kể cả **Configurations and Setup** của bộ điều khiển và của HMI, **không gộp được**: khi gộp, nó luôn bị ghi đè bằng nội dung của một trong hai bên.
- Omron khuyên: khi nhiều người cùng làm chương trình, chỉ để một người phụ trách sửa Configurations and Setup. Nếu nhiều người cùng sửa, việc gộp có thể không ra kết quả như ý.

**Beckhoff TwinCAT 3** (manual Source Control):
- Gộp file dự án bằng TwinCAT Project Compare Tool, không gộp bằng tay.
- File dự án (`*.tsproj`, `*.plcproj`) chỉ chứa danh sách đối tượng; nội dung từng POU nằm ở file riêng. Gộp file dự án chỉ thêm, bớt được POU, không gộp được thay đổi bên trong POU.
- Mỗi đối tượng có một GUID. Xóa một đối tượng rồi tạo đối tượng mới cùng tên, cùng nội dung vẫn là một thay đổi.
- Nên đóng dự án trong TwinCAT trước khi lấy bản mới từ kho về.

### Xung đột khi gộp
Xung đột xảy ra khi hai nhánh sửa cùng một chỗ. Git không tự quyết bên nào đúng.

Trên Sysmac Studio:
- Khi có xung đột, phần đó gộp thất bại và **dự án không mở được cho tới khi xử lý xong**.
- Xử lý bằng *Resolve Conflicted by Preferring Ours* (ưu tiên nhánh đang làm) hoặc *Preferring Theirs* (ưu tiên nhánh được gộp vào). Sau đó Sysmac Studio mở hộp thoại so sánh để kiểm tra.

Cách tránh xung đột tốt nhất là chia việc theo module (chương 2): mỗi người phụ trách một trạm, một nhóm FB, ít khi đụng cùng một POU.

### Phát hành
Mỗi lần nạp chương trình xuống máy giao cho khách là một lần phát hành:
1. **Gộp vào nhánh chính** sau khi đã thử (có thể trên máy ảo, chương 4).
2. **Gắn nhãn (tag)** cho đúng commit đó, ví dụ `may-dong-goi-v1.2`.
3. **Ghi chú thay đổi**: sửa gì, vì sao, ảnh hưởng tới vận hành thế nào.
4. **Ghi lại phiên bản thư viện** mà dự án dùng (chương 2), để sau này biên dịch lại đúng như bản đã giao.

Nếu kỹ sư sửa trực tiếp trên máy ở công trình, phải đưa thay đổi đó về kho ngay khi có thể, bằng một commit riêng có mô tả. Nếu không, lần sau ai đó nạp bản trong kho xuống sẽ làm mất bản sửa trên máy.

## Ví dụ trên máy thực tế
Nhóm ba người làm máy đóng gói trên Sysmac Studio:

| Người | Nhánh | Phần sửa |
|---|---|---|
| A (trưởng nhóm) | `cau-hinh` | Configurations and Setup: thêm slave EtherCAT, trục mới |
| B | `tram-cap-phoi` | Chương trình trạm cấp phôi |
| C | `tram-dan-nhan` | Chương trình trạm dán nhãn |

Trình tự:
1. A gộp `cau-hinh` vào nhánh chính trước, vì chỉ A sửa cấu hình nên không có xung đột ở phần không gộp được.
2. B và C lấy nhánh chính mới về nhánh của mình, tiếp tục làm.
3. B gộp trước. C gộp sau và gặp xung đột ở `PRG_Machine`, vì cả hai cùng thêm lời gọi trạm vào đây.
4. Sysmac Studio xử lý xung đột bằng cách ưu tiên một bên cho phần bị xung đột. C chọn *Preferring Ours*, xem lại trong hộp thoại so sánh, thấy dòng gọi trạm của B bị mất nên thêm lại bằng tay rồi commit.
5. Thử trên máy ảo, gộp vào nhánh chính, gắn nhãn `v1.0`, nạp xuống máy.

Bài học: phần chung như `PRG_Machine` nên do một người giữ, hoặc thống nhất trước chỗ thêm code, để xung đột ít và dễ xử lý.

## Lưu ý theo hãng
- **Omron Sysmac Studio:** nhánh và gộp làm qua TortoiseGit; chỉ dữ liệu Programming (bộ điều khiển) và Page (HMI) gộp được. Muốn bật bảo vệ cho dự án đang quản lý phiên bản thì phải xuất dự án ra, nhập lại như dự án thường rồi mới bật được.
- **Beckhoff TwinCAT 3:** dùng TwinCAT Project Compare Tool để so sánh và gộp; chú ý GUID của đối tượng và đóng dự án trước khi lấy bản mới.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
