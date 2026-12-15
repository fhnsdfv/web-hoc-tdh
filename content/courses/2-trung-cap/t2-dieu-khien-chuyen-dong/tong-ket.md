Khóa T2 đi từ động cơ tới chương trình: chọn step hay servo, đọc tín hiệu encoder, nối driver bằng xung hoặc EtherCAT, đổi đơn vị lệnh ra xung, dùng các lệnh chuyển động để bật servo, về gốc, JOG, định vị, rồi bảo vệ trục bằng giới hạn và giám sát lỗi. Nội suy, cam, đồng bộ nhiều trục, chỉnh gain học ở N2.

## Mạch kiến thức của khóa
| Chương | Trả lời câu hỏi | Công cụ chính |
|---|---|---|
| 1. Động cơ và encoder | Chọn step hay servo, đọc phản hồi thế nào? | Bước 1,8°, vi bước, mất bước, ba vòng servo, tỉ số quán tính, A/B/Z, encoder tuyệt đối |
| 2. Xung và EtherCAT | Nối PLC với driver thế nào? | Xung + hướng, n = 60·f/P, giới hạn tần số, EtherCAT, trục trong PLC |
| 3. Đơn vị và tỉ số truyền | Ra lệnh theo mm thay vì xung thế nào? | Tỉ số bánh răng điện tử, quãng đường mỗi vòng, hộp số |
| 4. Thao tác với trục | Bật servo, về gốc, chạy, định vị ra sao? | Trạng thái trục, Execute/Enable, Busy/Done/Error, JOG, homing, tuyệt đối/tương đối |
| 5. Giới hạn và chương trình | Bảo vệ trục và tổ chức chương trình thế nào? | Giới hạn cứng, mềm, sai lệch bám, FB trục, lỗi trục |

Mấy mối nối quan trọng giữa các chương:
- **Encoder tương đối** (chương 1) là lý do phải **về gốc** khi bật nguồn (chương 4), và giới hạn mềm chỉ có tác dụng **sau khi có gốc** (chương 5).
- **Số xung mỗi vòng** (chương 2) vừa quyết định tốc độ tối đa với hệ xung, vừa là một vế của **tỉ số bánh răng điện tử** (chương 3).
- **Done/CommandAborted** (chương 4) nối với trình tự và alarm của khóa T1; **FB trục** (chương 5) theo cùng nguyên tắc FB xi lanh.

## Bài tập tổng hợp
Trục X của máy gắp đặt: vít me bước 10 mm, nối trực tiếp, hành trình 0–400 mm, cần 600 mm/s; gắp ở 50 mm, đặt ở 350 mm.
1. **Động cơ (chương 1):** step hay servo? Encoder loại nào nếu không muốn về gốc mỗi lần bật nguồn?
2. **Giao tiếp (chương 2):** nếu dùng servo xung với PLC 200 kHz, số xung mỗi vòng tối đa là bao nhiêu?
3. **Đơn vị (chương 3):** đặt thông số đổi đơn vị trên Omron NJ (servo 23 bit) thế nào để lệnh theo mm?
4. **Thao tác (chương 4):** gắp và đặt dùng lệnh tuyệt đối hay tương đối? Trình tự phải xử lý những biến ra nào?
5. **Giới hạn (chương 5):** đề xuất vị trí giới hạn mềm, cứng và các lỗi trục cần báo.

<details><summary>Gợi ý</summary>
1. Servo: 600 mm/s với vít me 10 mm là 3600 v/ph, vượt vùng hợp của step (dưới khoảng 1000 v/ph); chọn servo quán tính thấp chạy được tới 6000 v/ph (kiểm catalog). Encoder tuyệt đối.<br>2. P = 60 × 200 000 / 3600 ≈ 3333 → đặt tối đa khoảng 3000 xung/vòng (0,0033 mm/xung).<br>3. Đơn vị mm; Command Pulse Count = 8 388 608; Work Travel Distance = 10; Work Gear Ratio = 1; Motor Gear Ratio = 1.<br>4. Tuyệt đối (MC_MoveAbsolute) cho hai điểm cố định; xử lý Done, Error, CommandAborted, thêm timeout.<br>5. Ví dụ giới hạn mềm −1 và 401 mm, giới hạn cứng ngoài đó, chặn cơ khí ngoài cùng (theo bản vẽ). Lỗi: driver, giới hạn, chưa có gốc, quá thời gian định vị, sai lệch bám.
</details>

## Học tiếp
- **N2 Chuyển động nâng cao:** PLCopen Motion nhiều trục, nội suy, cam và gear điện tử, chỉnh gain servo.
- **T4 Lập trình robot:** hệ tọa độ, chuyển động của robot, bắt tay robot – PLC.
- **T3 Truyền thông công nghiệp:** EtherCAT, các mạng công nghiệp khác.
