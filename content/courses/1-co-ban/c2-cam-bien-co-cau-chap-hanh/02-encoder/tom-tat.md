## Ý chính
- **Encoder tương đối** phát xung khi trục quay; độ phân giải là số xung mỗi vòng. Nó không biết vị trí tuyệt đối: mất điện hoặc đếm sót là sai vị trí.
- **A và B** lệch nhau 90° để biết chiều quay; **Z** mỗi vòng một xung, dùng làm điểm tham chiếu.
- **Đếm nhân 4:** đếm cả bốn sườn của A và B, độ phân giải tăng 4 lần.
- **Ngõ ra:**
  - HTL (push-pull): mức bằng điện áp cấp 8–30 V;
  - TTL (RS422): mức 5 V;
  - kiểu open collector NPN/PNP;
  - tín hiệu vi sai /A, /B, /Z đi cáp xoắn đôi, chống nhiễu và phát hiện lỗi.
- **Encoder tuyệt đối** cho mã số ứng với từng vị trí, giữ vị trí khi mất điện.
  - Loại một vòng biết góc trong một vòng.
  - Loại nhiều vòng đếm cả số vòng; có loại ghi nhận chuyển động kể cả khi không có nguồn.
- **Mã Gray:** hai vị trí liền nhau chỉ khác một bit, tránh đọc sai lúc chuyển giữa hai ô.
- **PLC Inovance H5U:** X0–X3 là đầu vào tốc độ cao (tới 200 kHz) dùng để đếm encoder; đầu vào thường có lọc khoảng 15 ms, không dùng cho encoder.

## Công thức cần nhớ
```
Số bước/vòng (nhân 4) = 4 × số xung/vòng
Tần số xung (Hz) = số vòng/giây × số xung/vòng
Độ phân giải chiều dài = chu vi con lăn / số bước mỗi vòng
```

## Tự kiểm tra
1. Encoder 1024 xung/vòng, đếm nhân 4. Mỗi bước bao nhiêu độ?
2. Động cơ quay 3000 vòng/phút, gắn encoder 2500 xung/vòng. Tần số kênh A bao nhiêu? Có đếm được bằng X0 của H5U không?
3. Vì sao máy dùng encoder tương đối phải chạy về gốc sau khi mất điện?
4. Vì sao đĩa mã encoder tuyệt đối dùng mã Gray thay vì nhị phân?

<details><summary>Đáp án</summary>
1. 4096 bước/vòng → 360/4096 ≈ 0,088°.<br>2. 50 vòng/s × 2500 = 125 000 Hz = 125 kHz; dưới 200 kHz nên đếm được bằng X0–X3 (nếu kiểu ngõ ra và mức điện áp phù hợp).<br>3. Encoder tương đối chỉ đếm xung từ điểm bắt đầu; mất điện là mất số đếm, nên phải tìm lại điểm gốc.<br>4. Mã Gray chỉ đổi một bit giữa hai vị trí liền nhau, nên lúc chuyển không bao giờ đọc ra một vị trí sai hẳn.
</details>
