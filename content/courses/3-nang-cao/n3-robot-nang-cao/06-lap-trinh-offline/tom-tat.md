## Ý chính
- **Dạy điểm trực tiếp:** điểm đúng vị trí thật, nhưng robot phải dừng sản xuất. **Lập trình offline:** viết chương trình trên mô hình 3D, không chiếm robot, dùng được dữ liệu CAD. Đổi lại, chương trình chỉ đúng khi mô hình khớp với cell thật.
- **Gắn điểm vào hệ tọa độ phôi:** khi ra cell thật, chỉ cần đo lại hệ tọa độ phôi là mọi điểm dời theo.
- **Quy trình lập trình offline:**
  1. Dựng cell ảo.
  2. Tạo điểm.
  3. Tạo chương trình.
  4. Mô phỏng và kiểm tra.
  5. Sinh chương trình bằng post-processor.
  6. Nạp xuống robot.
  7. Chạy thử và hiệu chỉnh trên cell thật.
- **Lệnh đầu tiên:** nên là lệnh đi khớp đến một điểm khớp, để cố định cấu hình robot ngay từ đầu.
- **Post-processor:** dịch chương trình dạng chung sang ngôn ngữ của từng bộ điều khiển: cú pháp, đơn vị, cách ghi hướng, tốc độ, vùng bo, giới hạn số dòng. Phải chọn đúng post-processor cho đời bộ điều khiển đang dùng. **Driver** thì khác: nó gửi từng lệnh xuống robot theo thời gian thực.
- **Những gì cần kiểm tra trong mô phỏng:** tầm với và cấu hình, điểm kỳ dị và giới hạn khớp trên các đoạn đi thẳng, va chạm, thời gian chu kỳ.
  - Khi kiểm tra va chạm, dùng mô hình đơn giản và lớn hơn vật thật để chừa khoảng an toàn.
  - Thời gian chu kỳ chỉ là ước lượng. Nếu đặt tốc độ, gia tốc sát giới hạn robot thì con số có thể sai đến 2 lần hoặc hơn.

## Tự kiểm tra
1. Trong chuỗi T_BT = T_BW · T_WT, đại lượng nào cần đo lại khi đưa chương trình offline ra cell thật?
2. Post-processor đổi lệnh "đi thẳng, 200 mm/s, bo 10 mm" sang ABB và UR như thế nào?
3. Vì sao không nên bấm giờ khi xem mô phỏng để ước lượng thời gian chu kỳ?

<details><summary>Đáp án</summary>
1. T_BW, tức tư thế của hệ tọa độ phôi so với đế.<br>2. ABB: <code>MoveL p10, v200, z10, tool1 \WObj:=wobj1;</code>. UR: <code>movel(..., v=0.2, r=0.01)</code> với vị trí tính bằng mét và hướng ghi bằng vector quay.<br>3. Mặc định mô phỏng (ví dụ RoboDK) chạy nhanh gấp 5 lần thời gian thực. Phải đọc con số thời gian chu kỳ do phần mềm tính ra.
</details>
