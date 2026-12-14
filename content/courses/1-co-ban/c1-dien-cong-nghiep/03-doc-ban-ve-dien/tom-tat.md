## Ý chính
- **Tiêu chuẩn bản vẽ:** IEC 60617 cho ký hiệu, IEC 81346 cho mã tham chiếu thiết bị, IEC 61082 cho cách lập tài liệu.
- **Tiếp điểm luôn vẽ ở trạng thái thường:** thiết bị không có điện, không bị tác động.
- **Mã tham chiếu:** `=` chức năng, `+` vị trí, `-` sản phẩm; mã có thứ bậc, ví dụ `=N-A1-Q1`.
- **Chữ cái theo IEC 81346-2:**
  - phân loại theo chức năng: F bảo vệ, K xử lý tín hiệu, M động cơ, P hiển thị, Q đóng cắt dòng năng lượng, S thao tác bằng tay, X đầu nối;
  - bản vẽ cũ hoặc quy ước công ty có thể khác (contactor ghi `-K`), nên luôn xem trang chú giải.
- **Đầu nối:**
  - cuộn hút A1-A2; tiếp điểm chính L→T;
  - tiếp điểm phụ hai chữ số (đơn vị 1-2 thường đóng, 3-4 thường mở, hàng chục là số thứ tự);
  - rơ-le nhiệt 95-96 thường đóng, 97-98 thường mở.
- **Mạch động lực** dẫn dòng lớn tới tải. **Mạch điều khiển** dùng điện áp thấp, vẽ dạng thang. Hai phần nối với nhau qua tên thiết bị.
- **Sơ đồ thang:**
  - hai thanh nguồn, mỗi bậc gồm tiếp điểm rồi tải;
  - cuộn dây và tiếp điểm liên kết bằng tên;
  - mọi dây được đánh số.
- **Đọc một nhánh:** tìm tải → đọc tiếp điểm (nối tiếp là VÀ, song song là HOẶC) → tra thiết bị điều khiển từng tiếp điểm. **Dò lỗi** bằng số dây.

## Công thức cần nhớ
```
=chức năng +vị trí -sản phẩm        ví dụ  =M2+A1-K3 13-14
Tiếp điểm phụ XY: Y = 1-2 thường đóng, 3-4 thường mở; X = số thứ tự
Nhánh thang: thanh nguồn → tiếp điểm (VÀ / HOẶC) → tải → thanh nguồn
```

## Tự kiểm tra
1. Trên bản vẽ ghi `-F2 95-96` mắc nối tiếp trước cuộn `-K1`. Thiết bị nào, tiếp điểm loại gì, để làm gì?
2. Theo IEC 81346-2, đèn báo và nút nhấn mang chữ cái gì?
3. Vì sao không được đọc trạng thái tiếp điểm trên bản vẽ là trạng thái lúc máy đang chạy?
4. Nhấn Start, đo dây số 3 so với 0V thấy 0 V, dây số 2 thấy 24 V. Lỗi nằm ở đâu?

<details><summary>Đáp án</summary>
1. Rơ-le nhiệt, tiếp điểm thường đóng: khi quá tải thì mở ra, cắt cuộn hút contactor.<br>2. Đèn báo: P (hiển thị thông tin); nút nhấn: S (biến thao tác bằng tay thành tín hiệu).<br>3. Bản vẽ luôn vẽ ở trạng thái thường (không có điện, không bị tác động); lúc máy chạy, các tiếp điểm của rơ-le đang hút đã đổi trạng thái.<br>4. Giữa dây 2 và dây 3, tức nút Start <code>-S2</code> hoặc dây nối của nó.
</details>
