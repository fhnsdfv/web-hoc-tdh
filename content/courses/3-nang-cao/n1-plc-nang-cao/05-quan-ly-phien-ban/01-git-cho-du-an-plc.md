---
title: "Git cho dự án PLC"
sources: [pro-git, beckhoff-tc3-sourcecontrol, omron-w589-version-control]
terms: [version-control, repository, commit, branch]
verified: false
---

## Mục tiêu bài học
- Hiểu vì sao dự án PLC cần quản lý phiên bản và Git làm việc này thế nào.
- Biết những file nào của dự án nên và không nên đưa vào Git.
- Nắm các cài đặt cần thiết trên TwinCAT 3 và Sysmac Studio.

## Lý thuyết

### Vì sao cần quản lý phiên bản
Cách quen thuộc là lưu nhiều bản dự án theo ngày: `May_A_2024-05-03.smc2`, `May_A_final_sua2.smc2`… Cách này nhanh chóng rối:
- không biết bản nào đang chạy trên máy;
- không biết ai đã sửa gì, vì sao;
- hai người sửa cùng lúc thì phải gộp bằng tay.

Omron nêu đúng các vấn đề này khi giới thiệu chức năng quản lý phiên bản của Sysmac Studio (manual W589):
- chương trình ngày càng lớn nên khó quản lý mã nguồn;
- máy có nhiều biến thể nên khó quản lý thay đổi;
- nhiều người cùng phát triển nên càng phức tạp.

Chức năng này ghi lại **"ai đã thay đổi cái gì, khi nào"**, cho phép quay về bản cũ, so sánh với bản cũ, và gộp thay đổi của nhiều người.

### Git trong vài khái niệm
Git là hệ quản lý phiên bản phân tán, mã nguồn mở, được dùng rất rộng trong phát triển phần mềm. Sách Pro Git (miễn phí) là tài liệu nhập môn tốt. Các khái niệm cần nắm:

| Khái niệm | Ý nghĩa |
|---|---|
| **Kho (repository)** | Thư mục dự án cùng toàn bộ lịch sử thay đổi |
| **Commit** | Một lần ghi nhận trạng thái các file, kèm người làm, thời điểm và lời mô tả |
| **Nhánh (branch)** | Một dòng phát triển riêng; làm thử trên nhánh không ảnh hưởng nhánh chính |
| **Gộp (merge)** | Đưa thay đổi của một nhánh vào nhánh khác |
| **Kho từ xa (remote)** | Bản kho đặt trên máy chủ để cả nhóm cùng đồng bộ |

Mỗi người có một bản đầy đủ của kho trên máy mình, làm việc và commit tại chỗ, rồi đồng bộ với kho từ xa.

![Kho cục bộ của từng người đồng bộ qua kho từ xa](../images/n1-git-du-an-plc.svg)

### Dự án PLC khác dự án phần mềm thường ở đâu
Git so sánh và gộp file **văn bản** theo từng dòng. Dự án PLC thì:
- **file thường là XML hoặc nhị phân**, gộp theo dòng không có nghĩa, phải dùng công cụ so sánh của hãng;
- **có cấu hình phần cứng** (I/O, mạng, trục) rất khó gộp;
- **có file sinh ra khi biên dịch**, không nên lưu vào kho.

Vì vậy cần làm theo hướng dẫn riêng của từng hãng.

### TwinCAT 3: file nào đưa vào kho
Theo manual TwinCAT 3 Source Control của Beckhoff (bản 1.4.2):

| File | Đưa vào kho | Gộp |
|---|---|---|
| `*.tsproj` (dự án TwinCAT), `*.plcproj` (dự án PLC) | Có | Có, bằng TwinCAT Project Compare Tool |
| `*.TcPOU`, `*.TcDUT`, `*.TcGVL` (POU, kiểu dữ liệu, biến toàn cục) | Có | Có, bằng Compare Tool |
| `*.TcTTO` (task), `*.xti`, `*.TcGTLO` | Có | Có, bằng Compare Tool |
| `*.TcVis`, `*.TcVMO` (visualization) | Có | Hiện chưa hỗ trợ |
| `*.tmc` | Không cần với dự án chỉ có PLC; cần khi dùng kiểu dữ liệu chia sẻ, C++ hay module TcCom | Không cho phép với PLC |
| `*.tpy`, `*.sln`, `*.suo` | Không | – |

Manual có sẵn một file `.gitignore` mẫu cho TwinCAT 3, loại bỏ các file như `*.tpy`, `*.library`, `*.compiled-library`, `*.compileinfo`, `LineIDs.dbg`, các file sao lưu `*.bak`, `*.orig` và thư mục `_Boot`. Đặt file này ở thư mục gốc của dự án ngay từ đầu; Beckhoff ghi rõ các mẫu `.gitignore` có sẵn trên GitHub không đủ cho dự án TwinCAT.

Các cài đặt nên bật:
- **Independent Project File:** lưu từng dự án con, trục NC, thiết bị I/O ra file riêng. Sửa một đối tượng thì chỉ file của nó thay đổi, không phải cả file dự án.
- **LineIDs:** TwinCAT lưu thông tin nối dòng code với mã máy (cần cho breakpoint) ở cuối mỗi POU. Chỉ thêm rồi xóa một dòng trống cũng làm LineIDs đổi, sinh ra thay đổi "giả" khi so sánh. Nên lưu LineIDs ra file riêng (*Separate Line Ids*); từ TwinCAT 3.1.4026 có thể tắt hẳn, đổi lại mọi thay đổi trong POU (kể cả thêm chú thích) đều cần online change.
- **Keep Unrestored Link Info:** giữ thông tin liên kết biến với I/O không khôi phục được, thay vì xóa.

### Sysmac Studio: chức năng quản lý phiên bản
Theo manual W589:
- Sysmac Studio kết hợp với Git và TortoiseGit; cần tùy chọn bản quyền Team Development Option (SYSMAC-TA4…). Với bộ điều khiển, chức năng áp dụng cho unit version 1.16 trở lên.
- **Kho từ xa** có thể là: thư mục chia sẻ trên một máy tính trong mạng, máy chủ Git trong công ty (ví dụ GitBucket, GitLab, Gitblit, Gogs), hoặc dịch vụ trên Internet.
- Dự án có mật khẩu bảo vệ không đưa vào quản lý phiên bản được; phải tắt bảo vệ trước.
- Mọi người trong nhóm phải dùng Sysmac Studio với cùng cài đặt ngôn ngữ.

## Ví dụ trên máy thực tế
Nhóm bắt đầu quản lý dự án máy đóng gói bằng Git trên TwinCAT 3:

| Bước | Làm gì |
|---|---|
| 1 | Tạo kho trên máy chủ Git của công ty |
| 2 | Chép `.gitignore` mẫu của Beckhoff vào thư mục gốc dự án |
| 3 | Bật Independent Project File, chọn Separate Line Ids |
| 4 | Đặt TwinCAT Project Compare Tool làm công cụ so sánh, gộp mặc định |
| 5 | Commit đầu tiên: "Khởi tạo dự án máy đóng gói, bản giao máy 1.0" |
| 6 | Gắn nhãn `v1.0` cho commit đã nạp xuống máy khi giao |

Sáu tháng sau, khách báo máy dừng sai ở một trạng thái. Kỹ sư mở lịch sử: thấy bản đang chạy trên máy là `v1.2`, xem đúng những commit giữa `v1.0` và `v1.2` đã sửa POU nào, ai sửa, vì sao.

Lời mô tả commit nên nói rõ **vì sao** sửa, ví dụ: "Trạm dán nhãn: tăng thời gian chờ cảm biến lên 3 s vì nhãn giấy mới dày hơn". Đó là thứ lịch sử thay đổi không tự ghi lại được.

## Lưu ý theo hãng
- **Beckhoff TwinCAT 3:** không gộp file dự án bằng tay; luôn dùng TwinCAT Project Compare Tool.
- **Omron Sysmac Studio:** dùng Git qua TortoiseGit trong cửa sổ Version Control Projects; cần Team Development Option.
- **CODESYS, Inovance:** các nguồn của khóa chưa có hướng dẫn quản lý phiên bản riêng của hai nền tảng này (trang hướng dẫn Git của một hãng dùng CODESYS không tải được khi soạn bài). Nguyên tắc chung vẫn giữ: chỉ lưu file nguồn, không lưu file sinh ra khi biên dịch, và dùng công cụ so sánh của hãng.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
