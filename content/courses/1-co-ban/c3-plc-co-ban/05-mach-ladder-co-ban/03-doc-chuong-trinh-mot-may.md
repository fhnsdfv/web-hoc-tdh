---
title: "Đọc chương trình ladder của một máy"
sources: [kuphaldt-lia, omron-w480-cp1e-software, omron-w483-cp1e-instructions]
terms: [ladder-diagram, rung, scan-cycle, timer, counter, seal-in, interlock]
verified: false
---

## Mục tiêu bài học
- Có một cách đọc chương trình ladder có hệ thống: từ bảng I/O tới từng nhánh.
- Đọc hiểu được chương trình của một trạm nhỏ có tự giữ, timer, counter, khóa chéo.
- Dò lỗi máy bằng chế độ MONITOR và theo dõi bit trên phần mềm.

## Lý thuyết

### Thứ tự đọc
1. **Đọc bảng I/O và tên biến** trước: biết đầu vào, đầu ra nào là thiết bị nào.
2. **Tìm các đầu ra** (cuộn dây đầu ra thật): mỗi đầu ra được ghi ở nhánh nào?
3. **Đọc ngược từ đầu ra:** nhánh đó cần những điều kiện gì (nối tiếp là VÀ, song song là HOẶC)?
4. **Lần theo bit nội và timer, counter:** mỗi bit nội được ghi ở đâu, đọc ở đâu.
5. **Nhớ chu kỳ quét:** chương trình chạy từ trên xuống; tiếp điểm đọc một bit do nhánh dưới ghi sẽ thấy giá trị của chu kỳ trước.

Kuphaldt nhấn mạnh hai ý giúp đọc nhanh:
- coi ladder là mạch ảo, tìm xem có **ít nhất một đường thông** tới cuộn dây không;
- tiếp điểm ảo thường mở/thường đóng nói về **bit**, không nói về thiết bị thật.

### Theo dõi khi máy chạy
Trên Omron, chuyển PLC sang chế độ **MONITOR** (theo W480) để:
- xem trực tiếp tiếp điểm nào đang thông, cuộn dây nào đang có điện (phần mềm tô màu);
- ép bit ON/OFF để thử thiết bị;
- xem và đổi giá trị hiện tại của timer, counter.

Ép bit trên máy đang chạy có thể làm cơ cấu chuyển động bất ngờ; chỉ làm khi chắc chắn an toàn.

## Ví dụ trên máy thực tế
**Trạm loại hộp lỗi trên băng tải (Omron CP1E).**

Bảng I/O:

| Địa chỉ | Tên | Thiết bị |
|---|---|---|
| 0.00 | START | Nút Start (thường mở) |
| 0.01 | STOP | Nút Stop (thường đóng) |
| 0.02 | OL | Rơ-le nhiệt 95-96 (thường đóng) |
| 0.03 | AT_POS | Cảm biến hộp tới vị trí đẩy |
| 0.04 | NG | Tín hiệu "hộp lỗi" từ trạm kiểm tra |
| 0.05 | CYL_OUT | Cảm biến xi lanh ra hết |
| 100.00 | CONV | Contactor băng tải |
| 100.01 | PUSH | Van 5/2 một cuộn của xi lanh đẩy |
| W0.00 | RUN | Lệnh chạy |
| W0.01 | REJECT | Đang loại hộp |

![Chương trình trạm loại hộp lỗi: 5 nhánh](../images/c3-tram-loai-hop.svg)

Đọc từng nhánh:
1. **RUN:** Start ∥ RUN, nối tiếp STOP và OL → tự giữ lệnh chạy.
2. **REJECT:** khi đang chạy, hộp tới vị trí VÀ hộp lỗi → SET REJECT. Xi lanh ra hết (`CYL_OUT`) HOẶC nhấn Stop → RSET REJECT. Stop đấu thường đóng, nên "nhấn Stop" là tiếp điểm **thường đóng** của `0.01`.
3. **PUSH:** van đẩy = REJECT; xi lanh đẩy ra khi đang loại hộp, ra hết thì REJECT tắt nên van mất điện, lò xo đưa xi lanh về.
4. **TIM 0:** đếm 5 s khi PUSH đang ON mà xi lanh chưa ra hết → báo lỗi kẹt xi lanh (cờ T0).
5. **CONV:** băng tải chạy = RUN VÀ KHÔNG REJECT VÀ KHÔNG T0: dừng băng tải khi đang đẩy hộp, và dừng hẳn khi xi lanh kẹt.

**Dò lỗi "băng tải không chạy":** mở MONITOR, xem nhánh CONV. Nếu RUN ON nhưng tiếp điểm `NOT T0` không thông → timer kẹt xi lanh đã báo. Kiểm tra cảm biến `0.05` và xi lanh. Nhấn Stop: RUN tắt, REJECT bị RSET, van mất điện, T0 reset. Sửa xong thì nhấn Start chạy lại.

**Một điểm cần cải tiến:** nếu sau khi đẩy mà hộp vẫn còn trước cảm biến `AT_POS` và tín hiệu NG vẫn ON, nhánh 2 sẽ SET lại REJECT. Chương trình thật thường dùng sườn lên của `AT_POS` (DIFU, chương 3) cho nhánh 2, để mỗi hộp chỉ kích hoạt một lần.

## Lưu ý theo hãng
- **Omron CX-Programmer:** hiển thị ladder, mã lệnh, bảng tham chiếu chéo (bit nào được dùng ở đâu) và thời gian chu kỳ trung bình; dùng bảng tham chiếu chéo để làm bước 4 nhanh hơn.
- Ở các phần mềm khác (Inovance AutoShop/InoProShop, Sysmac Studio…) đều có chức năng theo dõi trực tuyến và tham chiếu chéo tương tự.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
