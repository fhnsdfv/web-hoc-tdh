## Ý chính
- **Chạy thử ảo** là kiểm chứng chương trình điều khiển bằng mô hình mô phỏng của máy, từ sớm, song song với thiết kế cơ khí. Chương trình PLC thật điều khiển một máy ảo.
- **Mô phỏng và giả lập điều khiển:**
  - Mô phỏng có thể chạy nhanh hơn thời gian thật để xem năng suất.
  - Giả lập điều khiển thử chính hệ điều khiển, nên phải chạy theo thời gian thật.
- **Lợi ích:** có tài liệu cho rằng thời gian chạy thử thật có thể giảm tới khoảng 50 %. Ngoài ra còn giảm rủi ro và chi phí, thử được tình huống nguy hiểm và đào tạo trước khi có máy.
- **Khó khăn:**
  - Dựng mô hình tốn công. Mô hình gồm phần hình học, phần động học và phần logic.
  - Chuyển từ ảo sang thật vẫn có thể gặp khó khăn.
- **Bốn cách kiểm chứng:** máy thật, HiL (PLC thật + máy ảo, còn gọi là chạy thử lai), RiL (bộ điều khiển ảo + máy thật), SiL (tất cả trên máy tính). Chạy thử ảo chủ yếu là HiL và SiL.
- **Giới hạn của mô hình:** ví dụ mô phỏng 3D của Omron không tính khối lượng, trọng lực, quán tính; cảm biến ảo không có phản xạ hay độ trễ. Những gì phụ thuộc vật lý thật vẫn phải chỉnh trên máy thật.
- **Quy trình:** mô hình 3D → mô hình ảo → ánh xạ I/O → chạy cùng PLC → so sánh với kịch bản.
  - Kịch bản thử gồm chạy bình thường, các chuyển trạng thái, lỗi thiết bị, lỗi vật liệu, thao tác sai của người vận hành và khởi động lại.
  - Kịch bản này dùng lại khi chạy thử thật.

## Công thức cần nhớ
```
HiL = bộ điều khiển thật + máy ảo      SiL = bộ điều khiển ảo + máy ảo
RiL = bộ điều khiển ảo + máy thật      Truyền thống = thật + thật
Mô hình thiết bị = hình học + động học + logic + ánh xạ I/O
```

## Tự kiểm tra
1. Vì sao không nên cho mô hình chạy nhanh hơn thời gian thật khi chạy thử ảo chương trình PLC?
2. Dự án chưa mua PLC nhưng muốn sửa logic trình tự sớm. Nên dùng HiL hay SiL?
3. Chạy thử ảo trên mô phỏng 3D của Omron có giúp chỉnh gain servo được không? Vì sao?
4. Kể ba kịch bản lỗi nên thử trên máy ảo trước khi lên máy thật.

<details><summary>Đáp án</summary>
1. Hệ điều khiển được thiết kế để chạy theo thời gian thật; chạy nhanh hơn có thể gây hành vi bất thường, nên kết quả không còn đúng.<br>2. SiL: chỉ cần máy tính, làm được rất sớm.<br>3. Không: mô hình chuyển động đúng theo giá trị lệnh, không tính khối lượng, trọng lực, quán tính.<br>4. Ví dụ: xi lanh kẹt (cảm biến không lên), mất phôi giữa chu kỳ, mất điện giữa chu kỳ rồi khởi động lại.
</details>
