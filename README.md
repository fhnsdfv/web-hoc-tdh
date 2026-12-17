# Web học Tự động hóa

Web tự học **lý thuyết** tự động hóa theo dạng **khóa học**, từ cơ bản đến nâng cao: điện công nghiệp, cảm biến, PLC, điều khiển chuyển động, robot công nghiệp, xử lý ảnh, truyền thông, an toàn máy.

- Nội dung tổng hợp từ nhiều nguồn, bài nào cũng ghi nguồn. Bài chưa duyệt có nhãn "Chưa kiểm".
- Bài nào cũng có bảng từ vựng Việt – Anh – Hán tự – pinyin.
- Đọc được offline trên điện thoại (PWA); tính năng này sẽ có ở phần cuối.

## Mở web trên máy tính (không cần cài gì)
1. Tải repo về: `git clone https://github.com/fhnsdfv/web-hoc-tdh.git`, hoặc trên GitHub bấm **Code → Download ZIP** rồi giải nén.
2. Nhấp đúp file **`web-hoc-tdh.html`** ở thư mục gốc. Web mở bằng trình duyệt (Chrome, Edge, Firefox), chạy được cả khi không có mạng.

Khóa hoặc bài chưa có nội dung hiện mờ, không bấm vào được. Tiến độ học lưu trong trình duyệt đang dùng.

## Bản đồ repo
| Thư mục | Chứa gì |
|---|---|
| `content/` | Toàn bộ nội dung: khóa học, bài học, nguồn, từ vựng (không có code) |
| `src/` | Code giao diện (React + TypeScript): `pages/`, `components/`, `lib/`, `styles/` |
| `docs/` | Thiết kế, lộ trình, quy trình soạn nội dung, quy ước |
| `templates/` | Mẫu để copy khi thêm khóa hoặc bài mới |
| `scripts/` | Script kiểm tra nội dung |
| `tests/` | Test: `unit/` (Vitest), `e2e/` (Playwright), `fixtures/` (khóa mẫu để test) |
| `.github/` | CI, mẫu PR, mẫu issue |

## Tiến độ khóa học
| Mã | Khóa học | Cấp | Trạng thái |
|---|---|---|---|
| C1 | Điện công nghiệp cơ bản | Cơ bản | Chờ duyệt |
| C2 | Cảm biến và cơ cấu chấp hành | Cơ bản | Chờ duyệt |
| C3 | PLC cơ bản | Cơ bản | Chờ duyệt |
| C4 | Nhập môn robot công nghiệp | Cơ bản | Chờ duyệt |
| C5 | Nhập môn xử lý ảnh | Cơ bản | Chờ duyệt |
| T1 | Lập trình PLC trung cấp | Trung cấp | Chờ duyệt |
| T2 | Điều khiển chuyển động | Trung cấp | Chờ duyệt |
| T3 | Truyền thông công nghiệp và HMI/SCADA | Trung cấp | Chờ duyệt |
| T4 | Lập trình robot công nghiệp | Trung cấp | Chờ duyệt |
| T5 | Xử lý ảnh ứng dụng | Trung cấp | Chờ duyệt |
| T6 | Điều khiển quá trình và PID | Trung cấp | Chờ duyệt |
| N1 | PLC nâng cao | Nâng cao | Chờ duyệt |
| N2 | Chuyển động nâng cao | Nâng cao | Chờ duyệt |
| N3 | Robot nâng cao | Nâng cao | Chờ duyệt |
| N4 | Xử lý ảnh nâng cao | Nâng cao | Chờ duyệt |
| N5 | Hệ thống và an toàn máy | Nâng cao | Chờ duyệt |

Trạng thái đi theo thứ tự: Chưa làm → Đề cương → Đang viết → Chờ duyệt → Đã duyệt. Tiến độ các phần xem ở [docs/lo-trinh.md](docs/lo-trinh.md).

## Lệnh
Cài thư viện (một lần):
```bash
npm install
```
Chạy web trên máy, rồi mở địa chỉ hiện ra trong terminal (thường là http://localhost:5173):
```bash
npm run dev
```

| Lệnh | Làm gì |
|---|---|
| `npm run validate` | Kiểm tra nội dung trong `content/` |
| `npm run typecheck` | Kiểm tra kiểu TypeScript |
| `npm test` | Unit test (Vitest) |
| `npm run build` | Build ra `dist/`, chạy được trên mọi host tĩnh |
| `npm run build:file` | Build lại `web-hoc-tdh.html`: cả web gộp trong một file, nhấp đúp là mở |
| `npm run test:e2e` | Test giao diện khổ điện thoại (Playwright) bằng khóa mẫu, và test mở `web-hoc-tdh.html` trực tiếp; lần đầu cần `npx playwright install chromium` |

## Thêm hoặc sửa nội dung
- Thêm khóa, thêm bài: làm theo [docs/quy-trinh-noi-dung.md](docs/quy-trinh-noi-dung.md) và copy mẫu trong `templates/`.
- Đặt tên, commit, nhánh: xem [docs/quy-uoc.md](docs/quy-uoc.md).
- Mỗi phần làm trên một nhánh và một PR; CI phải xanh mới được merge.
