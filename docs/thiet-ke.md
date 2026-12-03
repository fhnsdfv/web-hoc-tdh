# Thiết kế web học Tự động hóa

> Bản thiết kế đã duyệt lúc khởi tạo repo. Danh sách nguồn đang dùng nằm ở `content/sources.json`, tiến độ từng phần ở `docs/lo-trinh.md`.
>
> **Thay đổi sau khi duyệt:** làm xong khung toàn bộ web trước (Phần 0–1). Nội dung làm theo thứ tự anh chỉ định, không theo bảng "Làm từng phần" bên dưới.

## Bối cảnh
Anh là kỹ sư PLC, cần một app để tự học **lý thuyết** tự động hóa **từ cơ bản đến nâng cao**: PLC, robot công nghiệp, xử lý ảnh và các mảng liên quan.

Những điểm đã chốt:
- **Dạng khóa học:** lộ trình → khóa → chương → bài.
- Chỉ có lý thuyết, chỉ mình anh dùng.
- Viết code chuẩn web một lần: xem thử bằng artifact, sau đó thành web app PWA.
- App nằm ở repo riêng.
- **Nội dung tổng hợp từ nhiều nguồn** sao cho đầy đủ nhất.
- **Làm từng phần một.** Repo chia bố cục để dễ đọc và dễ cải thiện.

## Bố cục repo GitHub
```
web-hoc-tdh/
├── README.md                 # Giới thiệu, cách chạy, bản đồ repo, bảng tiến độ 16 khóa
├── CLAUDE.md                 # Quy ước khi làm repo này (trỏ sang docs/)
├── docs/                     # Tài liệu cho người làm
│   ├── thiet-ke.md           # Bản thiết kế này
│   ├── lo-trinh.md           # Danh sách các phần và trạng thái
│   ├── quy-trinh-noi-dung.md # Cách tổng hợp đa nguồn, checklist duyệt bài
│   └── quy-uoc.md            # Quy ước đặt tên, commit, nhánh
├── content/                  # TOÀN BỘ NỘI DUNG, không chứa code
│   ├── sources.json          # Danh mục nguồn dùng chung
│   ├── glossary.json         # Từ điển Việt–Anh–Hán tự–pinyin dùng chung
│   └── courses/
│       ├── 1-co-ban/
│       │   ├── c1-dien-cong-nghiep/
│       │   │   ├── course.json         # Giới thiệu, mục tiêu, kết quả, nguồn, tên chương
│       │   │   ├── coverage.md         # Ma trận phủ nội dung
│       │   │   ├── 01-nguon-dien/      # Chương 1
│       │   │   │   ├── 01-dien-ap-dong-dien.md
│       │   │   │   └── 02-dien-xoay-chieu.md
│       │   │   └── images/
│       │   └── c3-plc-co-ban/ ...
│       ├── 2-trung-cap/ ...
│       └── 3-nang-cao/ ...
├── templates/                # Mẫu để copy khi thêm khóa hoặc bài mới
│   ├── course.json
│   ├── bai-hoc.md
│   └── coverage.md
├── src/                      # Code giao diện
│   ├── pages/                # Roadmap, Course, Lesson, Search
│   ├── components/           # Thẻ khóa, thanh tiến độ, bảng từ vựng, khung Markdown
│   ├── lib/                  # Đọc nội dung, lưu tiến độ, tìm kiếm
│   └── styles/
├── scripts/validate-content.ts
├── tests/                    # unit/ (Vitest), e2e/ (Playwright), fixtures/ (khóa mẫu để test)
└── .github/
    ├── workflows/ci.yml      # Mỗi PR chạy validate + test + build
    ├── pull_request_template.md  # Checklist: nguồn, validate, ảnh chụp màn hình
    └── ISSUE_TEMPLATE/       # Mẫu issue: Khóa mới / Sửa nội dung / Lỗi giao diện
```

**Quy ước** (ghi trong `docs/quy-uoc.md`):
- **Tên thư mục và file nội dung:** chữ thường, không dấu, nối bằng gạch ngang.
  - Có số thứ tự ở đầu (`01-`, `02-`) để GitHub hiển thị đúng thứ tự học.
  - Cấp học là thư mục cha (`1-co-ban/`), mã khóa đứng đầu tên thư mục khóa (`c3-`, `t1-`, `n1-`).
- **Ngôn ngữ:** code viết bằng tiếng Anh; nội dung và tài liệu viết bằng tiếng Việt.
- **Commit:** dạng `content(c3): thêm bài chu kỳ quét`, `feat(app): trang khóa học`, `fix: …`, `docs: …`.
- **Nhánh:** `phan-<số>/<mô-tả>`, ví dụ `phan-3/c3-plc-co-ban`.

**Vì sao bố cục này dễ cải thiện:**
- Nội dung tách hẳn khỏi code: sửa bài chỉ đụng vào `content/`.
- Từ vựng và nguồn nằm ở file dùng chung (`glossary.json`, `sources.json`): sửa một chỗ thì mọi bài được cập nhật.
- Có sẵn `templates/` và checklist PR, nên khóa hay bài mới đều theo đúng một khuôn.
- CI chặn lỗi trước khi merge.

## Làm từng phần
| Phần | Nội dung | Bàn giao |
|---|---|---|
| 0 | Khởi tạo repo: README, `docs/`, `templates/`, `CLAUDE.md`, CI | Repo đúng bố cục, CI chạy được |
| 1 | Khung app: Lộ trình, Khóa học, Bài học, tìm kiếm, tiến độ (test bằng khóa mẫu trong `tests/fixtures`) | App chạy được, có test |
| 2 | Đề cương 16 khóa: `course.json`, `coverage.md` và file bài trống (chỉ có tiêu đề) | Anh duyệt đề cương |
| 3 | Khóa C3 – PLC cơ bản (khóa mẫu) | Hỏi anh rồi publish artifact để xem thử |
| 4 trở đi | Mỗi khóa còn lại là một phần: C1, C2, C4, C5 → T1–T6 → N1–N5 | Mỗi khóa một PR |
| Cuối | Bật PWA và deploy | Web app cài được lên điện thoại |

**Quy trình mỗi phần:**
1. Tạo nhánh mới từ main.
2. Commit nhỏ, mỗi commit một việc.
3. Mở 1 PR có mô tả và checklist; CI phải xanh.
4. Anh duyệt và merge.
5. Cập nhật bảng tiến độ ở README và gắn tag (ví dụ `v0.3-c3`).

Phần sau bắt đầu từ main mới nhất.

## Cấu trúc khóa học
- **Lộ trình:** 3 cấp (Cơ bản → Trung cấp → Nâng cao), tổng 16 khóa.
- **Đầu mỗi khóa** có 3 phần:
  1. **Giới thiệu tổng quát:** khóa nói về gì, vì sao cần học.
  2. **Mục tiêu:** khóa dạy những kiến thức gì.
  3. **Kết quả đạt được:** học xong anh làm hoặc giải thích được những gì.
  
  Ngoài ra còn ghi khóa cần học trước, thời lượng ước tính, chương → bài và nguồn của khóa.
- **Bài học:** mục tiêu → lý thuyết (có hình SVG) → ví dụ trên máy thực tế → lưu ý riêng theo hãng (Omron/Inovance) → từ vựng (tự sinh từ `glossary.json`) → nguồn tham khảo.
- **Cuối mỗi chương** có phần tóm tắt. **Cuối khóa** có phần tổng kết, nhắc lại "Kết quả đạt được" và bảng từ vựng của cả khóa.
- Thứ tự học chỉ là gợi ý, không khóa cứng.

## Giao diện
1. **Trang Lộ trình:** chia 3 cấp. Mỗi khóa là một thẻ ghi tên, số bài, số giờ học và % đã hoàn thành. Nút "Học tiếp" mở đúng bài đang học dở.
2. **Trang Khóa học:**
   - Đầu trang: Giới thiệu tổng quát, Mục tiêu, Kết quả đạt được.
   - Tiếp theo: khóa cần học trước, mục lục chương/bài (bài đã học có dấu ✓), nút "Bắt đầu" hoặc "Học tiếp".
   - Cuối trang: nguồn tham khảo của khóa.
3. **Trang Bài học:** nội dung bài, thanh tiến độ của khóa, nút "Bài trước / Bài tiếp" và nút "Hoàn thành bài".
4. **Tìm kiếm** trong toàn bộ bài: gõ không dấu vẫn tìm được, tìm được cả Hán tự và pinyin.

## Danh mục khóa học (đề xuất, anh thêm/bớt)

### Cấp 1: Cơ bản

**C1. Điện công nghiệp cơ bản** (học trước: không cần)
- **Giới thiệu:** nền tảng điện của mọi máy tự động: nguồn điện, khí cụ điện và mạch điều khiển bằng rơ-le.
- **Mục tiêu:** điện DC/AC, định luật Ohm, công suất; CB, contactor, relay, rơ-le nhiệt; mạch rơ-le; ký hiệu bản vẽ IEC; an toàn điện.
- **Kết quả đạt được:** đọc được bản vẽ điện cơ bản; giải thích được mạch khởi động–dừng có tự giữ; chọn được CB/contactor theo dòng tải.

**C2. Cảm biến và cơ cấu chấp hành** (học trước: C1)
- **Giới thiệu:** các thiết bị giúp máy "cảm nhận" và "chuyển động".
- **Mục tiêu:**
  - Cảm biến: tiệm cận, quang, encoder, cảm biến analog (4–20 mA, 0–10 V); NPN/PNP.
  - Cơ cấu chấp hành: xi lanh, van điện từ, giác hút; motor AC/DC; biến tần.
- **Kết quả đạt được:** chọn được loại cảm biến phù hợp cho từng ứng dụng; nắm nguyên lý đấu NPN/PNP vào PLC; giải thích được mạch khí nén điều khiển xi lanh; hiểu các tham số cơ bản của biến tần.

**C3. PLC cơ bản** (học trước: C1)
- **Giới thiệu:** PLC là gì, hoạt động ra sao và cách viết chương trình ladder đầu tiên.
- **Mục tiêu:** cấu trúc phần cứng PLC; chu kỳ quét; địa chỉ I/O (Omron, Inovance); lệnh tiếp điểm, cuộn dây, set/reset, bắt sườn; timer; counter.
- **Kết quả đạt được:** giải thích được chu kỳ quét; viết được các mạch ladder cơ bản (tự giữ, khóa chéo, trễ thời gian, đếm sản phẩm); đọc hiểu được chương trình ladder đơn giản của một máy.

**C4. Nhập môn robot công nghiệp** (học trước: không cần)
- **Giới thiệu:** tổng quan về robot công nghiệp: cấu tạo, các loại robot và nơi chúng được dùng.
- **Mục tiêu:**
  - Cấu tạo: tay máy, bộ điều khiển, teach pendant, dụng cụ cuối tay.
  - Phân loại: 6 trục, SCARA, delta, cartesian, cobot.
  - Ứng dụng và an toàn cơ bản.
- **Kết quả đạt được:** so sánh được các loại robot; chọn được loại robot cho gắp–đặt, hàn, lắp ráp; nêu được nguyên tắc an toàn khi làm việc gần robot.

**C5. Nhập môn xử lý ảnh** (học trước: không cần)
- **Giới thiệu:** máy "nhìn" như thế nào; các thành phần của hệ vision và ứng dụng trong sản xuất.
- **Mục tiêu:** chiếu sáng, ống kính, cảm biến ảnh, bộ xử lý; ảnh số, pixel, độ phân giải; các ứng dụng (kiểm tra, đo, định vị, đọc mã).
- **Kết quả đạt được:** giải thích được vai trò của từng thành phần; nhận biết được bài toán nào giải được bằng vision; mô tả được luồng xử lý của một hệ vision.

### Cấp 2: Trung cấp

**T1. Lập trình PLC trung cấp** (học trước: C2, C3)
- **Giới thiệu:** chuyển từ viết ladder rời rạc sang lập trình máy có cấu trúc, dễ bảo trì.
- **Mục tiêu:** các ngôn ngữ IEC 61131-3 (LD/FBD/ST/SFC); lập trình tuần tự và máy trạng thái; FB; xử lý analog và scaling; alarm; quy trình làm máy 5 bước.
- **Kết quả đạt được:** chọn được ngôn ngữ phù hợp cho từng phần chương trình; thiết kế được trình tự máy bằng máy trạng thái/SFC; viết được FB dùng lại (xi lanh, motor); dựng được cấu trúc chương trình chuẩn cho một máy.

**T2. Điều khiển chuyển động** (học trước: T1)
- **Giới thiệu:** điều khiển vị trí và tốc độ bằng step/servo, phần cốt lõi của máy chính xác.
- **Mục tiêu:** so sánh step và servo; encoder; điều khiển bằng xung và qua EtherCAT; homing, JOG, định vị tuyệt đối/tương đối; tỉ số bánh răng điện tử, giới hạn hành trình.
- **Kết quả đạt được:** chọn được step hay servo cho ứng dụng; tính được số xung/vòng và tỉ số truyền; giải thích được trình tự homing và định vị; đọc hiểu được chương trình điều khiển trục.

**T3. Truyền thông công nghiệp và HMI/SCADA** (học trước: C3)
- **Giới thiệu:** cách các thiết bị trong nhà máy trao đổi dữ liệu với nhau và với người vận hành.
- **Mục tiêu:** RS232/485; Modbus RTU/TCP; EtherCAT, EtherNet/IP, PROFINET, CC-Link IE; thiết kế HMI (màn hình, alarm, recipe); SCADA.
- **Kết quả đạt được:** phân biệt và chọn được mạng phù hợp; giải thích được khung Modbus và bảng địa chỉ; thiết kế được bố cục màn hình HMI chuẩn; hiểu kiến trúc một hệ SCADA.

**T4. Lập trình robot công nghiệp** (học trước: C4)
- **Giới thiệu:** cách robot được dạy điểm và lập trình để làm việc trong một cell sản xuất.
- **Mục tiêu:** bậc tự do; hệ tọa độ (base, tool, user); TCP; chuyển động PTP/thẳng/tròn; độ chính xác và độ lặp lại; teach pendant; I/O và giao tiếp robot–PLC; vùng an toàn.
- **Kết quả đạt được:** nắm nguyên lý thiết lập hệ tọa độ dụng cụ và hệ tọa độ phôi; chọn được kiểu chuyển động phù hợp; thiết kế được bảng tín hiệu bắt tay robot–PLC; đọc hiểu được chương trình robot gắp–đặt.

**T5. Xử lý ảnh ứng dụng** (học trước: C5)
- **Giới thiệu:** thiết kế một hệ vision chạy ổn định trên dây chuyền.
- **Mục tiêu:**
  - Chọn camera (độ phân giải, tốc độ, màn trập) và ống kính (tiêu cự, FOV, độ sâu trường).
  - Kỹ thuật chiếu sáng: backlight, coaxial, dome, chiếu góc thấp.
  - Thuật toán: threshold, blob, edge, pattern matching; đo kích thước; đọc mã/OCR.
  - Hiệu chuẩn pixel→mm.
- **Kết quả đạt được:** tính được độ phân giải và tiêu cự cần cho bài toán; chọn được kiểu chiếu sáng theo bề mặt vật; chọn được thuật toán cho kiểm tra, đo và định vị.

**T6. Điều khiển quá trình và PID** (học trước: C2)
- **Giới thiệu:** điều khiển các đại lượng liên tục như nhiệt độ, áp suất, lưu lượng.
- **Mục tiêu:** điều khiển vòng hở và vòng kín; đo áp suất, mức, nhiệt độ (PT100, cặp nhiệt), lưu lượng; thuật toán PID; các phương pháp chỉnh PID.
- **Kết quả đạt được:** giải thích được tác dụng của P, I, D; đọc được đồ thị đáp ứng và nhận ra quá điều chỉnh, dao động; nắm cách chỉnh PID theo các phương pháp cơ bản.

### Cấp 3: Nâng cao

**N1. PLC nâng cao** (học trước: T1)
- **Giới thiệu:** kỹ thuật lập trình PLC cho dự án lớn, nhiều máy, nhiều người cùng làm.
- **Mục tiêu:** lập trình hướng đối tượng (IEC 61131-3 bản 3); thiết kế thư viện FB; chuẩn PackML; chạy thử ảo (virtual commissioning); quản lý phiên bản.
- **Kết quả đạt được:** thiết kế được chương trình theo module; xây dựng được thư viện FB dùng chung; áp dụng được mô hình trạng thái PackML; hiểu quy trình chạy thử ảo trước khi lên máy thật.

**N2. Chuyển động nâng cao** (học trước: T2)
- **Giới thiệu:** phối hợp nhiều trục cho máy tốc độ cao và chính xác cao.
- **Mục tiêu:** khối hàm PLCopen Motion; nội suy đường thẳng/cung tròn; cam và gear điện tử; đồng bộ trục; chỉnh gain servo.
- **Kết quả đạt được:** đọc và áp dụng được các khối PLCopen Motion; thiết kế được biên dạng cam điện tử; giải thích được ảnh hưởng của gain đến đáp ứng servo.

**N3. Robot nâng cao** (học trước: T4)
- **Giới thiệu:** toán học và kỹ thuật đằng sau chuyển động của robot.
- **Mục tiêu:** ma trận biến đổi, tham số DH; động học thuận/nghịch; quy hoạch quỹ đạo; điểm kỳ dị; lập trình offline và mô phỏng; hiệu chuẩn robot.
- **Kết quả đạt được:** tính được động học thuận cho tay máy đơn giản; giải thích được nghiệm động học nghịch và điểm kỳ dị; hiểu quy trình lập trình offline và hiệu chuẩn robot.

**N4. Xử lý ảnh nâng cao** (học trước: T4, T5)
- **Giới thiệu:** vision dẫn đường cho robot và các bài toán kiểm tra khó.
- **Mục tiêu:** hiệu chuẩn tay–mắt và vision dẫn robot; 3D vision (ánh sáng cấu trúc, tam giác laser, stereo); ống kính telecentric; camera line-scan; deep learning kiểm lỗi.
- **Kết quả đạt được:** giải thích được quy trình hiệu chuẩn tay–mắt; chọn được công nghệ 3D phù hợp; đánh giá được khi nào nên dùng deep learning thay cho thuật toán truyền thống.

**N5. Hệ thống và an toàn máy** (học trước: T3)
- **Giới thiệu:** kết nối máy với hệ thống của nhà máy và bảo đảm an toàn theo tiêu chuẩn.
- **Mục tiêu:** OPC UA; MES/IIoT; an ninh mạng công nghiệp; đánh giá rủi ro; ISO 13849 (mức PL); safety relay và safety PLC; ISO 10218 và ISO/TS 15066.
- **Kết quả đạt được:** thiết kế được luồng dữ liệu từ máy lên MES; làm được đánh giá rủi ro cơ bản và xác định mức PL yêu cầu; giải thích được các yêu cầu an toàn cho cell robot và cobot.

## Quy trình tổng hợp đa nguồn
- **Mỗi khóa** dùng ít nhất 5 nguồn, thuộc ít nhất 3 loại: sách/giáo trình; manual hãng hoặc tiêu chuẩn; khóa học hoặc bài giảng đại học. Thêm nguồn tiếng Trung để lấy thuật ngữ.
- **Mỗi bài** dựa trên ít nhất 2 nguồn.
- **Các bước soạn một khóa:**
  1. Thu thập mục lục/đề cương của mọi nguồn liên quan đến khóa.
  2. Gộp thành một đề cương chung: bỏ chủ đề trùng, sắp xếp từ cơ bản đến nâng cao.
  3. Lập **ma trận phủ nội dung** (chủ đề × nguồn) trong `coverage.md`. Chủ đề nào có trong nguồn uy tín mà đề cương còn thiếu thì bổ sung.
  4. Viết bài và đối chiếu chéo: số liệu, thông số phải khớp ít nhất 2 nguồn hoặc lấy từ manual/tiêu chuẩn gốc. Nếu các nguồn mâu thuẫn nhau thì ghi rõ trong bài.
  5. Anh duyệt xong mới bật `verified`.

## Kiến trúc
- **Công nghệ:** Vite + React + TypeScript, dạng SPA, điều hướng bằng hash (`#/khoa/c3/bai/chu-ky-quet`), đặt `base: './'`. Kết quả build là một `index.html` cùng assets, chạy được cả trong artifact lẫn trên host tĩnh.
- **Dữ liệu:**
  - `course.json` gồm: `title, level, overview, objectives[], outcomes[], prerequisites[], hours, sources[]` và tên các chương.
  - Thứ tự chương và bài lấy theo số ở đầu tên thư mục/file.
  - Frontmatter của bài gồm: `title`, `sources` (id trong `sources.json`), `terms` (id trong `glossary.json`), `verified`.
  - Bảng từ vựng cuối bài và cuối khóa được sinh tự động từ `terms`.
- **Tiến độ:** lưu bằng localStorage gồm bài đã hoàn thành và bài đang học dở. Từ đó tính % hoàn thành của từng khóa và từng cấp.
- **Xem thử:** publish `dist/` thành artifact riêng tư. Em sẽ **hỏi anh trước khi publish**.
- **Web app:** dùng `vite-plugin-pwa` để đọc offline và cài lên điện thoại. Deploy lên Cloudflare Pages, Vercel hoặc GitHub Pages (bản free cần repo public).

## Nguồn tham khảo

### Đã kiểm link qua tìm kiếm web

**Giáo trình tổng hợp**
- [Lessons in Industrial Automation – Tony Kuphaldt](https://control.com/textbook/): miễn phí, giấy phép CC BY 4.0. Đi từ điện → khí nén/đo lường → PLC/PID → lý thuyết nâng cao, có thêm phần robot.
- [Bản gốc Lessons In Industrial Instrumentation (PDF)](https://www.ibiblio.org/kuphaldt/socratic/sinst/)

**PLC**
- [PLCAcademy](https://www.plcacademy.com/): ladder, FBD, ST, SCADA; miễn phí.
- [Great Learning – PLC Programming for Industrial Automation](https://www.mygreatlearning.com/academy/learn-for-free/courses/plc-programming-for-industrial-automation): khóa nhập môn miễn phí.
- [RealPars](https://www.realpars.com): video về PLC, PID, mạng, HMI, SCADA; trả phí theo tháng.
- [Siemens SCE – tài liệu đào tạo](https://www.siemens.com/vi-vn/content/sce-china/learning-training-documents/): cần tài khoản Siemens.
- Tài liệu tiếng Việt:
  - [Bài giảng PLC FX5U – ĐHBK Hà Nội (PDF)](https://seee.hust.edu.vn/uploads/seee/news/2020/05/bai-giang-dao-tao-plc-fx5u.153895.7884.pdf)
  - [Giáo trình Lập trình PLC – ĐHSP Hà Nội (PDF)](https://staff.hnue.edu.vn/Portals/0/TeachingSubject/tungpk/fc024d4d-54a6-431b-aa39-11e5b06dc1c1GT-Lap-trinh-PLC.pdf)

**Robot công nghiệp**
- [QUT Robot Academy – Peter Corke](https://robotacademy.net.au): hơn 200 bài miễn phí về tay máy và thị giác máy. Em chưa mở trực tiếp trang này.
- [Siemens – Basics of Robotics (Coursera)](https://www.coursera.org/learn/siemens-robotics-course): cấp cơ bản, khoảng 6 giờ.
- [Making Robots Move – QUT (FutureLearn)](https://www.futurelearn.com/courses/making-robots-move): động học thuận/nghịch.
- [Modern Robotics – Northwestern (Coursera)](https://www.coursera.org/learn/modernrobotics-course1): cấp nâng cao.
- [Universal Robots Academy](https://academy.universal-robots.com): e-learning về cobot, miễn phí, có tiếng Trung, cần tạo tài khoản.

**Xử lý ảnh**
- [Teledyne – Machine Vision 101](https://www.teledynevisionsolutions.com/learn/learning-center/machine-vision/machine-vision-101/)
- [Edmund Optics – Imaging Resource Guide](https://www.edmundoptics.com/knowledge-center/industry-expertise/imaging-optics/imaging-resource-guide/)
- [NI – A Practical Guide to Machine Vision Lighting](https://www.ni.com/en/shop/choosing-the-right-hardware-for-your-vision-applications/a-practical-guide-to-machine-vision-lighting.html)
- [Keyence – What is Machine Vision](https://www.keyence.com/ss/products/vision/visionbasics/)

**Tiếng Trung** (lộ trình học và thuật ngữ; chỉ dùng để tham khảo)
- [Bilibili – PLC自动化学习路径](https://www.bilibili.com/opus/1145350379264802818)
- [CSDN – 从电工到PLC的进阶路线](https://damodev.csdn.net/6ae0506d49ed150a32da2e0f.html)

### Bổ sung khi soạn từng khóa (em chưa kiểm link)
- **Sách:**
  - Petruzella, *Programmable Logic Controllers*.
  - John & Tiegelkamp, *IEC 61131-3: Programming Industrial Automation Systems*.
  - Craig, *Introduction to Robotics: Mechanics and Control*.
  - Lynch & Park, *Modern Robotics* (có bản PDF miễn phí).
  - Corke, *Robotics, Vision and Control*.
  - Szeliski, *Computer Vision: Algorithms and Applications* (có bản PDF miễn phí).
- **Tổ chức và hiệp hội:**
  - PLCopen (motion, OOP, coding guidelines); OMAC (PackML); OPC Foundation.
  - Modbus Organization; EtherCAT Technology Group; ODVA (EtherNet/IP); PROFIBUS & PROFINET International.
  - IFR; A3 (automate.org) về robot và vision.
- **Manual chính hãng:**
  - PLC/servo: Omron (NX/NJ, CP1H), Inovance (H5U/H3U, servo).
  - Robot: ABB, FANUC, Yaskawa, Epson, Universal Robots.
  - Vision: Cognex, Keyence, Basler, MVTec HALCON, tài liệu OpenCV.
- **Tiêu chuẩn:** IEC 61131-3, IEC 60204-1, IEC 60617, ISO 13849-1, ISO 10218-1/-2, ISO/TS 15066. Bản gốc phải mua, nên chủ yếu tham khảo qua tài liệu tóm tắt công khai của hãng và hiệp hội.

## Chống bịa thông tin và bản quyền
- Sách của Kuphaldt dùng giấy phép CC BY 4.0, nên được dịch hoặc chuyển thể, chỉ cần ghi nguồn.
- Các nguồn khác chỉ dùng để tham khảo: em viết lại bằng lời của mình, không chép nguyên văn.
- Chi tiết riêng của hãng (tên lệnh, thông số) em đối chiếu với manual chính hãng rồi mới viết.
- Bài mới viết để `verified: false`, app hiện nhãn "Chưa kiểm". Anh duyệt xong mới đổi thành `true`.

## Cách kiểm tra
- **CI** (GitHub Actions) chạy với mỗi PR: `validate-content`, Vitest, `build`. CI phải xanh mới được merge.
- `validate-content` kiểm tra:
  - Khóa nào cũng có đủ Giới thiệu tổng quát, Mục tiêu, Kết quả đạt được.
  - Mỗi bài có ít nhất 2 nguồn. Mỗi khóa có ít nhất 5 nguồn, thuộc ít nhất 3 loại.
  - Mọi id nguồn và id từ vựng đều có trong `sources.json` và `glossary.json`.
  - Thư mục chương khớp với `course.json`; tên file đúng quy ước; slug không trùng; không có link ảnh hỏng; pinyin viết bằng dấu thanh.
  - Khóa ghi ở mục "Học trước" phải tồn tại.
- **Vitest:**
  - Tính đúng % hoàn thành của khóa và của cấp.
  - "Học tiếp" trả về đúng bài.
  - Tìm kiếm không dấu chạy đúng.
- **Playwright** trên `dist/`: mở Lộ trình → vào khóa → thấy đủ 3 phần đầu khóa → Bắt đầu → Bài tiếp → Hoàn thành bài → % tăng → reload mà trạng thái vẫn còn → "Học tiếp" mở đúng bài; chụp màn hình khổ điện thoại.
- **Phần cuối:** tắt mạng vẫn đọc được.

## Từ vựng
| Tiếng Việt | Hán tự | Pinyin |
|---|---|---|
| Khóa học | 课程 | kèchéng |
| Giới thiệu khóa học | 课程简介 | kèchéng jiǎnjiè |
| Mục tiêu học tập | 学习目标 | xuéxí mùbiāo |
| Kết quả học tập | 学习成果 | xuéxí chéngguǒ |
| Khóa cần học trước | 先修课程 | xiānxiū kèchéng |
| Tài liệu tham khảo | 参考资料 | cānkǎo zīliào |
| Đối chiếu chéo | 交叉验证 | jiāochā yànzhèng |
| Cấu trúc thư mục | 目录结构 | mùlù jiégòu |
| Nhánh (git) | 分支 | fēnzhī |
| Pull request | 拉取请求 | lāqǔ qǐngqiú |
| Phiên bản | 版本 | bǎnběn |
| Nhập môn / Nâng cao | 入门 / 进阶 | rùmén / jìnjiē |
| Tín hiệu analog | 模拟量 | mónǐliàng |
| Máy trạng thái | 状态机 | zhuàngtàijī |
| Teach pendant | 示教器 | shìjiàoqì |
| Hệ tọa độ | 坐标系 | zuòbiāoxì |
| Thị giác máy | 机器视觉 | jīqì shìjué |
| Hiệu chuẩn tay–mắt | 手眼标定 | shǒuyǎn biāodìng |
| Đánh giá rủi ro | 风险评估 | fēngxiǎn pínggū |
