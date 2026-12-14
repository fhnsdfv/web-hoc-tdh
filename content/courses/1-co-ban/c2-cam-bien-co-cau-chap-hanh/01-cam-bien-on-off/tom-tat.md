## Ý chính
- **Trạng thái "thường"** là trạng thái khi công tắc **không bị kích thích**, không phải trạng thái quá trình hay gặp. Ví dụ công tắc lưu lượng "thường đóng" sẽ mở ra khi đường ống có dòng chảy.
- **Công tắc hành trình:** chạm trực tiếp vào vật. Hay có tiếp điểm form-C (chân chung, NO, NC). Dùng cho điểm gốc, giới hạn hành trình, phát hiện vị trí.
- **Cảm biến tiệm cận:** không chạm, không mòn, cần nguồn nuôi.
  - Điện cảm: phát hiện **kim loại** nhờ từ trường tần số cao và dòng xoáy.
  - Điện dung: phát hiện cả **vật không kim loại**.
  - Có che chắn: lắp chìm được, khoảng cách ngắn hơn. Không che chắn: xa hơn nhưng dễ bị kim loại xung quanh ảnh hưởng.
- **Cảm biến quang:**
  - thu phát riêng và phản xạ gương phát hiện khi vật **chắn** tia;
  - phản xạ khuếch tán phát hiện khi tia **phản xạ từ vật**;
  - light-on bật khi nhận được ánh sáng, dark-on bật khi không nhận được.
- **Sourcing/sinking** tính theo chiều dòng quy ước. Mỗi mạch phải có một bên cấp dòng, một bên nhận dòng.
- **NPN** kéo tín hiệu xuống 0 V (nhận dòng); **PNP** đẩy lên +V (cấp dòng). Màu dây nâu/xanh/đen giống nhau cho cả hai.
- **Đấu vào PLC:**
  - cảm biến NPN thì chân chung đầu vào nối **+24 V**; PNP thì nối **0 V**;
  - tên "sink/source" khác nhau giữa các tài liệu, nên phải xem sơ đồ đấu dây;
  - Inovance H5U: SS0/SS1 nối 24 V là "sink" (cho NPN), nối 0 V là "source" (cho PNP).

## Công thức cần nhớ
```
NPN (nhận dòng)  → chân chung đầu vào PLC = +24 V
PNP (cấp dòng)   → chân chung đầu vào PLC = 0 V
Dây cảm biến 3 dây: nâu +V, xanh 0 V, đen tín hiệu
H5U: |U| < 5 V = OFF, |U| > 15 V = ON
```

## Tự kiểm tra
1. Công tắc áp suất "thường mở, tác động ở 4 bar". Máy chạy ở 6 bar thì tiếp điểm đang mở hay đóng?
2. Cần phát hiện mức nước trong bình nhựa từ bên ngoài. Dùng tiệm cận điện cảm hay điện dung?
3. Cảm biến quang thu phát riêng, muốn đầu ra bật khi có vật đi qua. Chọn light-on hay dark-on?
4. Cảm biến PNP đấu vào nhóm đầu vào H5U có SS1 nối +24 V. PLC có nhận tín hiệu không? Vì sao?
5. Vì sao giới hạn hành trình nên dùng tiếp điểm thường đóng?

<details><summary>Đáp án</summary>
1. Đang đóng: trạng thái "thường" là khi chưa có áp suất; lúc 6 bar công tắc đang bị tác động.<br>2. Điện dung: phát hiện được vật không phải kim loại (nước, qua thành nhựa).<br>3. Dark-on: có vật thì tia bị chắn, bộ thu không nhận được ánh sáng.<br>4. Không: cảm biến PNP đẩy lên +24 V, chân chung cũng ở +24 V, không có chênh lệch điện áp nên không có dòng. Phải nối SS1 về 0 V.<br>5. Chạm giới hạn thì mạch hở để dừng; đứt dây cũng làm mạch hở nên máy vẫn dừng an toàn.
</details>
