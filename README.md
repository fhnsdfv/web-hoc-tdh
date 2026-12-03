# Web học Tự động hóa

Web tự học **lý thuyết** tự động hóa theo dạng **khóa học**, từ cơ bản đến nâng cao: điện công nghiệp, cảm biến, PLC, điều khiển chuyển động, robot công nghiệp, xử lý ảnh, truyền thông, an toàn máy.

- Nội dung tổng hợp từ nhiều nguồn, bài nào cũng ghi nguồn. Bài chưa duyệt có nhãn "Chưa kiểm".
- Bài nào cũng có bảng từ vựng Việt – Anh – Hán tự – pinyin.
- Đọc được offline trên điện thoại (PWA); tính năng này sẽ có ở phần cuối.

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
| C1 | Điện công nghiệp cơ bản | Cơ bản | Chưa làm |
| C2 | Cảm biến và cơ cấu chấp hành | Cơ bản | Chưa làm |
| C3 | PLC cơ bản | Cơ bản | Chưa làm |
| C4 | Nhập môn robot công nghiệp | Cơ bản | Chưa làm |
| C5 | Nhập môn xử lý ảnh | Cơ bản | Chưa làm |
| T1 | Lập trình PLC trung cấp | Trung cấp | Chưa làm |
| T2 | Điều khiển chuyển động | Trung cấp | Chưa làm |
| T3 | Truyền thông công nghiệp và HMI/SCADA | Trung cấp | Chưa làm |
| T4 | Lập trình robot công nghiệp | Trung cấp | Chưa làm |
| T5 | Xử lý ảnh ứng dụng | Trung cấp | Chưa làm |
| T6 | Điều khiển quá trình và PID | Trung cấp | Chưa làm |
| N1 | PLC nâng cao | Nâng cao | Chờ duyệt |
| N2 | Chuyển động nâng cao | Nâng cao | Chưa làm |
| N3 | Robot nâng cao | Nâng cao | Chờ duyệt |
| N4 | Xử lý ảnh nâng cao | Nâng cao | Chưa làm |
| N5 | Hệ thống và an toàn máy | Nâng cao | Chưa làm |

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
| `npm run test:e2e` | Test giao diện khổ điện thoại (Playwright) bằng khóa mẫu; lần đầu cần `npx playwright install chromium` |

## Thêm hoặc sửa nội dung
- Thêm khóa, thêm bài: làm theo [docs/quy-trinh-noi-dung.md](docs/quy-trinh-noi-dung.md) và copy mẫu trong `templates/`.
- Đặt tên, commit, nhánh: xem [docs/quy-uoc.md](docs/quy-uoc.md).
- Mỗi phần làm trên một nhánh và một PR; CI phải xanh mới được merge.
