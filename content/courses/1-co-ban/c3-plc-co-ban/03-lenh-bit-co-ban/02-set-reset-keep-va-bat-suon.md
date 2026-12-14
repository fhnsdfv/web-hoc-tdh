---
title: "SET, RSET, KEEP và lệnh bắt sườn"
sources: [omron-w483-cp1e-instructions, kuphaldt-lia]
terms: [set-reset, latching-relay, differentiate-instruction, rising-edge, falling-edge, retentive, scan-cycle]
verified: false
---

## Mục tiêu bài học
- Dùng được SET, RSET và KEEP để giữ trạng thái một bit.
- Hiểu lệnh bắt sườn: chỉ có tác dụng trong một chu kỳ quét.
- Biết các bẫy thường gặp: SET và RSET rải rác, ưu tiên khi set và reset cùng lúc.

## Lý thuyết

### SET và RSET
Theo manual tập lệnh CP1E (W483):
- `SET`: khi điều kiện ON thì bật bit lên **ON**;
- `RSET`: khi điều kiện ON thì tắt bit về **OFF**;
- khi điều kiện OFF, cả hai lệnh **không làm gì**, bit giữ nguyên trạng thái cũ.

Khác với `OUT` (điều kiện OFF thì bit OFF), bit đã SET sẽ ở ON cho tới khi có lệnh RSET. Kuphaldt gọi đây là lệnh **có nhớ** (retentive): giá trị được giữ lại sau khi điều kiện "mất điện ảo".

Manual ghi SET và RSET có thể viết **hoàn toàn độc lập**, ở hai chỗ khác nhau trong chương trình. Đây vừa là ưu điểm vừa là bẫy:
- Kuphaldt lưu ý: dù đầu ra thật không bị "rối" vì chỉ nhận giá trị cuối chu kỳ, các nhánh **nằm giữa** nhánh SET và nhánh RSET vẫn có thể đọc thấy giá trị trung gian;
- vì vậy nên đặt SET và RSET của cùng một bit **gần nhau**, dễ đọc và dễ dò lỗi.

![SET/RSET, KEEP và DIFU trên ladder; giản đồ DIFU chỉ ON trong một chu kỳ](../images/c3-set-reset-difu.svg)

### KEEP – rơ-le tự giữ
`KEEP` gộp SET và RESET vào một lệnh có **hai đầu vào**: đầu vào set (S) và đầu vào reset (R).
- S lên ON → bit ON và giữ;
- R lên ON → bit OFF;
- manual W483: **S và R cùng ON thì reset được ưu tiên**; khi R đang ON thì S không có tác dụng.

Ưu tiên reset giống mạch tự giữ dùng nút Stop: nhấn cả hai thì máy dừng. Ngoài ra, bit vùng I/O dùng trong KEEP có thể giữ trạng thái qua lần mất điện nếu bật chức năng IOM Hold trong PLC Setup (theo W483). Với lệnh chạy máy thì thường **không** muốn điều này.

### Bắt sườn
Nhiều việc chỉ cần làm **một lần** khi tín hiệu vừa đổi, ví dụ cộng 1 vào bộ đếm khi vừa nhấn nút. Manual W483:
- `DIFU`: bật bit chỉ định **ON trong đúng một chu kỳ** khi điều kiện chuyển từ OFF sang ON (**sườn lên**);
- `DIFD`: tương tự khi điều kiện chuyển từ ON sang OFF (**sườn xuống**);
- `UP` / `DOWN`: bật điều kiện thực hiện ON trong một chu kỳ ở sườn lên / sườn xuống;
- tiền tố **`@`** trước lệnh (ví dụ `@SET`, `@LD`): lệnh chỉ chạy ở **sườn lên** của điều kiện; tiền tố **`%`**: ở sườn xuống.

Kuphaldt mô tả tiếp điểm bắt sườn: nó chỉ "tác động" trong **một lần quét chương trình**, kể cả khi bit tương ứng vẫn đang ON.

## Ví dụ trên máy thực tế
**Một nút nhấn bật/tắt đèn (nhấn lần 1 sáng, lần 2 tắt):**
1. `DIFU` từ nút `0.00` ra bit nội `W0.00`: mỗi lần nhấn, `W0.00` ON đúng một chu kỳ.
2. Nhánh 1: `W0.00` VÀ đèn đang tắt → `SET 100.00`.
3. Nhánh 2: `W0.00` VÀ đèn đang sáng → `RSET 100.00`.

Nhánh 2 nằm sau nhánh 1, nên trong chu kỳ đèn vừa được SET, nhánh 2 sẽ thấy đèn "đang sáng" và RSET luôn! Cách sửa: dùng một bit trung gian lưu trạng thái cũ của đèn ở **đầu** chu kỳ, rồi cả hai nhánh cùng đọc bit đó. Đây là ví dụ điển hình của việc thứ tự nhánh ảnh hưởng tới kết quả.

**Ghi nhớ:** nếu nút không bắt sườn mà để `OUT`, giữ nút lâu thì đèn bật tắt liên tục mỗi chu kỳ.

## Lưu ý theo hãng
- **Omron CP1E:** `DIFU`/`DIFD` (mã 013/014), `UP`/`DOWN` (521/522), tiền tố `@` và `%` cho nhiều lệnh; SET, RSET không ảnh hưởng cờ nào.
- **Inovance, Mitsubishi:** có các lệnh bắt sườn tương đương (tiếp điểm sườn lên, sườn xuống, lệnh xung); tên và cách viết xem tài liệu tập lệnh của hãng.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
