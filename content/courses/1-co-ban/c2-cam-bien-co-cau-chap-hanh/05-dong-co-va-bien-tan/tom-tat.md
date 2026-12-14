## Ý chính
- **Động cơ không đồng bộ ba pha:** ba dòng lệch pha tạo từ trường quay; rô-to lồng sóc quay theo nhờ cảm ứng, luôn chậm hơn từ trường một chút (độ trượt).
- **Tốc độ đồng bộ** n_đb = 120·f/p. Tải càng nặng thì trượt càng lớn và dòng càng tăng. Nếu bị kéo nhanh hơn tốc độ đồng bộ, động cơ thành máy phát.
- **Nhãn động cơ** (công suất, điện áp, dòng, tần số, tốc độ) dùng để chọn bảo vệ và cài vào biến tần (MD200: F1-01 đến F1-05).
- **Động cơ một chiều:**
  - mômen sinh ra từ từ trường kích từ (hoặc nam châm vĩnh cửu) tác động lên từ trường phần ứng;
  - chổi than và cổ góp mòn, phải bảo trì;
  - điều khiển tốc độ bằng điện áp phần ứng, từ trường kích từ hoặc PWM;
  - giảm kích từ thì tốc độ tăng, mômen giảm.
- **Biến tần:** chỉnh lưu → bus DC → nghịch lưu.
  - Đổi tần số để đổi tốc độ.
  - Điện áp giảm theo tần số (V/f) để dòng stato không quá lớn ở tần số thấp.
- **MD200:**
  - F0-01: SVC (vector vòng hở, một biến tần một động cơ) hoặc V/f;
  - F0-02 nguồn lệnh, F0-03 nguồn tần số, F0-10 tần số lớn nhất;
  - F0-17, F0-18 thời gian tăng, giảm tốc. Tăng tốc quá nhanh thì biến tần báo quá dòng.

## Công thức cần nhớ
```
n_đb = 120 · f / p               s = (n_đb − n) / n_đb
4 cực: 1500 vòng/phút ở 50 Hz;  2 cực: 3000;  6 cực: 1000
V/f: U tỉ lệ với f
```

## Tự kiểm tra
1. Nhãn ghi 50 Hz, 960 vòng/phút. Động cơ mấy cực? Hệ số trượt bao nhiêu?
2. Vì sao biến tần phải giảm điện áp khi giảm tần số?
3. Biến tần MD200 nhận lệnh chạy từ nút nhấn nối vào đầu vào số, tốc độ từ tín hiệu analog của PLC. Đặt F0-02 và F0-03 bằng bao nhiêu?
4. Biến tần báo quá dòng mỗi lần khởi động băng tải nặng. Thử chỉnh tham số nào trước?
5. Nhược điểm bảo trì lớn nhất của động cơ một chiều có chổi than là gì?

<details><summary>Đáp án</summary>
1. Gần 1000 vòng/phút → 6 cực; s = (1000 − 960)/1000 = 4 %.<br>2. Cảm kháng cuộn stato tỉ lệ với tần số; tần số thấp mà giữ nguyên điện áp thì dòng stato quá lớn.<br>3. F0-02 = 1 (đầu nối), F0-03 = 2 (AI1).<br>4. Tăng thời gian tăng tốc F0-17 để dòng lúc tăng tốc nhỏ lại.<br>5. Chổi than và cổ góp mòn theo thời gian, phải kiểm tra và thay định kỳ.
</details>
