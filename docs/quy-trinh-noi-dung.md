# Quy trình soạn nội dung

## Nguyên tắc
- **Nhiều nguồn:** mỗi khóa dùng ít nhất **5 nguồn**, thuộc ít nhất **3 loại**. Mỗi bài đã viết dựa trên ít nhất **2 nguồn**.
- **Không bịa:** số liệu, thông số, tên lệnh phải khớp ít nhất 2 nguồn hoặc lấy từ manual/tiêu chuẩn gốc. Nếu các nguồn mâu thuẫn nhau thì ghi rõ trong bài.
- **Bản quyền:**
  - Nguồn có giấy phép CC BY (như sách của Tony Kuphaldt) được dịch hoặc chuyển thể, nhưng phải ghi nguồn.
  - Nguồn khác chỉ dùng để tham khảo: viết lại bằng lời mình, không chép nguyên văn, không lấy hình.
- **Duyệt:** bài mới luôn để `verified: false`, app hiện nhãn "Chưa kiểm". Anh đọc và duyệt xong mới đổi thành `true`.

## Loại nguồn (`type` trong `content/sources.json`)
| `type` | Gồm |
|---|---|
| `sach` | Sách, giáo trình xuất bản hoặc giáo trình mở |
| `bai-giang` | Bài giảng, giáo trình của trường đại học, cao đẳng |
| `khoa-hoc` | Khóa học trực tuyến (Coursera, FutureLearn, e-learning của hãng…) |
| `manual` | Manual, datasheet, trang hướng dẫn kỹ thuật chính thức của hãng |
| `tieu-chuan` | Tiêu chuẩn (IEC, ISO…) và tài liệu của hiệp hội (PLCopen, ODVA…) |
| `bai-viet` | Bài viết, blog, diễn đàn, trang tổng hợp |

Mỗi nguồn có `id`, `title`, `type`. Các trường không bắt buộc:
- `author`
- `url`
- `lang` (`vi`, `en`, `zh`)
- `license`
- `note`

## Thứ tự soạn
Khóa hay bài nào cũng **hỏi anh trước**: anh chỉ định khóa hoặc bài nào thì làm khóa hoặc bài đó.

## Trạng thái khóa (`status` trong `course.json`)
| `status` | Nghĩa | Điều kiện script kiểm tra |
|---|---|---|
| `chua-lam` | Chưa làm: mới có giới thiệu, mục tiêu, kết quả | Chưa có chương và bài |
| `de-cuong` | Đã có đề cương | Có ít nhất 1 chương, có `coverage.md`, khóa có ≥ 5 nguồn thuộc ≥ 3 loại, có `hours` |
| `dang-viet` | Đang viết bài | Như `de-cuong` |
| `cho-duyet` | Viết xong, chờ anh duyệt | Mọi bài đã có nội dung; chương nào cũng có `tom-tat.md`; khóa có `tong-ket.md` |
| `da-duyet` | Anh đã duyệt hết | Như `cho-duyet`, thêm mọi bài `verified: true` |

## Các bước soạn một khóa
1. **Thu thập:** gom mục lục/đề cương của mọi nguồn liên quan đến khóa; nguồn mới thì thêm vào `content/sources.json`.
2. **Gộp đề cương:** gộp các chủ đề, bỏ chủ đề trùng, xếp từ cơ bản đến nâng cao thành chương và bài.
3. **Ma trận phủ nội dung:** lập `coverage.md` (chủ đề × nguồn) theo mẫu `templates/coverage.md`. Chủ đề nào có trong nguồn uy tín mà đề cương còn thiếu thì bổ sung, hoặc ghi lý do bỏ.
4. **Tạo khung khóa:** gồm `course.json`, thư mục chương và file bài trống (chỉ có frontmatter). Đây chính là đề cương để anh duyệt.
5. **Viết bài:** theo mẫu `templates/bai-hoc.md`, đối chiếu chéo giữa các nguồn.
6. **Tóm tắt:** cuối mỗi chương viết `tom-tat.md`; cuối khóa viết `tong-ket.md`.
7. **Kiểm tra:** chạy `npm run validate` không lỗi thì mở PR.

## Các trường trong `course.json`
| Trường | Ý nghĩa |
|---|---|
| `code` | Mã khóa, trùng với đầu tên thư mục (`c3`) |
| `title` | Tên khóa |
| `level` | Cấp: 1 cơ bản, 2 trung cấp, 3 nâng cao (khớp thư mục cha) |
| `status` | Trạng thái khóa (xem bảng ở trên) |
| `overview` | Giới thiệu tổng quát |
| `objectives` | Mục tiêu: khóa dạy những kiến thức gì |
| `outcomes` | Kết quả đạt được: học xong làm hoặc giải thích được gì |
| `prerequisites` | Mã các khóa cần học trước |
| `hours` | Thời lượng ước tính (giờ); bắt buộc từ `de-cuong` |
| `sources` | Id nguồn của cả khóa; từ `de-cuong` phải có ≥ 5 nguồn thuộc ≥ 3 loại |
| `chapters` | Danh sách chương: `dir` (tên thư mục) và `title`; có từ `de-cuong` |

## Quy tắc khác script kiểm tra
- Bài chỉ có frontmatter (phần thân rỗng hoặc chỉ có chú thích `<!-- -->`) được tính là **chưa viết**.
- Frontmatter bài chỉ có `title`, `verified`, `sources`, `terms`.
- Slug bài (phần tên file sau số thứ tự) không được trùng trong một khóa, vì đường dẫn web dùng slug này.
- Ảnh phải là file trong `images/` của khóa, ghi bằng đường dẫn tương đối (`../images/ten-hinh.svg`); không dùng ảnh từ web.

## Cấu trúc một bài
1. Mục tiêu bài học.
2. Lý thuyết, có hình minh họa SVG tự vẽ, để trong `images/` của khóa.
3. Ví dụ trên máy thực tế.
4. Lưu ý theo hãng (Omron, Inovance…); bỏ mục này nếu không liên quan.
5. Từ vựng và nguồn: **app tự sinh** từ `terms` và `sources` trong frontmatter, không viết tay.

## Từ vựng dùng chung (`content/glossary.json`)
- Mỗi từ có `id` (tiếng Anh, chữ thường, nối bằng gạch ngang), `vi`, `en`, `zh`, `pinyin`.
- Pinyin viết bằng dấu thanh (`kòngzhìqì`), không dùng số (`kong4zhi4qi4`).
- Từ mới phải thêm vào đây trước, rồi mới dùng `id` của nó trong bài.

## Checklist duyệt bài (dành cho anh)
- [ ] Nội dung đúng, dễ hiểu, đi từ dễ đến khó
- [ ] Ý quan trọng nào cũng có nguồn; thông số khớp với nguồn
- [ ] Ví dụ sát với máy thực tế
- [ ] Hán tự và pinyin đúng
- [ ] Duyệt xong thì đổi `verified: true`
