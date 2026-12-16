## Ý chính
- **PL** là dải xác suất hỏng nguy hiểm mỗi giờ (PFHd), từ a (< 10⁻⁴) tới e (≥ 10⁻⁸). Mốc theo Pilz: 10⁻⁴, 10⁻⁵, 3·10⁻⁶, 10⁻⁶, 10⁻⁷.
- **PL đạt được** phụ thuộc Category, MTTFd, DCavg, CCF.
- **Category:**
  - B, 1: một kênh (1: linh kiện đã kiểm chứng tốt);
  - 2: một kênh + kiểm tra;
  - 3, 4: hai kênh giám sát chéo, lỗi đơn không làm mất chức năng; 4 cần DC ≥ 99 % và MTTFd cao.
- **Chức năng an toàn** = cảm biến → logic → cơ cấu chấp hành; điều kiện: PL đạt được ≥ PLr.
- **Rơ-le an toàn:** K1, K2 tiếp điểm dẫn hướng cưỡng bức, dư; mỗi rơ-le giám sát một chức năng; cấu hình bằng công tắc DIP; phát hiện tiếp điểm dính.
- **PLC an toàn:** CPU + I/O an toàn, tham số và chương trình an toàn; linh hoạt, nhiều vùng; giải pháp lai: rơ-le an toàn + PLC thường.
- **Loại dừng** 0, 1, 2 chọn theo đánh giá rủi ro.

## Công thức cần nhớ
```
PL đạt được = f(Category, MTTFd, DCavg, CCF) ≥ PLr
Cat 3, 4: 2 kênh; một lỗi đơn không mất chức năng an toàn
```

## Tự kiểm tra
1. Vì sao rơ-le thường không dùng cho mạch dừng khẩn?
2. Hai contactor nối tiếp có tiếp điểm phụ phản hồi về rơ-le an toàn để làm gì?
3. Máy có 1 nút dừng khẩn và 1 cửa: rơ-le an toàn hay PLC an toàn?

<details><summary>Đáp án</summary>
1. Tiếp điểm có thể dính, máy vẫn chạy khi nhấn dừng khẩn mà không ai biết.<br>2. Phát hiện contactor dính: rơ-le an toàn không cho khởi động lại khi phản hồi sai.<br>3. Thường rơ-le an toàn là đủ (hệ đơn giản); có thể kết hợp PLC thường cho điều khiển máy.
</details>
