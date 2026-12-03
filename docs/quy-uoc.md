# Quy ước

## Đặt tên thư mục và file nội dung
- Chữ thường, không dấu, nối bằng gạch ngang: `chu-ky-quet`.
- Có số thứ tự 2 chữ số ở đầu để GitHub hiển thị đúng thứ tự học: `01-`, `02-`…
- Cấp học là thư mục cha: `1-co-ban/`, `2-trung-cap/`, `3-nang-cao/`.
- Thư mục khóa bắt đầu bằng mã khóa:
  - Cơ bản: `c1-…` đến `c5-…`
  - Trung cấp: `t1-…` đến `t6-…`
  - Nâng cao: `n1-…` đến `n5-…`
- Ví dụ đường dẫn một bài:
  `content/courses/1-co-ban/c3-plc-co-ban/02-chu-ky-quet/01-chu-ky-quet-la-gi.md`
- File đặc biệt:
  - Trong thư mục khóa: `course.json`, `coverage.md`, `tong-ket.md`.
  - Trong thư mục chương: `tom-tat.md`.
  - Hình để trong `images/` của khóa.
- `id` của nguồn và của từ vựng: chữ thường, nối bằng gạch ngang (`kuphaldt-lia`, `scan-cycle`).

## Ngôn ngữ
- Tên biến, hàm và file code (`src/`, `scripts/`, `tests/`): tiếng Anh.
- Chú thích trong code, thông báo lỗi, nội dung, tài liệu, commit, PR: tiếng Việt.

## Commit
Dạng `<loại>(<phạm vi>): <mô tả ngắn>`, mỗi commit một việc.

| Loại | Dùng khi |
|---|---|
| `content` | Thêm/sửa nội dung trong `content/`; phạm vi là mã khóa. Ví dụ: `content(c3): thêm bài chu kỳ quét` |
| `feat` | Thêm tính năng. Ví dụ: `feat(app): trang khóa học` |
| `fix` | Sửa lỗi |
| `docs` | Sửa tài liệu, README |
| `test` | Thêm/sửa test |
| `ci` | Sửa CI |
| `chore` | Cấu hình, thư viện, việc lặt vặt |

## Nhánh, PR, tag
- **Nhánh:** `phan-<số>/<mô-tả>`, ví dụ `phan-3/c3-plc-co-ban`. Không push thẳng vào `main`.
- **PR:** một phần là một PR, tiêu đề `Phần <số>: <mô tả>`, điền đủ checklist trong mẫu.
- **Tag** sau khi merge: `v0.<số phần>-<mô-tả>`, ví dụ `v0.3-c3`.
