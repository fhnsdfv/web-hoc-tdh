## Ý chính
- **Vision dẫn robot:** vision cho vị trí, hướng vật; robot cần tọa độ trong hệ của nó → cần hiệu chuẩn.
- **Camera cố định** (eye-to-hand): cần quan hệ camera – đế robot; robot ra khỏi vùng nhìn khi chụp. **Camera trên robot** (eye-in-hand): cần quan hệ camera – mặt bích.
- **Chuỗi:** pixel → mm trên mặt phẳng (hiệu chuẩn camera) → hệ robot; dạy điểm gắp tương đối so với vật.
- **Hiệu chuẩn tay – mắt:** AX = ZB, trường hợp hay gặp AX = XB; cần ít nhất hai cặp chuyển động; giải tách rời (quay rồi tịnh tiến) hoặc lặp tối thiểu ‖AX − XB‖.
- **Quy trình:** TCP và hiệu chuẩn nội camera trước → nhiều tư thế quanh tấm mẫu → giải → kiểm tra bằng TCP chạm điểm.
- **Sai số:** độ chính xác robot, TCP, camera, ít tư thế, tấm mẫu dịch.

## Công thức cần nhớ
```
AX = ZB    (trường hợp đặc biệt AX = XB)
Điểm gắp = vị trí vật (từ vision, hệ robot) + điểm gắp dạy tương đối
```

## Tự kiểm tra
1. Camera cố định trên băng tải: khi nào robot được vào vùng nhìn?
2. Vì sao một cặp chuyển động không đủ để giải AX = XB?
3. Va chạm làm lệch giá camera trên cổ tay. Cần làm gì?

<details><summary>Đáp án</summary>
1. Sau khi chụp xong; lúc chụp robot phải ở ngoài vùng nhìn.<br>2. Một phương trình AX = XB có vô số nghiệm; cần ít nhất hai cặp (A₁, B₁), (A₂, B₂).<br>3. Hiệu chuẩn tay – mắt lại và kiểm tra bằng TCP chạm điểm.
</details>
