## Ý chính
- **Độ lặp lại (RP)** cho biết các lần robot đến cùng một điểm chụm đến mức nào. **Độ chính xác (AP)** cho biết tâm của các lần đến lệch bao xa so với điểm ra lệnh.
  - Robot công nghiệp lặp lại rất tốt nhưng chính xác tuyệt đối kém.
  - Dạy điểm trực tiếp dựa vào độ lặp lại; lập trình offline cần thêm độ chính xác tuyệt đối.
- **ISO 9283:**
  - Đo 5 điểm trên mặt phẳng chéo của khối lập phương ISO, ít nhất 30 chu kỳ, mỗi điểm luôn tiếp cận từ cùng một hướng.
  - RP = l̄ + 3·S_l.
- **Ba mức hiệu chuẩn:**
  1. Điểm không (mastering).
  2. Động học (chiều dài khâu, góc giữa các trục).
  3. Phi động học (độ cứng vững, độ mềm khớp, ma sát).

  Thường chỉ cần mức 1 và 2.
- **Hiệu chuẩn TCP:** cho đầu dụng cụ chạm một mũi nhọn cố định theo nhiều hướng thật khác nhau, rồi giải bằng bình phương tối thiểu. **Hệ tọa độ phôi:** dựng từ 3 điểm (gốc, hướng x, mặt phẳng xy), và phải hiệu chuẩn TCP trước.
- **Hiệu chuẩn động học:**
  1. Đo nhiều tư thế bằng laser tracker; RoboDK cần từ 60 tư thế trở lên.
  2. Nhận dạng tham số bằng bình phương tối thiểu.
  3. Bù sai số, bằng cách lọc chương trình hoặc nạp một phần tham số vào bộ điều khiển.
  4. Kiểm chứng bằng một bộ điểm đo khác.
- **Mất bộ đếm vòng** (hết pin, lỗi resolver, ngắt tín hiệu): chỉ cần cập nhật bộ đếm vòng tại vạch đồng bộ. **Thay động cơ, thay chi tiết truyền động, hoặc robot được lắp lại sau va chạm:** phải hiệu chuẩn lại.

## Công thức cần nhớ
```
RP = l̄ + 3·S_l          AP = |G − C|
R_i · t + p_i = P_tip    (hiệu chuẩn TCP)
x̂ = (P2 − P1)/|P2 − P1|,  ẑ = x̂ × (P3 − P1) rồi chuẩn hóa,  ŷ = ẑ × x̂
Sai lệch do lệch góc nhỏ: Δp ≈ J · δθ
```

## Tự kiểm tra
1. Khớp 2 lệch điểm không 0,01°, tầm với 1 m. Đầu dụng cụ lệch khoảng bao nhiêu?
2. Vì sao các lần chạm khi hiệu chuẩn TCP phải có hướng khác nhau nhiều?
3. Robot bị hết pin dự phòng. Cần hiệu chuẩn lại toàn bộ hay chỉ cập nhật bộ đếm vòng?

<details><summary>Đáp án</summary>
1. 1000 × 0,01 × π/180 ≈ 0,17 mm.<br>2. Nếu R_i gần bằng R_j thì R_i − R_j gần bằng 0, và TCP không xác định được chính xác.<br>3. Chỉ cần cập nhật bộ đếm vòng: đưa các trục về vạch đồng bộ rồi cập nhật trên teach pendant. Độ lệch hiệu chuẩn vẫn giữ nguyên.
</details>
