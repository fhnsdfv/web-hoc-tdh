# Quy ước cho Claude trong repo này

Repo web học lý thuyết tự động hóa dạng khóa học. Đọc trước khi làm:
- Thiết kế: `docs/thiet-ke.md`
- Lộ trình các phần: `docs/lo-trinh.md`
- Quy trình soạn nội dung: `docs/quy-trinh-noi-dung.md`
- Quy ước đặt tên, commit, nhánh: `docs/quy-uoc.md`

## Bắt buộc
- **Làm từng phần một:** mỗi phần một nhánh `phan-<số>/<mô-tả>` và một PR. Không push thẳng vào `main`.
- **Hỏi trước khi soạn nội dung:** đề cương hay bài học đều phải hỏi anh trước. Anh chỉ định khóa hoặc bài nào thì làm khóa hoặc bài đó.
- **Tách nội dung và code:** nội dung chỉ nằm trong `content/`, code nằm trong `src/`, `scripts/`, `tests/`.
- **Nhiều nguồn:** mỗi bài đã viết có ít nhất 2 nguồn; mỗi khóa có ít nhất 5 nguồn, thuộc ít nhất 3 loại. Nguồn khai báo trong `content/sources.json`.
- **Không bịa:** thông số và tên lệnh của hãng phải đối chiếu manual chính hãng. Không chắc thì hỏi lại.
- **Bản quyền:** viết lại bằng lời mình, không chép nguyên văn. Riêng nguồn CC BY được chuyển thể, nhưng vẫn phải ghi nguồn.
- **Duyệt:** bài mới luôn `verified: false`; chỉ đổi thành `true` khi anh đã duyệt.
- **Từ vựng:** dùng chung trong `content/glossary.json`; pinyin viết bằng dấu thanh, không dùng số.
- **Kiểm tra:** chạy `npm run validate`, `npm run typecheck` và `npm test` trước khi commit; sửa giao diện thì chạy thêm `npm run test:e2e`.
- **Web một file:** sửa nội dung hay giao diện thì chạy `npm run build:file` và commit cả `web-hoc-tdh.html` (CI báo lỗi nếu file cũ).
- **Artifact:** hỏi anh trước khi publish.
