## Ý chính
- Mỗi PLC có **bản đồ bộ nhớ** riêng; luôn tra tài liệu của đúng hệ PLC.
- **Bit** là một ô ON/OFF. **Word** là nhóm bit (Omron: 16 bit, 00–15). Omron viết địa chỉ bit dạng `word.bit`, ví dụ `1.02`.
- **Omron CP1E:**
  - đầu vào CIO 0–99, đầu ra CIO 100–199;
  - bit nội W0–W99, vùng giữ H0–H49;
  - dữ liệu D (D0–D2047 với CPU loại E, D0–D8191 với loại N/NA);
  - timer T0–T255, counter C0–C255.
- **Khi đổi chế độ:** bit I/O, bit W, timer bị xóa; vùng H, D, counter được giữ. Khi mất điện mà không có pin, H và counter có thể mất ổn định.
- **Chọn vùng nhớ:** cái gì phải nhớ qua lần mất điện thì để vùng giữ; lệnh chạy máy thì để vùng không giữ, tránh tự chạy khi có điện lại.
- **Inovance H5U:** đầu vào X, đầu ra Y, đánh số bát phân (X7 rồi đến X10).
- **Lập bảng gán I/O** và đặt tên gợi nhớ trước khi viết chương trình.

## Công thức cần nhớ
```
Omron: địa chỉ bit = word.bit    (0.00 … 0.15 = 16 bit của word 0)
CP1E: vào CIO 0–99 | ra CIO 100–199 | W0–W99 | H0–H49 | T0–T255 | C0–C255
H5U: X0–X7, X10–X17 … (bát phân)
```

## Tự kiểm tra
1. Địa chỉ `100.03` trên CP1E là gì?
2. Cần một bit nội ghi "máy đang chạy" phải tắt khi chuyển sang PROGRAM. Dùng W hay H?
3. Tổng sản phẩm của ca lưu trong counter. Sau khi mất điện, cần lưu ý gì?
4. Trên H5U, đầu vào ngay sau X7 là gì?

<details><summary>Đáp án</summary>
1. Đầu ra thật: bit 03 của word đầu ra 100.<br>2. W (bị xóa khi đổi chế độ); H thì được giữ.<br>3. Giá trị counter được giữ nếu có pin; không có pin thì có thể mất ổn định. Kiểm tra pin hoặc sao lưu sang vùng D có EEPROM.<br>4. X10 (đánh số bát phân, không có X8, X9).
</details>
