## Ý chính
- **Giới hạn cứng (overtravel):**
  - hai cảm biến ở hai đầu; chạm một chiều thì driver chặn chiều đó, chỉ cho chạy ngược ra;
  - làm bằng phần cứng nên gần như tức thì;
  - không thay được hệ thống an toàn cho người.
- **Giới hạn mềm (W507):**
  - tắt, hoặc dừng giảm tốc / dừng ngay theo vị trí lệnh hoặc vị trí thực;
  - chỉ có tác dụng ở chế độ tuyến tính và **khi đã có gốc**.
- **Thứ tự từ ngoài vào:** chặn cơ khí → giới hạn cứng → giới hạn mềm → vùng làm việc.
- **Sai lệch bám** = vị trí lệnh − vị trí thực; có ngưỡng cảnh báo và ngưỡng lỗi; dùng để phát hiện kẹt, va chạm.
- **Chương trình trục:**
  - các phần MC_Power, MC_Reset, MC_Home, MC_MoveJog, MC_Move…, MC_Stop;
  - gói vào một FB trục, mỗi instance MC_ gọi một lần mỗi chu kỳ.
- **Lỗi trục:**
  - lỗi driver, chạm giới hạn, chưa có gốc, lệnh lỗi hoặc bị hủy, quá thời gian;
  - chốt và reset khi nguyên nhân đã hết; sau lỗi driver nên về gốc lại.
- Đọc cờ `Homed` của trục thay vì tự nhớ trạng thái gốc.

## Công thức cần nhớ
```
Chặn cơ khí > giới hạn cứng > giới hạn mềm > vùng làm việc
Sai lệch bám = vị trí lệnh − vị trí thực
Đọc chương trình trục: Power → Home → Move → Error/Reset → thông số trục
```

## Tự kiểm tra
1. Vì sao lúc về gốc chỉ có giới hạn cứng bảo vệ?
2. Trục kẹt cơ khí giữa hành trình. Chức năng nào phát hiện?
3. Trình tự gọi `MoveAbs` hai lần ở hai chỗ khác nhau với cùng instance. Vi phạm quy tắc nào?
4. Kể bốn lỗi trục FB nên báo.

<details><summary>Đáp án</summary>
1. Giới hạn mềm chỉ có tác dụng khi đã có gốc (W507).<br>2. Giám sát sai lệch bám: vị trí thực không theo kịp vị trí lệnh, vượt ngưỡng thì báo lỗi.<br>3. PLCopen CP20: mỗi instance gọi một lần mỗi chu kỳ.<br>4. Lỗi driver, chạm giới hạn, chưa có gốc mà định vị tuyệt đối, quá thời gian định vị (thêm: lệnh Error/CommandAborted).
</details>
