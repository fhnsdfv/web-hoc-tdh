---
title: "Quy tắc viết code và phát hành thư viện"
sources: [plcopen-coding-guidelines, plcopen-compliant-libraries, codesys-libraries, omron-w504-sysmac-studio]
terms: [naming-convention, library, namespace, function-block, global-variable, error-code]
verified: false
---

## Mục tiêu bài học
- Biết cấu trúc bộ quy tắc viết code của PLCopen và cách chọn quy tắc cho nhóm.
- Áp dụng các quy tắc đặt tên, chú thích và lập trình quan trọng nhất.
- Đóng gói FB thành thư viện, đặt namespace, phiên bản và phát hành trên CODESYS và Omron Sysmac Studio.

## Lý thuyết

### Bộ quy tắc viết code của PLCopen
Tài liệu "PLCopen Coding Guidelines" (bản 1.0, 2016) gom các quy tắc thành năm nhóm:

| Nhóm | Nội dung | Ví dụ |
|---|---|---|
| N | Đặt tên (naming) | N1: không dùng địa chỉ vật lý |
| C | Chú thích (comments) | C1: chú thích nói ý định của code |
| CP | Cách lập trình (coding practice) | CP7: kiểm tra lỗi trả về |
| L | Theo từng ngôn ngữ (languages) | L5: trong LD, sau cuộn dây không đặt tiếp điểm |
| E | Phần mở rộng (extensions) | E1: không cấp phát bộ nhớ động |

Mỗi quy tắc có mức quan trọng **Cao, Trung bình, Thấp**, và được viết theo cùng một mẫu: định danh, mức quan trọng, ngôn ngữ áp dụng, tài liệu tham chiếu, mô tả, hướng dẫn, lý do, ngoại lệ, ví dụ.

Nhiều quy tắc bắt đầu bằng chữ **"Define…"** (quy định…), ví dụ N4 "quy định cách viết hoa", N6 "quy định độ dài tên chấp nhận được", L11 "quy định độ dài dòng tối đa". Các quy tắc này không đưa ra con số cố định: mỗi nhóm lập trình phải tự chọn và ghi lại quy ước của mình.

### Các quy tắc nên áp dụng trước
Chọn lọc từ bộ quy tắc, mức quan trọng theo PLCopen:

| Quy tắc | Nội dung | Mức |
|---|---|---|
| N4 | Quy định cách viết hoa | Cao |
| N5 | Tên cục bộ không được che tên toàn cục | Cao |
| C1 | Chú thích phải nói ý định của code | Cao |
| C2 | Mọi phần tử đều có chú thích | Cao |
| CP3 | Mọi biến được khởi tạo trước khi dùng | Cao |
| CP7 | Thông tin lỗi trả về phải được kiểm tra | Cao |
| CP8 | Không so sánh bằng hay khác giữa hai số thực | Cao |
| CP9 | Giới hạn độ phức tạp của POU | Cao |
| CP13 | POU không được tự gọi chính nó, trực tiếp hay gián tiếp | Cao |
| CP14 | POU chỉ có một điểm thoát | Cao |
| CP20 | Mỗi instance FB chỉ nên gọi một lần mỗi chu kỳ | Trung bình |
| CP25 | Đổi kiểu dữ liệu phải viết rõ | Trung bình |
| E1 | Không cấp phát bộ nhớ động | Cao |
| E2 | Không dùng phép tính số học trên con trỏ | Cao |

Về CP9, PLCopen không ép một thước đo duy nhất. Có thể đếm số dòng hay số lệnh của POU, hoặc dùng các thước đo như McCabe, Elshof, Prater. Mỗi thước đo có ưu nhược riêng; điều quan trọng là đo và đặt giới hạn trên. POU vượt giới hạn thì tách nhỏ.

### Quy ước đặt tên trong thư viện mẫu
Tài liệu về thư viện tuân thủ PLCopen dùng quy ước sau, phù hợp với bộ quy tắc viết code:
- **UPPER_SNAKE_CASE** cho hằng số, kiểu dữ liệu do người dùng định nghĩa và từ khóa: `ERROR`, `NO_ERROR`, `BOOL`, `END_TYPE`.
- **UpperCamelCase** cho mọi tên nhiều từ khác: `HandleDoneState`, `CyclicAction`.
- **Tiền tố kiểu** cho biến: `xError` (BOOL), `eErrorID` (enum), `udiTimeOut` (UDINT). Khi nói trong văn bản thì có thể bỏ tiền tố: `Error`, `ErrorID`.
- Dùng cùng một kiểu viết hoa cho mọi chỗ dùng một tên, kể cả khi trình biên dịch không phân biệt hoa thường.

Theo quy tắc N2, tiền tố kiểu là tùy chọn; nếu dùng thì phải quy định rõ và dùng thống nhất.

### Thiết kế một thư viện FB
Gom lại những gì đã học trong chương:
1. **Namespace riêng** cho thư viện; namespace cũng là miền lỗi (bài 3).
2. **Mỗi FB theo một mô hình hành vi**: theo sườn hoặc theo mức (bài 2, bài 3).
3. **Không phụ thuộc biến toàn cục**: mọi dữ liệu đi qua tham số (quy tắc CP6, bài 1).
4. **Chỉ công khai những gì người dùng cần**: trong CODESYS, phần dùng nội bộ để `INTERNAL` hoặc `PRIVATE` (bài 2 chương 1).
5. **Tài liệu cho từng FB**: biến vào, biến ra, mô hình hành vi, bảng mã lỗi.

![Vòng đời một thư viện: tạo, phát hành có phiên bản, dự án tham chiếu](../images/n1-phat-hanh-thu-vien.svg)

### Phát hành và quản lý phiên bản thư viện
Một thư viện được nhiều dự án dùng chung, nên mỗi lần sửa phải được kiểm soát. Cách làm gợi ý:
- **Mỗi lần phát hành có một số phiên bản**, kèm ghi chú thay đổi.
- **Không sửa interface đã phát hành** (tên, biến vào, biến ra, method), vì mọi chương trình đang dùng phải sửa theo (bài 3 chương 1). Muốn thêm chức năng thì thêm FB hay method mới.
- **Thử thư viện trên một dự án mẫu** trước khi phát hành.
- **Dự án ghi rõ dùng phiên bản thư viện nào**, để khi mở lại sau vài năm vẫn biên dịch được đúng như lúc giao máy.

Chương 5 nói thêm về quản lý phiên bản bằng Git.

## Ví dụ trên máy thực tế
Nhóm lập trình gom các FB của chương này (`FB_Cylinder`, `FB_ConveyorVfd`, `FB_CylExtend`, `FB_ScaleAi`) thành thư viện dùng chung cho các máy của công ty:

| Việc | Quyết định |
|---|---|
| Namespace | `MachLib` |
| Kiểu mã lỗi | `MachLib.ERROR`: `NO_ERROR = 0`, `TIME_OUT = 1`, các lỗi khác từ 2 |
| Mô hình hành vi | Thao tác một lần (đẩy xi lanh) theo sườn; giám sát, đổi giá trị analog theo mức |
| Đặt tên | Tiền tố kiểu cho biến, UpperCamelCase cho tên nhiều từ, kiểu dữ liệu viết UPPER_SNAKE_CASE |
| Phiên bản | Phát hành bản 1.0.0; sửa lỗi không đổi interface thì tăng số cuối, thêm FB mới thì tăng số giữa |
| Dự án máy | Tham chiếu đúng bản `MachLib` 1.0.0, không chép code FB vào dự án |

Khi máy thứ ba cần băng tải đảo chiều, nhóm thêm `FB_ConveyorRev` vào thư viện và phát hành bản 1.1.0. Hai máy cũ vẫn dùng bản 1.0.0 và không bị ảnh hưởng cho tới khi chủ động nâng cấp.

## Lưu ý theo hãng
- **CODESYS:**
  - Thư viện có thể chứa POU, interface cùng method, kiểu dữ liệu, biến toàn cục, hằng số, danh sách tham số, danh sách văn bản, hình ảnh, màn hình visualization, file ngoài (ví dụ tài liệu) và bảng cam.
  - Thư viện phải được cài vào hệ thống qua hộp thoại *Library Repository* trước, rồi thêm vào dự án qua *Library Manager*.
  - Khi chèn FB với tiền tố namespace, khai báo có dạng `iCounter1 : Standard.CTUD;`.
- **Omron Sysmac Studio (manual W504):**
  - **Namespace** dùng cho kiểu dữ liệu, function và FB, viết dạng `Device_A\Read_recipe`, lồng tối đa ba cấp. Từ bản 1.14 không tạo được namespace bắt đầu bằng `OmronLib`. Omron khuyên dùng namespace cho đối tượng thư viện để tránh trùng tên.
  - **Tạo thư viện:** tạo dự án loại *Library Project*, viết chương trình, function, FB và kiểu dữ liệu như bình thường.
  - **Cài đặt thư viện** (*Project → Library → Library Setting*): Name, Version, Author, Comment, Company, *Disable source display* (ẩn mã nguồn khi dùng lại), *Attached files* (đính kèm file), và có gộp các thư viện mà thư viện này tham chiếu hay không.
  - **Chọn phần tử:** cột *Include* chọn phần tử đưa vào thư viện; cột *Publish* chọn function, FB được hiện trong Toolbox của dự án dùng thư viện.
  - **Tạo file:** *Library → Create Library*. Mỗi file thư viện có một ID duy nhất, tự sinh để so sánh thư viện.
  - **Dùng thư viện:** *Library → Show References* rồi *Create Reference*. Có tùy chọn báo khi ID thư viện trong dự án khác với ID của file thư viện tham chiếu, giúp phát hiện dự án đang dùng bản thư viện khác.
  - Nếu thư viện tạo trên Sysmac Studio từ 1.14 trở lên mà cần dùng trên bản 1.13 trở xuống, phải chọn *Publish* cho mọi phần tử của thư viện.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
