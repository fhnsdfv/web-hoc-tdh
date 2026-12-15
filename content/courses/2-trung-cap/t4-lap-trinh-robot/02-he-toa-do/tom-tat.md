## Ý chính
- **Hệ tọa độ:** world (chung cho cell), base (đế robot), tool (TCP), user/work object (đồ gá, pallet).
- **tooldata (ABB):** vị trí, hướng TCP so với mặt bích và tải dụng cụ. Chỉ TCP đi đúng đường và tốc độ lập trình.
- **wobjdata (ABB):** user frame + object frame. Dạy điểm theo hệ phôi thì lấy được điểm từ bản vẽ; dời đồ gá chỉ dạy lại hệ tọa độ.
- **Định nghĩa TCP:** chạm một điểm cố định với nhiều hướng; RoboDK khuyên ≥ 8 điểm (3 điểm nếu không cần chính xác).
- **Định nghĩa hệ tọa độ:** các kiểu 3 điểm (hoặc 6 điểm); định nghĩa TCP đúng trước.
- **Khai báo tải** đúng cho dụng cụ và phôi.

## Công thức cần nhớ
```
Điểm dạy = tư thế TCP trong hệ phôi
Dời đồ gá → dạy lại hệ phôi (3 điểm), giữ nguyên các điểm
Đổi dụng cụ → định nghĩa lại TCP, tải
```

## Tự kiểm tra
1. Vì sao nên dạy điểm gắp theo hệ tọa độ đồ gá thay vì hệ base?
2. Thứ tự đúng: định nghĩa TCP hay hệ tọa độ phôi trước? Vì sao?
3. Đổi tay gắp dài hơn 15 mm mà không định nghĩa lại TCP thì chuyện gì xảy ra?

<details><summary>Đáp án</summary>
1. Dời đồ gá chỉ phải dạy lại hệ tọa độ, không phải dạy lại từng điểm; điểm có thể lấy từ bản vẽ.<br>2. TCP trước: các điểm dùng để định nghĩa hệ tọa độ được tính qua TCP.<br>3. Robot tính vị trí theo TCP cũ: đầu dụng cụ thật lệch khoảng 15 mm, có thể đâm vào phôi; tốc độ, đường đi của đầu dụng cụ cũng sai.
</details>
