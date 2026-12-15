## Ý chính
- Vật rắn có 6 bậc tự do; robot 6 trục đặt được dụng cụ ở vị trí và hướng bất kỳ trong vùng làm việc.
- **Không gian khớp** (góc từng khớp) và **không gian Descartes** (vị trí, hướng TCP): đổi qua lại bằng động học thuận, nghịch.
- **Cấu hình:** một vị trí TCP có thể ứng với nhiều bộ góc khớp; điểm dạy lưu cả cấu hình. **Điểm kỳ dị:** robot mất một bậc tự do, chuyển động thẳng qua gần đó dễ lỗi.
- **Độ lặp lại (ISO 9283):** mức gần nhau của các lần tới cùng một tư thế lệnh theo cùng hướng; catalog thường 0,010–0,100 mm.
- **Độ chính xác:** vị trí thật so với vị trí tính theo mô hình. Robot lặp lại tốt nhưng chưa chính xác nếu chưa hiệu chuẩn.
- **Dạy điểm** dựa vào độ lặp lại; **lập trình offline** cần độ chính xác → cần hiệu chuẩn.

## Công thức cần nhớ
```
Góc khớp →(động học thuận)→ tư thế TCP
Tư thế TCP →(động học nghịch)→ góc khớp (0, 1 hay nhiều nghiệm)
Dạy điểm ↔ độ lặp lại; offline ↔ độ chính xác
```

## Tự kiểm tra
1. Robot ghi độ lặp lại ±0,02 mm. Có nghĩa là ra lệnh tới (500, 0, 300) thì TCP chắc chắn cách điểm đó không quá 0,02 mm không?
2. Vì sao điểm dạy cần lưu thông tin cấu hình?
3. Lập trình offline từ CAD, robot đặt lệch 1,5 mm. Làm gì?

<details><summary>Đáp án</summary>
1. Không: đó là độ lặp lại (quay lại cùng chỗ), không phải độ chính xác tuyệt đối so với tọa độ lệnh.<br>2. Một vị trí TCP có nhiều bộ góc khớp; thiếu cấu hình robot có thể tới bằng tư thế khác, có khi va chạm.<br>3. Hiệu chuẩn TCP, hệ tọa độ, robot; hoặc chỉnh lại vài điểm bằng tay dạy.
</details>
